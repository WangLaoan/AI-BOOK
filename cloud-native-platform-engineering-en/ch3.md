# Chapter 3: Containers from First Principles


In 2013 a company called dotCloud renamed itself Docker and made an announcement that surprised half the industry and confirmed what the other half had been working on quietly for years. The announcement was, in effect, that Linux had a set of low-level primitives, mostly in place since around 2008, that could be combined to give each running process the illusion of having its own filesystem, its own network, its own process tree, and its own user database, while sharing the kernel of the host. Docker did not invent the primitives. Docker invented the developer experience that made the primitives accessible.


This chapter is about those primitives. We will look at what a container actually is at the kernel level: namespaces, cgroups, the chroot ancestry. We will trace `docker run` through the kernel calls it makes. We will read the OCI specifications that codified what Docker had productized. And we will draw a clean distinction between containers and virtual machines, because the popular "containers are lightweight VMs" framing is misleading enough to produce bad decisions downstream.


The chapter is foundational. Everything in Part II (Kubernetes, the container ecosystem beyond Docker, the alternatives) and significant material later (Cilium and eBPF in Chapter 8, GPU scheduling in Chapter 20, confidential computing in Chapter 18) builds on what is here.


### Thread B Prelude: The URL Shortener on a Bare-Metal VM


This book follows a single small application across five deployment models to compare the cost, latency, and operational burden of each. The application is a URL-shortening service: it accepts a long URL, stores a short code in a key-value store, and redirects clients. The service is small enough to fit in a single Python file, with a Redis sidecar for storage.


Before containers, this service runs on a bare-metal (or virtualized) Linux machine. The stack: Python + Flask, Redis installed via `apt`, `systemd` unit files for process supervision, `nginx` in front as a reverse proxy, manual SSH-based deployment, log files on the host filesystem. The operational burden is low because the service is small. The operational model is manual: deployment means `git pull` and `systemctl restart`. Observability is `journalctl`. Scaling means provisioning another VM.


We will return to this service in Chapter 4 (Docker Compose), Chapter 5 (Kubernetes), Chapter 9 (Cloudflare Workers edge), and Chapter 27 (Lambda serverless plus final comparison). By Chapter 27, the reader will have enough vocabulary to choose across all five models with full awareness of the trade-offs.


## 3.1 What a Container Is, Precisely


A container is a process, or a group of processes, that the Linux kernel has been instructed to isolate using namespaces, to limit using cgroups, and to root in a particular filesystem view. That is the precise definition. Everything else (Docker, containerd, OCI images, registries) is tooling that makes those kernel features convenient.


Compare this to a virtual machine. A VM is a complete operating system, with its own kernel, running on virtualized hardware (or paravirtualized hardware, depending on the hypervisor). The hypervisor presents the guest OS with what looks like a CPU, memory, disk, and network. The guest OS believes it is on physical hardware.


The two models differ in a way that matters operationally. A VM has its own kernel; a container shares the host's kernel. A VM has its own boot process; a container starts as a normal Linux process. A VM's isolation is enforced by the hypervisor; a container's isolation is enforced by the kernel through namespaces and cgroups.


The "lightweight VM" framing misleads because it implies the difference is just resource overhead. The real difference is the boundary. A VM's boundary is at the hardware interface. A container's boundary is at the Linux system call interface. This has consequences for security (a container escape is a kernel exploit; a VM escape is a hypervisor exploit), for performance (containers have no virtualization overhead but cannot run a different kernel), and for what you can do inside (a VM can run Windows; a container cannot, unless it runs on a Windows host).


### Definition: Container


A **container** is one or more processes that share a host's Linux kernel but have been placed in a set of namespaces (which give them their own views of various system resources), constrained by cgroups (which limit and account for their resource use), and given a filesystem root via `pivot_root` or similar mechanism.


In plain language, a container is a process pretending to be alone on a machine, with the kernel cooperating in the pretense.


## 3.2 Namespaces


Linux namespaces are the kernel feature that gives each container its own view of various system resources. There are eight namespace types in 2026, each isolating one dimension of the kernel's resource view. We will look at each, then trace how they compose.


### The Eight Namespaces


**The PID namespace** isolates the process ID space. Inside a PID namespace, processes have their own numbering starting from 1. The "init" process inside the namespace has PID 1 (which has special meaning to the kernel: it cannot be killed by signals it doesn't have handlers for, it adopts orphaned processes, and so on). The host can see all processes; the container can only see its own.


The practical consequence is that a container's process tree is independent of the host's. The container can run a process at PID 1 that thinks it's the init process for the system. From the host's perspective, that process has some other PID and is one of many.


**The mount namespace (mnt)** isolates the set of mount points. Each mount namespace has its own view of `/proc`, `/sys`, `/dev`, and any other mounted filesystems. A container's filesystem view (its `/`, its `/etc`, its `/usr`) is constructed by mounting an OCI image's root filesystem inside the container's mount namespace and then changing the root via `pivot_root`.


The mount namespace is what makes "I can have my own `/etc/hosts`" work. The container has a different mount namespace than the host, so the `/etc/hosts` the container reads is not the same file as the host's `/etc/hosts`.


**The network namespace (net)** isolates the network stack: interfaces, routing tables, firewall rules, sockets. A container's network namespace can have its own loopback interface, its own virtual ethernet pair (`veth`), its own routing table. The container has the illusion of being a separate host on a network, even though it shares the kernel's networking subsystem.


The network namespace is where Container Network Interface (CNI) plugins do their work. When Kubernetes creates a Pod, it creates a network namespace, plumbs a `veth` pair from the host's bridge to the namespace, assigns an IP, sets up routes. Chapter 7 and Chapter 8 go into the implications when we discuss service mesh and Cilium.


**The UTS namespace** isolates the hostname and domain name. A container can have its own hostname (say, `web-1`) without changing the host's. The name "UTS" comes from the structure (`utsname`) used by the `uname()` system call.


**The IPC namespace** isolates inter-process communication primitives: System V message queues, semaphores, shared memory. Processes in different IPC namespaces cannot use these primitives to communicate.


**The user namespace** isolates the user and group ID space. Inside a user namespace, a process can be UID 0 (root) without being root on the host. The kernel translates UIDs between namespaces. This is the key primitive for rootless containers, which we will discuss in Chapter 4.


**The cgroup namespace** isolates the view of the cgroup hierarchy. A process in a cgroup namespace sees its own root cgroup, hiding the actual host cgroup it is in. This namespace was added to support cgroup-based isolation tools that needed their own view.


**The time namespace** isolates the `CLOCK_MONOTONIC` and `CLOCK_BOOTTIME` offsets (not `CLOCK_REALTIME` — wall-clock time is not isolated, so a container cannot pretend to be in a different era). Two containers can be made to perceive different monotonic clocks. This namespace was added in Linux 5.6 (2020) primarily to support checkpoint/restore (CRIU) workflows and certain testing scenarios.


### How Namespaces Compose


A container is typically placed in all eight namespaces at once. The namespaces are independent: a process can be in its own PID namespace but share the host's network namespace, or vice versa. Kubernetes Pods use this flexibility: every container in a Pod shares the same network namespace (so they can talk to each other on localhost) but has its own PID namespace.


The composition is done with the `unshare` and `setns` system calls. `unshare` creates new namespaces and places the calling process in them. `setns` places the calling process in an existing namespace. Container runtimes use `clone()` with namespace flags to create a child process in new namespaces in one operation.


### A Worked Example


To make namespaces concrete, consider running this command on a Linux host:


```
unshare --pid --fork --mount-proc /bin/bash
```


This creates a new PID namespace, mounts a fresh `/proc` inside it (which is necessary for `ps` to work), and starts a bash shell. Inside the shell:


```
$ ps aux
USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND
root         1  0.0  0.0  18380  3416 pts/0    S    14:32   0:00 /bin/bash
root         2  0.0  0.0  19180  2200 pts/0    R+   14:32   0:00 ps aux
```


The bash shell sees itself as PID 1. From the host, the same process has some other PID, perhaps 12345. The PID namespace has made the process see a different numbering.


This is the essential trick. The kernel is showing the process a curated view. Most of what a container "does" is the kernel showing curated views.


### Common Misconception


A common misconception is that namespaces are a security boundary. They are not, primarily. They are an isolation primitive. They give each container its own view of the system, but they do not by themselves prevent a container from doing things to the host.


The security boundary is the combination of namespaces, cgroups, capabilities (a per-process Linux feature that restricts which privileged operations a process can perform), seccomp (which restricts which system calls a process can make), AppArmor or SELinux profiles (which restrict file access and other operations), and the user namespace (which de-roots root). Each layer adds to the boundary. A container that uses namespaces but runs as root, with all capabilities, no seccomp, and no MAC policy, has very weak isolation from the host.


A modern container runtime applies all of these layers by default. Docker, containerd, and Podman all drop dangerous capabilities and apply seccomp profiles. The user namespace is where the runtimes diverge: Podman engages it by default (the container's UID 0 maps to the invoking user's UID on the host); rootful Docker (the more common install pattern) maps the container's UID 0 directly to host UID 0 unless `userns-remap` is configured; Docker rootless, opt-in via `dockerd-rootless-setuptool.sh`, behaves like Podman. The composition is what produces meaningful security. Saying "containers isolate processes" is shorthand; the precise statement is "namespaces and the surrounding security layers together isolate processes, and the strength of the isolation depends on which layers are present."


## 3.3 Cgroups


Where namespaces isolate views, cgroups (control groups) limit and account for resource use. The two are complementary. Namespaces decide what a process can see; cgroups decide how much of the system the process can consume.


### Definition: Cgroups


A **control group (cgroup)** is a kernel feature that limits, accounts for, and isolates the resource usage of a collection of processes. The collection is identified by a path in a hierarchical filesystem (`/sys/fs/cgroup/...`). Each cgroup has controllers (CPU, memory, IO, PIDs, devices, etc.) that enforce limits and report usage.


In plain language, a cgroup is the kernel's way of saying "this group of processes together can use no more than X CPU, Y memory, and Z IO bandwidth, and here is how much they have used so far."


### cgroups v1 versus v2


There are two cgroup APIs in active use. cgroups v1 is the older API, with a separate hierarchy per controller. cgroups v2 is the newer API, with a unified hierarchy and significantly cleaner semantics.


The unified hierarchy has been kernel-supported since Linux 4.5 (released in 2016). Distribution defaults moved later: Fedora 31 was first, in late 2019; Debian 11 (2021) shipped with v2 available but not default until Debian 12 (2023); Ubuntu 22.04 LTS (2022) was the major mainstream switch; RHEL 9 (2022) followed soon after. By 2026, cgroups v2 is the default on every supported mainstream Linux distribution. A small number of legacy workloads still require cgroups v1 for niche controllers (rdma is the longest-holdout case), but for new platform work in 2026 you should assume v2.


The practical difference for a platform engineer is that cgroups v2 is what you read when debugging container resource issues in 2026. The interface is more consistent. The semantics are cleaner. We will assume cgroups v2 throughout the rest of the book.


### The Controllers


Cgroup controllers in v2 include:


- **CPU**: limits the share of CPU time a cgroup gets, both relative (weights) and absolute (quotas). A cgroup with a CPU quota of "50ms per 100ms period" can use at most 0.5 CPU.
- **Memory**: limits the amount of memory a cgroup can use. When the cgroup exceeds the limit, the kernel's OOM killer selects a process inside the cgroup and terminates it. The cgroup also tracks memory usage broken down by anonymous memory, file cache, kernel memory, and so on.
- **IO**: limits IO bandwidth and IOPS for block devices. A cgroup can be limited to, say, 10 MB/s read and 100 IOPS.
- **PIDs**: limits the number of processes a cgroup can create. This prevents fork bombs from spreading across the host.
- **cpuset**: pins processes to specific CPUs and memory nodes.


Kubernetes maps its resource model onto cgroups. A Pod's `resources.requests.cpu: "500m"` becomes a CPU weight in the Pod's cgroup. A Pod's `resources.limits.cpu: "1000m"` becomes a CPU quota. A Pod's `resources.limits.memory: "1Gi"` becomes a memory limit. Chapter 5 traces this in more detail; here it is enough to know that Kubernetes does not invent its own resource enforcement, it asks the kernel via cgroups to do the enforcement.


### A Worked Example


To create a cgroup that limits a process to 50% of one CPU:


```
# Create the cgroup
sudo mkdir /sys/fs/cgroup/my-limited-group

# Set CPU quota: 50000us per 100000us = 50%
echo "50000 100000" | sudo tee /sys/fs/cgroup/my-limited-group/cpu.max

# Move the current shell into the cgroup
echo
$$
| sudo tee /sys/fs/cgroup/my-limited-group/cgroup.procs

# Now run a CPU-intensive task
yes > /dev/null
```


The `yes` command, which would normally consume one full CPU core, now consumes at most half a core. The kernel is enforcing the limit by suspending the process when it exceeds its quota in each 100ms window.


Container runtimes do exactly this when they enforce CPU limits, except they manage the cgroup hierarchy programmatically and handle the lifecycle automatically.


### Common Misconception


A common misconception is that cgroup limits are hard walls. They are, for some resources, but not for others. Memory limits are hard: a process that tries to allocate beyond the limit is OOM-killed. CPU limits are soft in a particular sense: a process is throttled (suspended for part of each window) rather than killed, and a process that uses less than its limit can sometimes burst higher temporarily, depending on configuration.


This matters for understanding why Kubernetes workloads behave the way they do. A workload that exceeds its memory limit dies abruptly. A workload that exceeds its CPU limit gets slower. Chapter 5 returns to this when we discuss probes and the failure modes of misconfigured resource requests.


## 3.4 Tracing `docker run`


To make the kernel-level mechanics concrete, let us trace what happens when an engineer runs:


```
docker run --rm -it alpine:3.19 /bin/sh
```


The trace below is approximate. Different runtimes (Docker, Podman, containerd) implement this differently in detail. The high-level sequence is what matters.


**Step 1: Image acquisition.** Docker checks whether the `alpine:3.19` image is in the local cache. If not, it queries the configured registry (Docker Hub by default), pulls the image manifest, pulls the image layers, and assembles them.


The image is a set of layers, each a tarball of filesystem differences. Layer one might be a minimal Alpine root filesystem. Layer two might be a configuration change. Docker stacks them, conceptually, by mounting them as an overlay filesystem (`overlayfs` is the default in 2026).


**Step 2: Container configuration.** Docker reads the image's config blob, which specifies the default command, working directory, environment variables, entry point, and other runtime settings. Docker overlays the user's arguments (`-it`, `/bin/sh`) onto this config.


**Step 3: Container creation.** Docker hands off to its lower-level runtime, which in modern Docker is containerd, which in turn calls runc, the OCI-compatible low-level runtime. runc reads an OCI runtime spec (a JSON document describing what the container should look like) and executes the spec.


**Step 4: Namespace creation.** runc creates the eight namespaces — approximately speaking, via `clone()` with the appropriate namespace flags. In practice the sequence is a combination of `clone()`, `unshare()`, and `setns()` calls, because the user namespace has ordering constraints that prevent every namespace from being created atomically in a single `clone()`. The parent and child end up in completely different views of the system.


**Step 5: Filesystem setup.** Inside the child process, runc mounts the overlay filesystem (the image's layers, plus a writable upper layer for the container) at a temporary path. It then mounts `/proc`, `/sys`, `/dev` (sparsely; only safe device files are exposed) into the temporary root. Finally, it calls `pivot_root` to make the temporary path the new root, and unmounts the old root. The container now sees only the overlay filesystem.


**Step 6: cgroup placement.** runc creates a cgroup at a path specific to the container, sets the limits according to the runtime spec (CPU, memory, IO, PIDs), and moves the container process into the cgroup.


**Step 7: Capability and security policy application.** runc drops dangerous capabilities (Docker's default drops about a dozen capabilities, keeping a small safe set). It applies a seccomp profile, which restricts the system calls the container can make. It applies an AppArmor or SELinux profile if configured.


**Step 8: Network setup.** Before or after the above, depending on the runtime, the network is configured. For a default Docker bridge network, this means creating a `veth` pair, putting one end in the container's network namespace, attaching the other end to the host's `docker0` bridge, and assigning the container an IP from the bridge's subnet.


**Step 9: Execute the user command.** The container's init process now calls `execve("/bin/sh", ...)` to replace itself with the shell. From the kernel's perspective, this is a normal process replacement. From the user's perspective, this is the moment the container "starts."


**Step 10: Interactive attachment.** Because the user passed `-it`, Docker attaches the user's terminal to the container's stdin, stdout, stderr. The user sees the shell prompt.


The whole sequence takes 50 to 500 milliseconds depending on image size, the speed of the storage subsystem, and whether the image is cached.


### What This Reveals


Several things are worth noting from this trace.


First, the container is a normal Linux process. There is no special "container kernel" or container runtime mode. The kernel is doing what it always does: running processes, managing resources, enforcing policy. The container abstraction is built from kernel primitives that existed before containers were a recognized concept.


Second, the runtime does a lot of setup before the user's command runs. The runtime is the layer that takes a high-level description (an OCI image plus arguments) and produces the low-level system calls that configure the kernel to host the workload. Most of the complexity of container runtimes is in this setup, not in running the workload.


Third, the abstraction is leaky in predictable ways. The container shares the kernel; kernel issues affect all containers. The container shares the kernel's view of time, memory, and CPU; resource pressure on the host shows up in containers as throttling or OOMs. Understanding the kernel-level mechanics is what lets a platform engineer debug containerized workloads when they misbehave.


## 3.5 The OCI Image Specification


Docker's success created a problem the industry needed to solve. Docker's image format was Docker's. If you wanted to consume Docker images outside Docker (in Kubernetes, in cloud platforms, in alternative runtimes), you needed Docker-format support. The format was not a standard. The industry, including Docker itself, recognized this was unhealthy.


In 2015 the Open Container Initiative (OCI) was formed under the Linux Foundation. The OCI publishes three specifications:


- **The OCI Image Specification**: how a container image is laid out.
- **The OCI Runtime Specification**: how a runtime should configure and start a container.
- **The OCI Distribution Specification**: how a registry serves images over HTTP.


Together these specifications define what a container is, independent of any vendor. We will look at the Image Specification here; the Runtime and Distribution specifications are touched on in Chapter 4.


### The Image Layout


An OCI image consists of:


- A **manifest**, which describes the image's layers and config.
- A **config**, which describes runtime defaults (entrypoint, command, environment, working directory, user, exposed ports, labels).
- One or more **layers**, each a tarball of filesystem changes relative to the previous layer.
- An **index** (optional), which lets a single image reference multiple platform-specific manifests (so `docker pull alpine` works on amd64 and arm64).


The manifest is a JSON document that lists the digest of the config and the digests of the layers. The digests are content-addressable: a layer's identifier is the SHA-256 of its contents. This means images are tamper-evident; if anything in a layer changes, the digest changes, and any system that pinned the image by digest detects the change.


### Image Layers and the Filesystem Model


Each layer represents a set of changes: files added, files modified, files deleted. To produce the container's filesystem, the runtime stacks the layers in order, applying each layer's changes on top of the previous. This is implemented with a union filesystem; `overlayfs` is the default in modern Linux.


Two consequences are worth noting.


First, layers are immutable. A layer is identified by the hash of its content; once produced, it cannot be modified without becoming a different layer. This means a layer can be cached and shared. If two images share a base layer (both based on `debian:bookworm`, for instance), the base layer is stored once and used by both. This is why container storage is more efficient than VM storage for similar workloads.


Second, deletes are tombstoned, not removed. If a layer deletes a file that exists in a lower layer, the deletion is recorded as a whiteout file. The lower layer is not modified. This means an image whose top layer "removes" a sensitive file may still contain the file in a lower layer, accessible to anyone who pulls the image and reads the lower layer directly. This is a real security concern: secrets baked into intermediate layers persist even after they appear to be "removed."


The cure is to never let secrets touch any layer. Build images with secret-mount support (BuildKit's `--mount=type=secret`), which lets the build use a secret without baking it into a layer. Chapter 18 returns to this when we discuss supply-chain security.


### Common Misconception


A common misconception is that "Docker images" and "OCI images" are different things. They are not, in practice. Docker images have been OCI-compatible since around 2017. The Docker registry implements the OCI Distribution Specification. The Docker image format is a strict subset of the OCI Image format. "Docker image" and "OCI image" are interchangeable in 2026.


The distinction that matters is between image *formats* (OCI) and image *tools* (Docker, Podman, BuildKit, Skopeo). The format is standardized. The tools are diverse. Chapter 4 explores the tool diversity.


## 3.6 Workflow #1: A Container Traced Through Namespaces and Cgroups


This chapter binds Workflow #1: trace a container through namespaces and cgroups at the kernel-call level. We have done this in pieces throughout the chapter. Here we assemble it.


The scenario: a stream-aligned engineer at Currents runs `docker run --rm -it --memory=512m --cpus=0.5 alpine:3.19 /bin/sh`. The flags add memory and CPU limits. What does the kernel observe?


```
PARENT PROCESS (the docker CLI / containerd / runc chain)
    |
    | reads image alpine:3.19 from local store
    | (overlayfs layers: alpine-rootfs.tar)
    |
    | reads OCI runtime spec (generated from CLI args + image config):
    |   - cmd: ["/bin/sh"]
    |   - resources: {memory: 512Mi, cpu: 500m}
    |   - namespaces: [pid, mount, network, uts, ipc, user (if rootless), cgroup, time]
    |   - capabilities: drop ALL, add a small safe set
    |   - seccomp: docker default profile
    |
    | clone(CLONE_NEWPID | CLONE_NEWNS | CLONE_NEWNET | CLONE_NEWUTS | CLONE_NEWIPC | CLONE_NEWCGROUP [| CLONE_NEWUSER if rootless], ...)
    |   → creates CHILD PROCESS in new namespaces
    |   (CLONE_NEWUSER has ordering constraints; in practice runc uses a
    |    combination of clone(), unshare(), and setns() rather than a single
    |    atomic clone — modern kernels also support clone3())
    |
    | mkdir /sys/fs/cgroup/.../container-abc/
    | echo "536870912" > .../memory.max         # 512 MiB
    | echo "50000 100000" > .../cpu.max          # 50% of one CPU
    | echo "&#x3C;child-pid>" > .../cgroup.procs
    |
    | configure network: create veth pair, attach to bridge, assign IP
    |
    | wait for child

CHILD PROCESS (inside new namespaces, not yet the user's shell)
    |
    | mount overlay filesystem (image layers + writable upper layer) at /tmp/rootfs
    | mount proc, sys, dev (sparse), tmpfs, etc. inside /tmp/rootfs
    | pivot_root /tmp/rootfs /tmp/rootfs/old-root
    | umount /old-root
    |
    | apply seccomp profile (filter: allow ~300 system calls, deny the rest)
    | drop capabilities (CAP_SYS_ADMIN, CAP_NET_ADMIN, ... gone; CAP_NET_BIND_SERVICE etc. remain)
    | (rootless only) configure user namespace via /proc/&#x3C;child-pid>/uid_map and
    |   /proc/&#x3C;child-pid>/gid_map so that UID 0 inside maps to a non-root UID
    |   on the host; the kernel uses these maps for all subsequent access checks
    |
    | execve("/bin/sh", ["sh"], [...environment...])
    |   → process becomes the user's shell, now PID 1 inside its PID namespace
```


When the user types `ps` inside the shell:


```
$ ps aux
USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND
root         1  0.0  0.0   1576   864 ?        S    14:32   0:00 /bin/sh
root         8  0.0  0.0   1832   656 ?        R    14:32   0:00 ps aux
```


The shell is PID 1. From the host:


```
$ ps -ef | grep alpine
root      12389  12380  0 14:32 pts/0    00:00:00 /bin/sh
```


The same process is PID 12389. The PID namespace has done its work.


When the user tries to allocate a gigabyte of memory:


```
$ python3 -c "x = bytearray(1024*1024*1024)"
Killed
```


The cgroup memory limit triggered the OOM killer, which selected the process and terminated it. From the host's perspective:


```
$ dmesg | tail -1
Memory cgroup out of memory: Killed process 12389 (python3) total-vm:1058332kB, ...
```


This is the worked example of how the abstraction is built. Every container is some version of this. The complexity of container platforms (Kubernetes, service mesh, sidecars) sits on top of this kernel-level foundation. Chapters 4 and 5 begin building those layers.


## 3.7 Why the First-Principles View Matters


A platform engineer in 2026 spends most of their time at a higher level than namespaces and cgroups. They work in Kubernetes manifests, in Helm charts, in Backstage scaffolders. The kernel-level mechanics are abstracted away.


So why spend a chapter on the kernel-level mechanics?


Three reasons.


**Debugging.** When a container misbehaves in a way the higher-level tools can't explain, the answer is in the kernel. A container that uses more memory than its limit suggests is using kernel memory the limit doesn't track. A container that can't reach the network despite a correct service definition has a network namespace problem. A container that fails to start with a permission error has a capability or seccomp problem. The platform engineer who understands the kernel-level model can diagnose these. The one who can't is stuck.


**Security reasoning.** Container security is a topic Chapter 18 returns to in depth. The reasoning depends on knowing what containers actually isolate. "Containers are secure" is wrong. "Containers, with the standard runtime security defaults, provide isolation roughly equivalent to a Unix process with seccomp and dropped capabilities" is correct and useful. The corrections that need to be made (avoid `--privileged`, use the user namespace, apply seccomp profiles, scan images for capabilities) follow from the first-principles understanding.


**Performance reasoning.** Containers have specific performance characteristics that follow from the kernel-level mechanics. They start fast because they don't boot a kernel. They share memory because they share the kernel's page cache. They can be CPU-throttled in unintuitive ways because of how the kernel's CFS scheduler interacts with cgroup CPU quotas. Understanding the mechanics is what lets the platform engineer reason about why a workload behaves the way it does in production.


A platform engineer who treats containers as opaque "lightweight VMs" will encounter cases their mental model can't explain. The first-principles view gives the mental model that holds up under those cases.


## 3.8 Exercises


### Concept Check


**Q1.** A junior engineer claims that "containers are just lightweight VMs because they isolate processes." Identify two specific ways this framing is wrong, with kernel-level evidence for each.


Hint
The framing collapses important distinctions about what is shared and what is isolated.


**Answer:** Two specific ways the "containers are just lightweight VMs" framing is wrong:


**1. Containers share the host's kernel; VMs do not.** A VM has its own kernel running on virtualized hardware. The hypervisor presents the guest with a virtual CPU, virtual memory, virtual disk, and virtual network. The guest's kernel believes it is on physical hardware. A container, by contrast, is a Linux process running on the host's kernel; it has no kernel of its own. The kernel-level evidence: inside a container, `uname -r` reports the host's kernel version, and a kernel patch on the host instantly affects all containers running on that host. Inside a VM, `uname -r` reports the guest's kernel version, which can be entirely different from the host's. This has security consequences (a container escape is a kernel exploit; a VM escape is a hypervisor exploit), performance consequences (containers have no kernel-virtualization overhead but cannot run a different kernel), and capability consequences (a container cannot run Windows on a Linux host).


**2. Container isolation is enforced through Linux primitives (namespaces, cgroups, capabilities, seccomp); VM isolation is enforced through the hypervisor.** The kernel-level evidence: inside a container, `/proc/self/cgroup` shows the cgroup the container is in, `/proc/self/status` shows the namespaces the container is in (specifically the `Ns_id` fields and the symbolic links in `/proc/self/ns/`), and the seccomp profile can be inspected via `/proc/self/status` (the `Seccomp:` field). All of these are kernel features. Inside a VM, none of this is the source of isolation; the source of isolation is the hypervisor's hardware virtualization (Intel VT-x, AMD-V, etc.), which the guest OS doesn't even directly know about.


The "lightweight VM" framing collapses these distinctions and produces predictable mistakes in reasoning: it suggests containers are as isolated as VMs (they are not), suggests resource overhead is the main difference (it is not), and suggests you can "just" run any OS in a container (you cannot, without a different kernel).


---


**Q2.** Explain the difference between the PID namespace and the user namespace. Why are both needed?


Hint
Think about what each isolates and what each protects against.


**Answer:** The PID namespace isolates the process ID space. Inside a PID namespace, processes are numbered starting from 1, independent of the host's process numbering. The PID namespace's job is to give the container a clean process tree, with its own PID 1 acting as the namespace's init.


The user namespace isolates the user and group ID space. Inside a user namespace, the kernel maps the namespace's UIDs and GIDs to different UIDs and GIDs on the host. A process can be UID 0 (root) inside the namespace while being some unprivileged UID (say, 100000) outside. The user namespace's job is to make root-inside-container not be root-on-host.


The two are needed for different reasons. The PID namespace is about *visibility and process management*: it lets the container's processes see only their own siblings and have their own init process. The user namespace is about *privilege*: it lets a container believe its processes are running as root (which many applications expect) without giving those processes root power on the host. A container can be in a PID namespace without being in a user namespace (this is the default for Docker on root-mode), and conversely a process can be in a user namespace without being in a PID namespace (less common, but used in some sandboxing tools).


Both are needed for a strong container model. Without the PID namespace, a container's processes would see the host's other processes, and the container's init wouldn't be PID 1. Without the user namespace, root inside the container is root on the host (modulo capabilities and seccomp), which is the security weakness that motivated rootless containers. The combination gives both isolation of view (PID namespace) and isolation of privilege (user namespace).


---


**Q3.** A container is configured with `--memory=1Gi --cpus=0.5`. What does the kernel do, in concrete terms, when this container exceeds its memory limit? What about when it exceeds its CPU limit?


Hint
Memory limits and CPU limits have different enforcement mechanisms.


**Answer:** Memory limit (1 GiB) enforcement: when the container's total memory usage (anonymous memory + page cache + kernel memory tracked by the cgroup) approaches 1 GiB, the kernel first attempts to reclaim memory by trimming the page cache and writing dirty pages back to disk. If reclaim cannot keep up, and an allocation request would push the cgroup over its limit, the kernel triggers the OOM killer with the cgroup as its scope. The OOM killer scores processes inside the cgroup using a heuristic (larger processes score higher, recently-spawned processes score higher, processes with higher oom_score_adj score higher) and kills the highest-scoring process. The kill happens via SIGKILL, which is not catchable; the process terminates immediately. The cgroup's memory usage drops; the container continues running with the dead process gone.


In Kubernetes terms, this means a Pod whose container exceeds its memory limit experiences an OOMKilled event. The Pod's restart policy determines what happens next: with `Always` (the default for Deployments), the kubelet restarts the container.


CPU limit (0.5 CPU) enforcement: the kernel implements CPU limits via the Completely Fair Scheduler's bandwidth control. The cgroup is given a quota (50,000 microseconds) and a period (100,000 microseconds). In each 100ms window, the cgroup's processes can collectively use 50ms of CPU time. When they exhaust the quota, the kernel throttles them, suspending them until the next period begins. The processes are not killed; they are simply paused.


The behavioral consequence is that a process trying to use more than 0.5 CPU becomes slow, not dead. It runs in bursts, suspended between bursts. The total throughput is 0.5 CPU's worth of work per second. From a debugging perspective, this shows up as "the process is mysteriously slow" with high `nr_throttled` counts in `/sys/fs/cgroup/.../cpu.stat`.


The deeper point is that memory limits and CPU limits have different failure modes. Memory limit excess is binary: the process is killed. CPU limit excess is gradual: the process is throttled. A platform engineer debugging container performance should look at both: an OOMKilled event indicates a memory excess; high throttling without OOMs indicates a CPU excess. Chapter 5 returns to this when discussing how Kubernetes resource requests and limits map onto cgroups.


---


**Q4.** Describe the OCI Image Specification's layer model. Why are layers immutable, and what consequence does this have for image security?


Hint
Immutability gives caching properties; it also gives a specific kind of security trap.


**Answer:** An OCI image is composed of layers, each a tarball of filesystem changes (files added, modified, or deleted, with deletions tombstoned as whiteout files). To produce the container's root filesystem at runtime, the layers are stacked using a union filesystem (`overlayfs` in modern Linux), with each layer applied on top of the previous one.


Each layer is identified by the SHA-256 hash of its content. This identifier is the layer's digest. The image's manifest references its layers by digest. Because the digest is content-derived, a layer cannot be modified: any change to the layer's content produces a different digest, and the manifest no longer points at the modified layer.


This immutability has positive consequences. Layers are cacheable across images: if two images share a base layer (both built `FROM debian:bookworm`), the layer is stored once and reused. Layers are tamper-evident: a system that pins an image by digest detects any change in the underlying layers. Image distribution is efficient because only new or changed layers need to be transferred.


It also has a specific security consequence: secrets baked into layers persist even after they appear to be deleted in later layers. If layer 3 adds a secret file, and layer 5 deletes the same file, the secret is gone from the layered view of the filesystem at runtime. But the secret is still in layer 3, byte-for-byte. Anyone who pulls the image and inspects the layers individually (with `docker save`, or `skopeo copy --all`, or by reading the registry directly) can extract the secret.


The cure is to ensure secrets never touch any layer in the first place. BuildKit provides `--mount=type=secret`, which lets the build process access a secret without making it part of any layer. The secret is mounted as a tmpfs during build, used, and discarded. The resulting image has no trace.


A common failure mode is for engineers to write a Dockerfile like:


```
RUN echo "$API_KEY" > /tmp/credentials &#x26;&#x26; ./install.sh &#x26;&#x26; rm /tmp/credentials
```


The intent is to use the secret during build and clean up. The effect is that the secret is in the layer produced by the RUN instruction, in `/tmp/credentials`, recoverable by anyone who pulls the image. The `rm` only removes the file from later layers' view, not from the layer that wrote it. This pattern is one of the most common ways secrets leak through container images.


Chapter 18 returns to this topic in the supply-chain security context.


---


**Q5.** Trace what happens when a process inside a container calls `fork()`. Specifically: how is the new process placed in namespaces and cgroups?


Hint
What does the kernel inherit from the parent process by default?


**Answer:** When a process inside a container calls `fork()`, the kernel creates a new process that inherits the parent's resources by default. The relevant inheritances for the container context:


**Namespace inheritance**: the child process is placed in the same namespaces as the parent. The kernel does not create new namespaces for the child unless explicitly requested (via `clone()` with namespace flags rather than `fork()`). So the child is in the same PID namespace, mount namespace, network namespace, and so on. The child sees the same view of the system as the parent.


**Cgroup inheritance**: the child process is placed in the same cgroup as the parent. The cgroup's limits and accounting now apply to the child as well, sharing the cgroup's quota with the parent. If the parent's cgroup has a memory limit of 1 GiB, that limit applies to the parent and child collectively.


**Capability inheritance**: the child inherits the parent's effective, permitted, and inheritable capability sets. If the parent had `CAP_NET_BIND_SERVICE`, so does the child.


**Seccomp filter inheritance**: the child inherits the parent's seccomp filter. The kernel ensures the filter cannot be loosened by the child.


**File descriptor inheritance**: the child inherits the parent's open file descriptors, including sockets. This is normal POSIX behavior.


The practical consequence is that a `fork()` inside a container creates another container process, fully inside the container's isolation boundary. This is what makes shells and process managers work normally inside containers: when bash forks to run a command, the command appears as another process inside the same container.


The contrast is `clone()` with namespace flags. If a process inside a container calls `clone(CLONE_NEWNET, ...)`, it creates a new process in a new network namespace. The new process is a kind of "nested container" with a different network view. This is rare in practice and usually requires elevated capabilities (`CAP_SYS_ADMIN`), but it is technically possible and is the mechanism some advanced sandboxing tools use.


The inheritance model is what makes the container abstraction stable. The kernel does not need to special-case container processes; the namespace and cgroup machinery is automatic. Once a process is in a container, all its descendants (via `fork()`) are in the same container by default. This is why running a long-lived process manager (like `tini` or `dumb-init`) as PID 1 works: the manager's children inherit the namespaces and cgroups, and the container as a whole is the tree rooted at that PID 1.


### Application Problems


**Q1.** A platform engineer is debugging a Kubernetes Pod that is "stuck" in CrashLoopBackOff. The Pod's container starts, runs for a few seconds, and exits. The container's command is `/usr/bin/myapp serve`. The Pod's resource limits are `cpu: 100m, memory: 512Mi`. The engineer ssh's into the host and runs `dmesg | tail`. Walk through the diagnostic steps the engineer should take, with explicit reference to the kernel-level mechanics from this chapter.


Hint
What kernel-level signals would distinguish a memory issue from a CPU issue from a code-level crash?


**Answer:** The diagnostic walks through three hypotheses, each with kernel-level evidence to confirm or rule out.


**Step 1: Check for OOM kills in `dmesg`.** The engineer's first move (`dmesg | tail`) is correctly directed. If the container exceeded its 512 MiB memory limit, the kernel's OOM killer would have emitted a message like:


```
Memory cgroup out of memory: Killed process 12389 (myapp) total-vm:1234MB, anon-rss:512MB, ...
```


The presence of this message identifies the issue: the application is exceeding its memory limit. The fix is either to increase the memory limit (if the application's actual memory need is higher than 512 MiB and that need is legitimate) or to profile the application to reduce memory use.


If `dmesg` shows no OOM message, memory is not the issue (or not the primary issue).


**Step 2: Check for CPU throttling.** The container has a CPU limit of 100m (0.1 CPU). If the application is doing CPU-intensive startup work, it may be throttled severely and time out before completing initialization. The kernel-level evidence is in `/sys/fs/cgroup/.../cpu.stat` for the container's cgroup:


```
$ cat /sys/fs/cgroup/kubepods/.../cpu.stat
usage_usec 4500000
user_usec 4400000
system_usec 100000
nr_periods 50
nr_throttled 49
throttled_usec 4800000
```


A high ratio of `nr_throttled` to `nr_periods` indicates the container is being throttled most of the time. If the application has a startup timeout (a probe with a short `initialDelaySeconds` and `timeoutSeconds`), throttling can cause the probe to fail and the container to be killed.


The fix is to raise the CPU limit, raise the CPU request (which guarantees scheduling priority), or extend the startup probe's timeout.


**Step 3: Check the application's own logs.** If neither OOM nor throttling is evident, the issue is application-level. The engineer should retrieve the container's logs (`kubectl logs &#x3C;pod>` or `crictl logs &#x3C;container>` on the host). If the application is exiting with an error, the logs should show why. If the application is exiting silently with exit code 0, the application's entrypoint may be the problem (perhaps it's not actually running `serve` as expected).


**Step 4: Check container start-time conditions.** If the application logs show the container starting and failing immediately, the engineer should check whether the container's environment is correct: the right config files mounted, the right secrets available, the right network reachable. A missing ConfigMap or Secret would manifest as an application-level error early in startup.


**Step 5: Check for seccomp or capability denials.** Rare but possible: the container's seccomp profile or capability set may be blocking a system call the application needs. The evidence appears in audit logs (if auditd is configured) or in the kernel's audit subsystem (`ausearch -m SECCOMP` if available). This is uncommon but can produce confusing CrashLoopBackOff behavior.


The diagnostic discipline is: start with the kernel-level signals (OOM, throttling, audit messages), then move to application-level signals (logs), then to environmental signals (mounts, network, configuration). The kernel-level signals are the most decisive because they explain why the kernel itself terminated the process; the application-level signals explain why the application chose to exit; the environmental signals explain configuration mismatches.


A platform engineer who only looks at application logs will miss kernel-level kills. A platform engineer who only looks at `dmesg` will miss application bugs. The first-principles view of containers (kernel as enforcer; container as process) makes the order of diagnostic steps clear.


---


**Q2.** Design a minimal OCI runtime spec (in pseudo-JSON) for a container that runs a single Python script with these requirements: limited to 256 MiB memory, 200m CPU; isolated in PID, mount, network, UTS, and IPC namespaces; root inside the container is mapped to UID 1000 outside; the script reads input from /input.txt and writes output to /output.txt, where /input.txt and /output.txt are bind-mounted from the host. Sketch the spec and explain each section.


Hint
The OCI Runtime Specification documents the schema. Aim for the structure, not exact field names.


**Answer:** A sketch of the OCI runtime spec:


```
{
  "ociVersion": "1.1.0",
  "process": {
    "terminal": false,
    "user": {"uid": 0, "gid": 0},
    "args": ["/usr/bin/python3", "/app/script.py"],
    "env": ["PATH=/usr/bin:/bin", "PYTHONUNBUFFERED=1"],
    "cwd": "/app",
    "capabilities": {
      "bounding": [], "effective": [], "permitted": [], "inheritable": [], "ambient": []
    },
    "noNewPrivileges": true
  },
  "root": {
    "path": "/var/lib/containers/abc123/rootfs",
    "readonly": false
  },
  "mounts": [
    {"destination": "/proc", "type": "proc", "source": "proc"},
    {"destination": "/dev", "type": "tmpfs", "source": "tmpfs",
     "options": ["nosuid", "strictatime", "mode=755", "size=65536k"]},
    {"destination": "/sys", "type": "sysfs", "source": "sysfs",
     "options": ["nosuid", "noexec", "nodev", "ro"]},
    {"destination": "/input.txt", "type": "bind", "source": "/host-data/input.txt",
     "options": ["bind", "ro"]},
    {"destination": "/output.txt", "type": "bind", "source": "/host-data/output.txt",
     "options": ["bind", "rw"]}
  ],
  "linux": {
    "namespaces": [
      {"type": "pid"},
      {"type": "mount"},
      {"type": "network"},
      {"type": "uts"},
      {"type": "ipc"},
      {"type": "user"}
    ],
    "uidMappings": [
      {"containerID": 0, "hostID": 1000, "size": 1}
    ],
    "gidMappings": [
      {"containerID": 0, "hostID": 1000, "size": 1}
    ],
    "resources": {
      "memory": {
        "limit": 268435456
      },
      "cpu": {
        "quota": 20000,
        "period": 100000
      }
    },
    "seccomp": {
      "defaultAction": "SCMP_ACT_ERRNO",
      "syscalls": [
        {"names": ["read", "write", "open", "openat", "close", "stat", "fstat",
                    "mmap", "munmap", "brk", "execve", "exit", "exit_group", "rt_sigreturn"],
         "action": "SCMP_ACT_ALLOW"}
      ]
    }
  }
}
```


Section-by-section explanation:


**process**: defines what runs and how. The user is UID 0 inside the container (which the user namespace will map to 1000 on the host). Capabilities are all dropped because a Python script doesn't need any. `noNewPrivileges` prevents the process or its children from gaining privileges via setuid binaries.


**root**: points to the rootfs that the runtime has prepared from the OCI image's layers. The container's `/` will be this path after `pivot_root`.


**mounts**: define the filesystem layout inside the container. `/proc`, `/dev`, `/sys` are standard. The two bind mounts (`/input.txt`, `/output.txt`) expose specific host files into the container, with `/input.txt` mounted read-only and `/output.txt` mounted read-write.


**linux.namespaces**: lists the namespaces to create. PID, mount, network, UTS, IPC, and user are present, matching the requirements. The cgroup and time namespaces are not requested in this minimal spec; production runtimes would typically include them.


**linux.uidMappings, gidMappings**: define the user-namespace mapping. UID 0 inside maps to UID 1000 on the host, with a range size of 1. This means the container's only valid UID is 0 (which is host UID 1000). A more permissive mapping might be `{containerID: 0, hostID: 100000, size: 65536}`, allowing the container to have a full range of UIDs all mapped into a high host range.


**linux.resources**: cgroup limits. Memory limit is 256 MiB (268,435,456 bytes). CPU quota of 20,000 microseconds per 100,000-microsecond period gives 20% of one CPU, which is 200m. The kernel will enforce these via the cgroup hierarchy the runtime creates.


**linux.seccomp**: a restrictive seccomp profile that allows only the system calls a simple Python script needs. The default action is `SCMP_ACT_ERRNO`, which returns an error for any system call not explicitly allowed. The allowed list covers basic file IO and process control. A real Python script might need additional calls (`socket`, `connect`, `bind` for networking; `getrandom` for random number generation; etc.); the minimal sketch leaves these out for brevity.


The spec, in concrete form, is what runc consumes when invoked as `runc create &#x3C;container-id>`. The runtime translates the spec into the sequence of kernel calls traced in §3.6.


---


**Q3.** A team at Verdant proposes to run a workload as a "privileged container" because it needs to manage iptables rules on the host. Describe what `--privileged` does in concrete kernel terms, what the security implications are, and what a less dangerous alternative would look like.


Hint
`--privileged` is shorthand for several kernel-level grants. The alternative is to be precise about which grants are actually needed.


**Answer:** Running a container with `--privileged` (Docker) or its equivalent in other runtimes (`securityContext.privileged: true` in Kubernetes) instructs the runtime to grant the container a broad set of privileges that defeat most of the isolation a normal container has.


Concretely, `--privileged` does the following in modern Docker:


1. **Grants all Linux capabilities to the container.** Normally Docker drops about a dozen capabilities (`CAP_SYS_ADMIN`, `CAP_NET_ADMIN`, `CAP_AUDIT_WRITE`, and others), keeping only a safe set. With `--privileged`, all capabilities are granted, including `CAP_SYS_ADMIN` (which is roughly "do anything"), `CAP_NET_ADMIN` (manage network configuration including iptables), `CAP_SYS_PTRACE` (debug other processes), and so on.


2. **Removes the seccomp profile.** Normally Docker applies a default seccomp profile that blocks dangerous system calls. With `--privileged`, no seccomp profile is applied, so all system calls are available.


3. **Removes the AppArmor or SELinux profile.** Normally a MAC profile restricts what the container can access on the filesystem and at the system-call layer. With `--privileged`, these profiles are not applied.


4. **Exposes all host devices.** The container can access `/dev/*` from the host, including raw disk devices, the host's memory (`/dev/mem`), and so on.


5. **Removes the read-only restrictions** on certain procfs and sysfs paths that the normal container model would protect.


The combined effect is that a privileged container has essentially the same access to the host as a root shell on the host. The isolation that namespaces and cgroups provide remains (the container still has its own PID namespace, its own mount namespace, etc.), but the privilege boundary is gone. A privileged container can mount the host's root filesystem, load kernel modules, install kernel rootkits, modify the host's iptables, read any process's memory, and otherwise act as a privileged host process.


The security implication is severe. A compromised privileged container is effectively a compromised host. There is no meaningful security boundary between a privileged container's processes and the host. In a multi-tenant cluster, a privileged container is a tenant boundary violation in waiting.


The less dangerous alternative is to grant only the specific capability the workload needs. For iptables management, that capability is `CAP_NET_ADMIN`. In Docker:


```
docker run --cap-add=NET_ADMIN ... my-image
```


In Kubernetes:


```
securityContext:
  capabilities:
    add: ["NET_ADMIN"]
```


The container can now run `iptables` commands but does not have the rest of the privileged set. Seccomp is still enforced, the AppArmor profile is still applied, host devices are not exposed.


For an even tighter restriction, the workload's network reach can be limited via Kubernetes NetworkPolicy or via the CNI (Cilium can enforce L7 policies on the workload). And if the workload only needs to modify the container's own network namespace, not the host's, it doesn't even need `CAP_NET_ADMIN` at the host level; it needs the capability within its own network namespace.


The principled approach is to ask: what specific kernel operations does this workload need to perform? Grant only those. `--privileged` is the lazy answer that converts a small need into a host-level security gap. It is appropriate in approximately zero production scenarios; the cases where it is justified (kernel debugging, certain low-level instrumentation) are rare and should be deliberately segregated from normal application workloads.


A platform team should treat any request for `--privileged` as a design conversation: what is needed? Why? What are the specific capabilities? Can the same goal be achieved by an init container that prepares the host once and is then removed? By a daemon set with carefully scoped capabilities? By a sidecar that runs in the container's network namespace but doesn't touch the host? The answers usually point to a tighter design.


### Think Deeper


**Q1.** The "containers share the kernel" property is both a strength and a weakness. State the strongest version of each, with concrete consequences.


**Discussion:** Strength: shared kernel means containers are cheap. There is no kernel boot, no virtual hardware, no per-container memory cost for kernel data structures (containers share the kernel's page cache, the kernel's slab allocator, the kernel's TCP/IP stack). A host can run hundreds of containers where the equivalent VM density would be tens. Container start times are tens of milliseconds where VM boot times are tens of seconds. Container memory overhead per workload is the workload's memory; VM overhead per workload is the workload's memory plus the kernel's. This density and speed advantage is what made containers economically attractive enough to displace VMs in many use cases.


Weakness: shared kernel means containers are not truly isolated at the level VMs are. A kernel bug that gives one container privilege escalation can affect all containers on the host. A kernel security patch is a host-level decision, not a container-level one. Containers cannot run a different kernel than the host (Linux container on Windows host requires a Linux VM under the covers, eliminating the density advantage). Containers' isolation strength depends on the kernel's correctness and on the layered security mechanisms (namespaces, cgroups, capabilities, seccomp, MAC policies); each is a defense, but each has had vulnerabilities.


The honest framing is: containers are the right isolation level for *most* multi-tenant workloads where the tenants are reasonably trusted. They are not the right isolation level for adversarial multi-tenancy (where one tenant may actively try to break the boundary). For adversarial multi-tenancy, the industry has moved to either VMs as the isolation boundary (with containers inside VMs for density) or to specialized container runtimes like Kata Containers and Firecracker that combine container-like UX with VM-level isolation. Chapter 18 returns to this when discussing confidential computing.


The further-out trend is "microVMs" (Firecracker, Cloud Hypervisor) that boot in 100ms with kernel-level isolation. They occupy a middle ground: VM isolation strength with container-like density. By 2026 they are used in serverless platforms (AWS Lambda runs on Firecracker) and in some sandboxing contexts, but they are not the default for general container workloads. The default remains "shared kernel, layered security," with the understanding that the boundary is not absolute.


---


**Q2.** What does the existence of the OCI Runtime Specification tell us about the maturity of container technology in 2026?


**Discussion:** The OCI Runtime Specification's existence and adoption tells us that container technology has progressed past the "hot new thing" stage and into the "load-bearing infrastructure" stage. Standards emerge when an ecosystem needs interoperability, when no single vendor can or should define the abstraction, and when the stakes are high enough that vendor lock-in is unacceptable.


In 2014, "container" meant "Docker." By 2026, "container" means "OCI image, OCI runtime, OCI distribution," each with multiple implementations. Docker is one of many. containerd, CRI-O, Podman, and crun all implement the OCI Runtime Specification. The ecosystem has commoditized the substrate.


The standardization has practical consequences:


1. **Kubernetes can talk to any OCI-compliant runtime.** The Container Runtime Interface (CRI) is the Kubernetes-side abstraction, and any runtime that implements the OCI specification (with CRI shim) plugs in. This is why the Docker-to-containerd transition in Kubernetes (formalized in 2022) was an internal change, mostly invisible to users.


2. **Images are portable across registries and runtimes.** An image built with BuildKit can run on Podman; an image pulled from Docker Hub can run on containerd; an image built with `nerdctl` can be pushed to GHCR. The portability is not aspirational; it is the daily reality.


3. **Alternative runtimes can innovate.** Kata Containers can implement the OCI spec while using a microVM for isolation. gVisor can implement the OCI spec while using a userspace kernel. The standard sets the contract; the implementations can vary in how they achieve container-like semantics.


4. **Tools can compose.** A pipeline can use BuildKit to build, Skopeo to copy, cosign to sign, and Trivy to scan, with each tool understanding the same image format. The supply-chain tooling (Chapter 18) is possible because of the standardization.


The maturity comes with a cost: the standards constrain. A novel container-like idea (say, a runtime with a completely different image format) has to either retrofit into the OCI standards or accept being a non-standard ecosystem participant. This is the normal cost of standardization, and on net it is paid willingly.


A historical parallel: the Linux kernel's stable ABI made userspace tools portable across kernel versions. The Internet's standards (TCP/IP, HTTP) made vendor-neutral networking possible. Container standards play the same role for the container ecosystem. The standards are slower than any single vendor's innovation pace, but they are what made the ecosystem possible.


---


**Q3.** Predict what happens to the container abstraction over the next ten years. Will it persist in its current form? Will it be displaced? Will it evolve into something different?


**Discussion:** The container abstraction (process plus namespaces plus cgroups plus rootfs from an OCI image) has been remarkably stable since around 2015. The primitives haven't changed; the tooling has. This suggests the abstraction has found a reasonable fit with the underlying kernel features and with engineering needs. Stable abstractions tend to persist.


The likely path over the next ten years has three threads.


**Continuation.** The container abstraction will persist as the default for most workloads. The OCI specs will continue to evolve (new image features, supply-chain attestations, distribution improvements) without breaking the basic model. By 2036, most production workloads will still be containers in the recognizable 2026 sense.


**Refinement at the edges.** Specialized workload patterns will continue to spawn specialized runtimes. Confidential computing requirements will keep Kata Containers and similar microVM-based runtimes relevant. GPU workloads (Chapter 20) will continue to require GPU-aware extensions to the runtime. Edge workloads (Chapter 9, Chapter 27) will continue to use lighter-weight alternatives like V8 isolates and WebAssembly modules. These specialized runtimes will not displace containers; they will fill niches where containers are not the right fit.


**Possible displacement in specific domains.** WebAssembly's growth could displace containers in cases where the workload is simple enough that a Wasm module is sufficient. The case is strongest for short-lived stateless functions (serverless), where Wasm's millisecond cold starts dominate. The case is weakest for stateful long-running services, where the container's filesystem model and process model are advantages. Containers will continue to be the default for the latter; Wasm may become the default for the former, with the boundary shifting over time. Chapter 27 returns to this.


The aspect most likely to change is not the container abstraction itself but the runtime stack around it. AI agents that manage containers (Chapter 23) will increase. Declarative interfaces over containers (Crossplane, Argo CD) will continue to grow. The container will become more of a primitive and less of the thing engineers think about directly. By 2036, "deploy a container" may be done by an agent for most workloads, with the engineer specifying intent at a higher level.


The deepest question is whether the kernel-level mechanics will still matter to engineers in 2036. The answer, I suspect, is yes, because debugging never goes away. The abstractions are leakier under stress, and stress is when the engineer needs to know what they actually have. As long as containers are kernel-level constructs, kernel-level mechanics will matter to the engineers who debug them. The first-principles view persists.


## Chapter Summary


This chapter built the kernel-level mental model of a container. A container is a process placed in Linux namespaces (which isolate views), constrained by cgroups (which limit and account for resource use), rooted in a filesystem assembled from an OCI image's layers, with security layered on via dropped capabilities, seccomp filters, and (in rootless mode) user-namespace remapping. The "container is a lightweight VM" framing is misleading; the precise framing is "container is a Linux process with the kernel cooperating in isolating it from other processes."


We traced what `docker run` does, step by step, from image acquisition through namespace creation, filesystem setup, cgroup placement, security policy application, network setup, and finally the user's command. The kernel-level mechanics produced by this trace (Workflow #1) are the foundation for everything in Part II.


We surveyed the OCI Image Specification's layer model, noting that layers are immutable (by content-derived digest), which is a strength for caching and tamper detection and a weakness for secret leakage (secrets baked into intermediate layers persist).


The first-principles view matters because debugging, security reasoning, and performance reasoning all require it. A platform engineer who treats containers as opaque will run into cases the abstraction doesn't cover.


Chapter 4 builds outward from these primitives. We will look at the broader container ecosystem in 2026: Docker, Podman, containerd, BuildKit, the OCI standards beyond Image (Runtime and Distribution), rootless containers, and the practical question of when "just use Docker" is fine and when the choice matters. Chapter 5 then takes the next step: Kubernetes as the operating system that schedules and orchestrates these containers at scale, with the reconciliation loop as the central pattern.

© Socratopia — socratopia.app← PreviousPaved Roads, Golden Paths, and the IDP Mental ModelNext →The Container Ecosystem: Docker, Podman, containerd, BuildKit•*Treating a container as a lightweight VM costs you when debugging or reasoning about security. Want to follow that thread into Chapter 4 and see how Podman and containerd split the work?

Download FreeSocratopia · No reading required · No language barrier