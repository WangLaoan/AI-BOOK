# Chapter 4: The Container Ecosystem: Docker, Podman, containerd, BuildKit


For most of the 2010s, "container" and "Docker" were synonyms. By 2026, that synonymity is gone. Docker is one tool among several, the OCI standards have commoditized the substrate, and a platform engineer has to make explicit choices about runtimes, builders, and registries. The choices are not always large, but they are real, and pretending Docker is still the only answer is a way to acquire technical debt without noticing.


This chapter is a tour of the 2026 container ecosystem. We will look at the three OCI standards (Image, Runtime, Distribution) and what each defines. We will compare Docker, Podman, containerd, and CRI-O, with attention to what each actually does and where it sits in the stack. We will look at BuildKit, the modern image builder, and the practical advantages it provides over the original Docker build. We will examine rootless containers, the security advancement that should be the default for most workloads by 2026. And we will end with a pragmatic question: when does "just use Docker" still work, and when does the choice between tools matter?


## 4.1 The Three OCI Standards


Chapter 3 introduced the OCI Image Specification. There are two more. Together they cover the full lifecycle of a container.


### OCI Image Specification


The Image Specification defines what a container image is on disk and in transit. An image is a manifest (a JSON document) plus a config (another JSON document) plus a set of layers (each a tarball or compressed tarball). The manifest references the config and the layers by content-addressed digest. The config records the runtime defaults: entrypoint, command, environment, working directory, exposed ports, labels.


The specification is intentionally small. It does not define how images are built; it defines what an image is once built. Multiple builders (Docker build, BuildKit, Buildah, Kaniko, ko, Jib) all produce OCI-compliant images via different mechanisms.


### OCI Runtime Specification


The Runtime Specification defines what a runtime should do to launch a container from a bundle on disk. A bundle is a directory containing an unpacked rootfs (the image's layers, flattened) and a `config.json` (an OCI runtime spec, as we sketched in Chapter 3's exercises). The Runtime Specification covers what `config.json` can say: which namespaces to create, which mounts to set up, which cgroup limits to enforce, which capabilities and seccomp profile to apply, what process to execute.


The reference implementation of the OCI Runtime Specification is `runc`, originally extracted from Docker and now maintained by the OCI itself. Alternative runtimes include `crun` (a C implementation, faster startup), `runsc` (gVisor's user-space kernel), `kata-runtime` (Kata Containers, microVM-based), and `youki` (a Rust implementation).


A higher-level runtime (containerd, CRI-O, Podman) consumes the OCI Runtime Specification by writing the `config.json` and invoking a low-level runtime like `runc`. The low-level runtime is the thing that actually makes the kernel calls.


### OCI Distribution Specification


The Distribution Specification defines how a registry serves images over HTTP. It defines the URL structure (`/v2/{name}/manifests/{tag}`, `/v2/{name}/blobs/{digest}`), the authentication mechanisms (Bearer tokens, Basic auth), the upload and download protocols, and the manifest list (for multi-architecture images).


Every major registry implements this specification in 2026: Docker Hub, GitHub Container Registry, Google Artifact Registry, Amazon ECR, Azure Container Registry, Harbor, and the open-source registries used in air-gapped environments. Tools like `skopeo` can copy images between registries because all the registries speak the same protocol.


### What the Standards Enable


The OCI standards' practical effect is the separation of concerns we noted in Chapter 3. The image format is one decision (made by the OCI). The runtime is another decision (Docker, containerd, Podman, kata). The registry is a third decision (Docker Hub, ECR, Harbor). The build tool is a fourth (Docker build, BuildKit, Buildah, Kaniko). Each can be chosen independently. The standards are the contract that lets them interoperate.


This is why "Docker" in 2026 is not the same as "containers." Docker is one possible tool for each role. The platform engineer's job is to choose tools for each role with the trade-offs in mind.


## 4.2 The Container Stack in 2026


A modern container deployment has several layers. Walking up from the kernel:


**Layer 1: The Linux kernel.** Provides namespaces, cgroups, capabilities, seccomp, the network stack. Chapter 3 covered this.


**Layer 2: The low-level OCI runtime** (`runc`, `crun`, `youki`, `kata-runtime`, `runsc`). Reads an OCI runtime spec and makes the kernel calls. This is the layer that actually creates the container.


**Layer 3: The high-level runtime** (containerd, CRI-O, Podman's runtime). Manages container lifecycle: pulls images, unpacks them, generates the OCI runtime spec, invokes the low-level runtime, handles container state. This is the layer that exposes a usable API.


**Layer 4: The orchestrator interface** (CRI for Kubernetes). The contract between the orchestrator and the high-level runtime. Chapter 5 returns to CRI.


**Layer 5: The orchestrator** (Kubernetes, Nomad, ECS). Decides which containers to run where, on what schedule, with what scaling and recovery behavior. Chapter 5 covers Kubernetes.


**Layer 6: The platform tools** (Helm, Kustomize, Argo CD, Backstage). Wrap orchestrator concepts in higher-level abstractions for engineers to use. Part IV (Chapters 10-12) covers GitOps and CI/CD.


Docker, depending on how it is installed, occupies layers 3 and parts of layer 5 (Docker Compose for orchestration). containerd occupies layer 3. Kubernetes occupies layer 5 (using containerd or CRI-O at layer 3). Podman occupies layer 3 and a partial layer 5 (pods, but not cluster-level orchestration).


The platform engineer's question is: which tool occupies which layer in our stack, and what does that choice cost us in interoperability, performance, security, and operational burden?


## 4.3 Docker


Docker is the original. It is also, in 2026, less central than it once was.


Modern Docker is a daemon (`dockerd`) that talks to containerd under the hood. When you run `docker run`, the Docker CLI talks to dockerd, which talks to containerd, which talks to runc, which makes the kernel calls. Docker sits on top of containerd; it is a higher-level interface plus some additional functionality (Docker Compose, the Docker build system, swarm mode, an opinionated CLI).


### Strengths


Docker's strengths in 2026 are mostly historical and ergonomic. The CLI is familiar to almost every developer. `docker build`, `docker run`, `docker compose up` are commands engineers learn early and remember. The documentation is extensive. The integrations are everywhere.


For development workflows, Docker remains a strong choice. A developer's laptop running Docker Desktop can build images, run multi-container applications via Docker Compose, and exercise services in a way that closely mirrors production. The friction is low.


### Weaknesses


Docker's weaknesses in 2026 are also real. Three are worth noting:


**The daemon model.** Docker runs as a privileged root daemon. Any user in the `docker` group can launch privileged containers, which is effectively root access to the host. This is a security concern in shared environments (multi-user CI runners, shared dev hosts).


**The CLI's scope sprawl.** `docker` does many things: build, run, registry interaction, networking, volumes, secrets, swarm. The breadth made sense in 2014 when Docker was building the entire ecosystem. In 2026, with each role having a specialized tool, the Docker CLI's scope feels both bloated and incomplete (it has too much for some roles, not enough for others).


**Licensing and corporate uncertainty.** Docker Inc. made paid-tier changes for Docker Desktop in 2021 that surprised many users. The image registry has had similar pricing surprises. None of this affects Docker the software directly, but it has created institutional caution about depending on Docker as a long-term default.


### When Docker Is Right


Docker remains a good default for developer machines, for small-team development workflows, and for educational contexts. The CLI's familiarity is real value. The Docker Compose format is excellent for multi-container local development.


For production runtimes, Docker's role has been ceded. Kubernetes deprecated direct Docker integration in 2022 and now uses containerd or CRI-O. Most cloud platforms run containerd directly. Docker the daemon is not what runs containers in production in 2026; containerd is, and Docker is one of the tools that can drive containerd.


## 4.4 Podman


Podman is Red Hat's response to Docker. It is a runtime, a CLI, and a daemonless architecture, designed to be a Docker drop-in replacement with several improvements.


### The Daemonless Architecture


Podman's defining choice is that there is no daemon. The `podman` CLI directly invokes the low-level runtime for each command. There is no long-running root process that mediates container operations. This simplifies the deployment (no daemon to start, monitor, or upgrade) and improves security (no privileged root daemon, so user accounts have direct visibility into their own containers without any shared root surface).


For a user, the practical difference is that `podman ps` shows only that user's containers. There is no shared visibility across users. This is the right default for shared environments.


### Rootless by Default


Podman runs containers as the invoking user by default, using the user namespace to map the container's root (UID 0) to the user's UID outside. This is the rootless container model, which Chapter 4 returns to below. Docker can also do rootless, but it is opt-in; Podman makes it the default.


### Pods


Podman has the concept of a "pod" (which is where the name comes from). A pod is a group of containers that share namespaces, modeled directly on Kubernetes Pods. This makes Podman a useful local-development tool for Kubernetes workloads, because the local development model is closer to the production deployment model.


### Compatibility


Podman's CLI is intentionally compatible with Docker's. `podman run`, `podman build`, `podman compose` all work similarly to their Docker equivalents. Many shops use Podman as a drop-in replacement on Linux hosts.


### When Podman Is Right


Podman is the right choice when:


- You want a daemonless container experience on Linux.
- You want rootless containers by default.
- You value the security properties of having no shared root daemon.
- You are in the Red Hat ecosystem (RHEL, Fedora) where Podman is the supported default.


Podman is less complete than Docker for macOS development (Docker Desktop has a more polished VM-based macOS experience). Podman Machine narrows the gap but does not close it entirely. For shops where macOS development is dominant, Docker Desktop is still often the choice.


## 4.5 containerd


containerd is the high-level runtime that Kubernetes uses by default in 2026. It was extracted from Docker in 2017, donated to the CNCF, and graduated in 2019. It is now the dominant runtime in Kubernetes deployments.


containerd is intentionally lower-level than Docker. It does not have a developer-friendly CLI (its CLI, `ctr`, is for debugging, not for daily use). It does not build images (you use BuildKit or another builder). It does not orchestrate multi-container applications (you use Kubernetes or Docker Compose).


What containerd does:


- **Image management**: pull, push, list, remove images. It speaks OCI Distribution.
- **Container lifecycle**: create, start, stop, delete containers. It generates OCI runtime specs and invokes a low-level runtime like runc.
- **Storage management**: manage the overlay snapshots that form container filesystems.
- **Plugin architecture**: containerd is plugin-based, with snapshotter plugins, runtime plugins, and event plugins.


containerd's API is a gRPC interface. The Kubernetes CRI shim talks to containerd over this gRPC interface. The `nerdctl` CLI is a Docker-compatible CLI for containerd; it is the closest thing containerd has to a daily-use interface.


### When containerd Is Right


containerd is the right choice when:


- You are running Kubernetes. Almost every modern Kubernetes distribution uses containerd by default (or CRI-O; see below).
- You want a minimal, focused runtime without the Docker daemon's broader scope.
- You are building a custom orchestrator and want a stable runtime abstraction.


For developer machines, containerd alone is rarely the choice; the lack of a polished CLI is a real friction. Engineers running containerd locally usually do so with `nerdctl` on top.


## 4.6 CRI-O


CRI-O is an alternative high-level runtime, specifically designed for Kubernetes. It was developed by Red Hat (with collaboration from Intel and others) starting in 2016. Its scope is narrower than containerd's: it is a runtime for Kubernetes, not a general-purpose container runtime.


CRI-O implements the Kubernetes Container Runtime Interface (CRI) directly. It does not have its own broader API. It does not have a daily-use CLI for engineers; it is meant to be driven by kubelet. Its dependencies are minimal: it uses runc, the standard image management libraries (`containers/image`), and the standard storage libraries (`containers/storage`).


### When CRI-O Is Right


CRI-O is the right choice when:


- You are running OpenShift or another Red Hat Kubernetes distribution.
- You want a runtime that is purpose-built for Kubernetes and nothing else.
- You value the minimal surface area (less code, fewer features, less to maintain).


CRI-O and containerd both work for Kubernetes. The choice between them is often determined by your Kubernetes distribution's default. Both are mature enough that switching between them is rarely the source of production issues.


## 4.7 BuildKit and Modern Image Build


How an image is built turns out to matter as much as how it is run. The original Docker build, going back to 2013, was a linear interpreter of Dockerfiles. Each instruction produced a new layer, and the layers had to be built in sequence. Caching was conservative: any change to an early instruction invalidated all subsequent caches.


BuildKit is the modern replacement. It is a separate project (originally Docker's, now widely used by many builders) that produces OCI images via a more powerful execution model. BuildKit can:


- **Execute build steps in parallel** where the build graph allows it.
- **Cache aggressively at the layer level** with content-addressed caching.
- **Mount secrets at build time** without writing them to layers.
- **Mount SSH agents** for fetching private dependencies during build.
- **Cache mounts** for tools like `apt`, `pip`, and `go mod`, so build dependencies are downloaded once and reused.
- **Cross-compile** for multiple architectures from a single build host.


In practical terms, BuildKit cuts image build times by 2x to 10x for typical workloads, and it solves the secret-leakage problem that plagued the original Docker build.


### A BuildKit Dockerfile Example


```
# syntax=docker/dockerfile:1.6

FROM golang:1.22 AS build
WORKDIR /src
COPY go.mod go.sum ./
RUN --mount=type=cache,target=/go/pkg/mod \\
    go mod download
COPY . .
RUN --mount=type=cache,target=/go/pkg/mod \\
    --mount=type=cache,target=/root/.cache/go-build \\
    CGO_ENABLED=0 go build -o /out/app ./cmd/app

FROM gcr.io/distroless/static:nonroot
COPY --from=build /out/app /app
USER nonroot
ENTRYPOINT ["/app"]
```


Three things are worth noting:


The `--mount=type=cache` instructions tell BuildKit to cache the Go module cache and the Go build cache across builds. The first build is slow; subsequent builds reuse the caches. The caches are not part of the resulting image; they are scratch space for the build.


The multi-stage build (`FROM ... AS build` then `FROM gcr.io/distroless/static`) produces a final image containing only the compiled binary, not the Go toolchain. The final image is tens of megabytes, not gigabytes.


The `--mount=type=secret` instruction (not shown here, but standard) lets the build process read a secret from a host-side file without the secret being written to any layer. This solves the secret-leakage problem from Chapter 3.


### Other Modern Builders


BuildKit is not the only modern builder:


- **Buildah** (Red Hat) is a daemonless image builder. It can build OCI images from Dockerfiles or from imperative scripts. It is the Podman ecosystem's builder.
- **Kaniko** (Google) builds images inside Kubernetes Pods, useful for CI pipelines where running a Docker daemon is not desirable.
- **ko** (Google) builds Go applications into OCI images without a Dockerfile, by directly calling the Go toolchain and packaging the result.
- **Jib** (Google) does the same for Java applications, using Maven or Gradle.
- **Nixery** packages Nix-derived images, with deeper layer reuse.


Each has trade-offs. BuildKit is the most general and is the default in most environments. The specialized builders (ko, Jib) shine for their target languages because they avoid the Dockerfile entirely.


## 4.8 Rootless Containers


The kernel-level mechanics from Chapter 3 included the user namespace, which can map the container's root user to a non-root user on the host. A container running with this mapping is called a *rootless container*. By 2026, rootless containers should be the default for most workloads, with exceptions for the few cases that genuinely need privilege.


### The Security Argument


A normal container, even with the standard capability drops and seccomp profile, has root as UID 0. The user namespace is not always engaged. If the container is compromised, the attacker has root inside the container's namespaces, which (depending on capabilities and seccomp) may be a useful position from which to attempt host escape.


A rootless container has UID 0 inside the container mapped to a non-root UID outside. If the container is compromised, the attacker is non-root from the host's perspective. The attacker has no privileged access to host resources; the security boundary is the user namespace boundary plus the rest of the standard container security stack.


This is a meaningful defense in depth. Container escapes have historically required root inside the container as a starting point. The rootless model raises the cost of escape significantly.


### The Practical Argument


Rootless containers are also operationally cleaner. A user can run containers without sudo access. A CI runner does not need a privileged daemon. A multi-tenant host can give each tenant their own container runtime without granting cross-tenant access.


### The Limitations


Rootless containers have limitations:


- **Networking** is more restricted. A rootless container cannot bind to ports below 1024 without additional capabilities or sysctl tuning. The user-mode networking implementation (`slirp4netns` or the newer `pasta`) is slower than the kernel's normal bridge networking.
- **Some Kubernetes features** assume root for the container. Pod Security Standards in modern Kubernetes can enforce non-root, but some workloads (databases that initialize their data directory, some sidecar injection tools) need adjustment to work non-root.
- **Storage drivers** are more limited. Overlay filesystems work in rootless mode (`fuse-overlayfs` or kernel-supported variants), but performance can be lower.


For most application workloads (HTTP services, batch jobs, scheduled tasks), the limitations are addressable and rootless is the right default. For some specialized workloads (anything that needs `CAP_NET_ADMIN`, anything that mounts host paths, anything that uses GPU devices in certain modes), rootful containers are still required.


### Configuring Rootless in Kubernetes


A Kubernetes Pod can be configured to run rootless by setting:


```
apiVersion: v1
kind: Pod
metadata:
  name: my-app
spec:
  securityContext:
    runAsNonRoot: true
    runAsUser: 10001
    runAsGroup: 10001
    fsGroup: 10001
    seccompProfile:
      type: RuntimeDefault
  containers:
    - name: app
      image: my-app:1.2.3
      securityContext:
        allowPrivilegeEscalation: false
        readOnlyRootFilesystem: true
        capabilities:
          drop: ["ALL"]
```


This Pod runs as UID 10001, cannot escalate privileges, has a read-only root filesystem, drops all capabilities, and applies the runtime's default seccomp profile. The container's image must be built to work as a non-root user (the Dockerfile should use `USER nonroot` or similar).


The Pod Security Standards in Kubernetes (the "restricted" profile in particular) enforce many of these as policy. A platform team can require all Pods to meet the restricted profile, with explicit exceptions for the workloads that genuinely need elevated privileges.


## 4.9 The Practical Decision Matrix


When should a platform engineer reach for which tool? A 2026 decision matrix:


**For developer machines (Linux):** Docker or Podman. Both are mature. Podman has the rootless and daemonless advantages. Docker has the macOS ecosystem (via Docker Desktop). Pick by team preference and ecosystem alignment.


**For developer machines (macOS):** Docker Desktop, Rancher Desktop, or Podman Desktop. Docker Desktop is the most polished. Rancher Desktop wraps the open-source stack (containerd + Kubernetes) in a desktop application. Podman Desktop is the daemonless option.


**For CI builders:** BuildKit (often via `docker buildx`) or Kaniko (if running inside Kubernetes). Avoid the legacy Docker build for any new CI pipeline.


**For Kubernetes node runtime:** containerd (the default) or CRI-O (if on OpenShift or by preference). Both are fine. Do not run Docker as the node runtime; Kubernetes no longer supports it directly.


**For image registries:** A managed registry (GitHub Container Registry, Google Artifact Registry, Amazon ECR, Azure Container Registry) for most use cases. Harbor for on-prem or air-gapped environments. Avoid running a self-hosted registry without a strong reason.


**For local Kubernetes development:** kind (Kubernetes-in-Docker), minikube, or k3d. kind is the lightest and fastest; minikube has the broadest feature support; k3d uses k3s and is fast to start.


The deeper principle is that "the container ecosystem" is no longer a single product. It is a collection of standards and a market of tools that interoperate. A platform engineer who clings to "we just use Docker" is leaving capability on the table. A platform engineer who chases every new tool is paying for novelty without leverage. The right posture is to know the ecosystem and pick deliberately.


## 4.10 Thread B Sidebar: The URL Shortener via Docker Compose


To make the local-development model concrete, here is Thread B's URL shortener — the same service that appeared in §3 as a bare-metal-VM deployment with Python, Redis, and nginx installed via systemd units — now packaged as four containers via Docker Compose. The application code is unchanged; the operational surface compresses from "install Python, install Redis, install nginx, write three systemd units, manage three users, manage three logrotate configs" to a single `docker compose up`. The Compose file below *is* the deployment description in a way no systemd unit file ever was — that is what makes Compose the right tool for local development of a multi-service application, and what the bare-metal version cannot match. The same service will appear in Chapter 5 as a Kubernetes deployment and in Chapter 27 as a serverless and edge deployment.


```
services:
  api:
    build: ./api
    ports:
      - "8080:8080"
    environment:
      - DATABASE_URL=postgres://shortener:devpass@db:5432/shortener
      - REDIS_URL=redis://cache:6379
    depends_on:
      db:
        condition: service_healthy
      cache:
        condition: service_started
    healthcheck:
      test: ["CMD", "wget", "--spider", "-q", "http://localhost:8080/health"]
      interval: 10s
      timeout: 3s
      retries: 3

  db:
    image: postgres:16
    environment:
      - POSTGRES_USER=shortener
      - POSTGRES_PASSWORD=devpass
      - POSTGRES_DB=shortener
    volumes:
      - db-data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U shortener"]
      interval: 5s
      timeout: 2s
      retries: 5

  cache:
    image: redis:7-alpine
    command: redis-server --save "" --appendonly no
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 5s

volumes:
  db-data:
```


This is a complete, self-contained local development environment. `docker compose up` brings up a Postgres, a Redis, and the URL shortener service, with health checks. An engineer can develop against this stack on their laptop. The same service definitions will translate, with some adaptation, to a Kubernetes deployment in Chapter 5.


The Docker Compose format is one of the things Docker did genuinely well. It captures the structure of a multi-container application in a way that is readable and reproducible. For local development, it remains a strong choice in 2026 even when production runs on Kubernetes.


## 4.11 Exercises


### Concept Check


**Q1.** A new engineer asks: "Why does Kubernetes use containerd instead of Docker now? Wasn't Docker the original?" Explain in your own words, with reference to the OCI standards.


Hint
Docker is not a single thing. What was actually using what?


**Answer:** Docker is a stack, not a monolith. In modern Docker, the `docker` CLI talks to `dockerd`, which talks to `containerd`, which talks to `runc`, which makes the kernel calls. containerd is the high-level runtime that does the actual container management; Docker the daemon is a higher-level interface plus extra features (Docker Compose, Docker build, swarm).


Kubernetes needs a runtime that implements the Container Runtime Interface (CRI). Originally, Kubernetes integrated with Docker through a shim layer (`dockershim`) that translated between Kubernetes' CRI calls and Docker's older API. This shim was extra code, extra latency, and extra maintenance burden.


containerd and CRI-O both implement CRI directly. They are the layer Kubernetes actually needs. Going through Docker to reach containerd was an indirection without value: Kubernetes was using Docker as a wrapper around containerd, when it could just talk to containerd directly.


In 2020, Kubernetes announced the deprecation of dockershim. In 2022, with Kubernetes 1.24, dockershim was removed. Clusters that used Docker as the node runtime had to migrate to containerd or CRI-O. The migration was, for most clusters, a configuration change rather than a workflow change: the same images still ran, the same Pods still worked, the cluster just stopped going through Docker to get to containerd.


The OCI standards made this transition possible. Because the image format is OCI, images built with Docker still ran fine on containerd. Because the runtime is OCI, the underlying execution was identical (both Docker and containerd ultimately invoke runc). The transition was an architectural cleanup that the OCI standards' existence made possible.


The takeaway: "Docker" in 2014 meant "the only way to run containers"; "Docker" in 2026 means "a development-oriented stack on top of OCI standards, with some unique tooling (Compose, Docker Desktop) and a different operational model (daemon-based)." Kubernetes moved off the Docker stack because the stack was a wrapper around what Kubernetes actually needed; the wrapper had value for developers but not for the production runtime.


---


**Q2.** Distinguish a high-level container runtime from a low-level OCI runtime. Give two examples of each and explain what they do.


Hint
What does each layer take as input and produce as output?


**Answer:** A low-level OCI runtime takes an OCI bundle (a directory with an unpacked rootfs and a `config.json`) and makes the kernel calls to create the container described by the bundle. Its input is a fully-specified container configuration; its output is a running container. Examples: `runc` (the reference implementation in Go), `crun` (a C implementation, faster startup), `youki` (a Rust implementation), `kata-runtime` (a microVM-based runtime that implements the OCI Runtime spec).


A high-level container runtime takes higher-level intent (an image name, container args, resource limits) and orchestrates everything needed to make that intent work: pulls the image from a registry, unpacks the image into a snapshot, generates the `config.json`, writes the bundle to disk, invokes a low-level runtime, manages the container's lifecycle. Examples: containerd (CNCF, used by most Kubernetes installs), CRI-O (Red Hat, used by OpenShift), Podman (Red Hat, daemonless, both runtime and CLI).


The distinction is one of abstraction level. A low-level runtime is a tool for executing a precise specification. A high-level runtime is a tool for managing the lifecycle of containers from intent to execution. The high-level runtime is the layer that engineers and orchestrators typically interact with; the low-level runtime is the layer that talks to the kernel.


Why have both? The separation lets each layer evolve independently. A new low-level runtime (Kata for stronger isolation, gVisor for kernel sandboxing) can be plugged in without changing the high-level runtime. A new high-level runtime (a custom orchestrator's runtime) can use the same low-level runtime as everyone else.


A useful analogy: the low-level runtime is like a CPU; the high-level runtime is like an operating system. Both are necessary; each has its own concerns; they communicate through a stable interface (the OCI Runtime Specification).


---


**Q3.** What is a "rootless" container, and what specific kernel feature makes it possible?


Hint
The feature is one of the namespaces from Chapter 3.


**Answer:** A rootless container is a container where root (UID 0) inside the container is mapped to a non-root user on the host. From the container's perspective, it is running as root; from the host's perspective, the container's processes are running as some unprivileged user.


The kernel feature that makes rootless containers possible is the user namespace. The user namespace maintains its own UID/GID space and provides mappings between the namespace's UIDs/GIDs and the host's UIDs/GIDs. A user namespace can be configured so that UID 0 in the namespace maps to UID 100000 on the host (or any non-root host UID). A process that calls `getuid()` inside the namespace sees 0; the kernel knows that, for the purposes of host-level access checks, the process is running as 100000.


The practical effect is that the container's "root" can do everything root-like inside the container (own files in the container's filesystem, listen on privileged ports inside the container's network namespace, manage processes in the container's PID namespace) but has no privileged access to the host. The container's UID 0 cannot read the host's `/etc/shadow`, cannot bind to host port 80, cannot kill the host's processes.


Podman uses the user namespace by default; the invoking user's containers run with the user namespace engaged, mapping the container's UID 0 to the user's host UID. Docker can do the same, but rootless Docker is installed via a separate path — the `dockerd-rootless-setuptool.sh` script — which configures a per-user systemd unit and the user-namespace mapping. (Note: the per-container `--userns=host` flag does the opposite — it tells Docker to *share* the host's user namespace, which disables user-namespace isolation; it is not the rootless switch.)


The security benefit is significant. A container escape that yields code execution as root inside the container yields code execution as an unprivileged user on the host. The attacker still needs a privilege escalation on the host to do real damage, which is a much higher bar than getting "shell as root" (the traditional starting point for post-exploitation).


The trade-off is some loss of capability inside the container. Rootless containers cannot bind to ports below 1024 (unless the host's `net.ipv4.ip_unprivileged_port_start` sysctl is tuned). Some networking modes (host networking, certain bridge configurations) require root and are not available. Some storage drivers don't work rootless. For most application workloads, these trade-offs are acceptable, and rootless is the right default. For specialized workloads, the trade-offs justify continuing to run rootful.


---


**Q4.** Describe two specific advantages of BuildKit over the original Docker build. Why do these advantages matter for a platform team?


Hint
Think about build time and about secret handling.


**Answer:** Two specific advantages of BuildKit over the original Docker build:


**1. Cache mounts and parallel execution.** BuildKit's `--mount=type=cache` instruction lets a build use a persistent cache for tools like `apt`, `pip`, `go mod`, and `cargo` without including the cache in the resulting image. The cache is mounted into the build step, used, and detached when the step completes. The next build starts with the cache already populated.


In the original Docker build, the only way to cache dependencies was to copy them into the image at an early step (so the layer was cached if its inputs hadn't changed). This worked when inputs were stable but produced large images (the entire dependency cache was in the image) and produced cache invalidation cascades (any change to the dependency manifest invalidated everything downstream).


BuildKit also executes independent build steps in parallel. A multi-stage build with three independent FROM stages can build them concurrently. The original Docker build was strictly linear.


Why this matters for a platform team: build times affect every developer's iteration cycle and every CI run. A typical platform's CI fleet runs thousands of builds per day. Cutting build times by 50% reduces CI cost, reduces developer wait time, and (this is the platform-team-visible effect) reduces the demand on the platform's CI infrastructure. A platform team that switches its build defaults from Docker build to BuildKit pays back the migration cost in CI savings within a quarter for a moderately sized organization.


**2. Secret mounts that don't leak into layers.** BuildKit's `--mount=type=secret` instruction provides a secret file to a build step as a temporary mount. The mount exists for the duration of the step and is removed when the step completes. The secret is never written to any layer.


The original Docker build had no equivalent. Build steps that needed secrets (private package repositories, signed-URL fetchers, sensitive build flags) had to either include the secret in an environment variable (which sometimes got into the build's history), pass it as a build arg (which was visible in image metadata), or copy a secret file into the image and delete it in a later step (which left the secret in an intermediate layer, recoverable by anyone who pulled the image).


The intermediate-layer trap was the most insidious. Engineers wrote Dockerfiles like:


```
COPY .npmrc /root/.npmrc
RUN npm install
RUN rm /root/.npmrc
```


The intent was to use the .npmrc (which contained an auth token) during install and then delete it. The effect was that the .npmrc was in the layer produced by the first `COPY` instruction, recoverable by anyone who pulled the image. Many production images shipped with embedded secrets because of this pattern.


BuildKit's secret mounts solve the problem cleanly. The secret is provided at build time without becoming part of any layer.


Why this matters for a platform team: container-image secret leakage is one of the most common supply-chain security incidents. A platform team that standardizes on BuildKit and provides templates that use `--mount=type=secret` eliminates an entire category of incidents. The Chapter 18 supply-chain security material returns to this.


A platform team that hasn't standardized on BuildKit is, in 2026, leaving both performance and security on the table. The migration from legacy Docker build to BuildKit is one of the higher-leverage platform investments.


---


**Q5.** When does "just use Docker" still work, and when does the choice between tools matter?


Hint
The answer depends on context: development versus production, scale, security posture, ecosystem.


**Answer:** "Just use Docker" still works in several contexts:


- **Local development on macOS or Windows.** Docker Desktop provides a polished VM-based experience for non-Linux developers. The alternatives (Rancher Desktop, Podman Desktop) are competitive but have not displaced Docker Desktop as the default.
- **Small teams with mostly developer-facing workflows.** A team of fewer than 20 engineers, mostly running containers locally for development, with production handled by a cloud provider's container service, doesn't need to make tool choices beyond Docker.
- **Educational contexts.** When teaching containers, Docker's familiarity makes it the lowest-friction choice. Switching to Podman or containerd adds vocabulary the learner doesn't need yet.
- **Tooling and integrations that assume Docker.** Some legacy tools (older CI systems, some IDE integrations) work most easily with Docker. The cost of switching may exceed the value.


The choice between tools matters in several contexts:


- **Production Kubernetes nodes.** Docker is no longer supported as a Kubernetes node runtime. Choosing containerd vs. CRI-O is a real decision, usually made by your Kubernetes distribution.
- **CI/CD pipelines at scale.** BuildKit (via `docker buildx`) or Kaniko (inside Kubernetes) gives much better performance and security than the legacy Docker build. At scale, the difference compounds into significant CI cost savings.
- **Multi-user shared environments.** Docker's daemon model with shared root access is a real security weakness in shared environments. Podman's daemonless rootless model is significantly better for shared dev hosts, multi-tenant CI runners, and similar contexts.
- **Air-gapped or regulated environments.** Red Hat's ecosystem (Podman, Buildah, Skopeo, CRI-O) is often the supported choice in regulated industries. Sticking with Docker may not pass compliance review.
- **High-security workloads.** Confidential computing, multi-tenant adversarial isolation, and similar high-security contexts may require Kata Containers or gVisor as the runtime. Docker can drive these (with configuration) but they are not Docker's default.
- **Resource-constrained or specialized hosts.** Edge environments may use lighter runtimes (Podman, k3s with its embedded containerd). IoT environments may use minimalist runtimes like crun.


The pragmatic rule: use Docker where its developer experience is the dominant value (local development on macOS/Windows). Use other tools where the technical or security properties of those tools matter more than the Docker familiarity (production Kubernetes nodes, large-scale CI, shared environments, security-sensitive workloads).


The platform team's job is to know the landscape and pick deliberately. A platform team that picks Docker for everything because Docker is what they know is making the wrong choice in several of the contexts above. A platform team that picks the trendiest alternative is paying for novelty. The right posture is to know the trade-offs.


### Application Problems


**Q1.** Sam Reyes at Currents is migrating the company's CI pipeline from legacy Docker build to BuildKit. Outline the migration: what changes for the engineers, what changes for the platform team, and what specific Dockerfile patterns need updating?


Hint
The migration is mostly invisible to engineers if done well, but there are specific patterns that benefit from BuildKit-specific features.


**Answer:** The migration outline:


**For engineers, almost nothing changes.** BuildKit consumes standard Dockerfiles. An engineer who has `Dockerfile` in their repo can switch from `docker build` to `docker buildx build` (or just use `docker build` once BuildKit is the default builder, which is the case in modern Docker installs) and get the same result. The migration can be invisible to most engineers.


What changes for engineers who want to benefit from BuildKit's new features:


1. The first line of the Dockerfile can include `# syntax=docker/dockerfile:1.6` to enable the latest features.
2. RUN instructions that download dependencies can use `--mount=type=cache` to cache the dependency cache across builds.
3. Build steps that need secrets can use `--mount=type=secret` to receive secrets without leaking them into layers.
4. Multi-architecture builds use `docker buildx build --platform linux/amd64,linux/arm64 ...`.


**For the platform team, the changes are larger.** The platform team has to:


1. **Update the platform's base images and templates** to use BuildKit-specific features where they matter. The platform's scaffolder produces Dockerfiles that should use cache mounts and the multi-stage pattern from §4.7.


2. **Update CI runners** to have BuildKit available. Modern Docker installs include it; older installs may need configuration. CI pipelines that use the CLI directly may need to switch from `docker build` (which historically called the legacy builder) to `docker buildx build` (which uses BuildKit), or set `DOCKER_BUILDKIT=1` in the environment.


3. **Update the build-cache configuration.** BuildKit's cache mounts are local to the builder by default. For shared CI, the platform team should configure the BuildKit cache to use a shared backend (a registry, an S3 bucket, or a managed cache provider). This is what makes the cache shared across runners. A `--cache-to=type=registry,ref=cache-registry.currents.internal/builder/cache --cache-from=type=registry,ref=cache-registry.currents.internal/builder/cache` pattern is typical.


4. **Update the secret-handling workflow.** Engineers who previously copied secrets into containers should switch to `--mount=type=secret`. The platform's CI integration should pass secrets to BuildKit via the secret-mount mechanism, not via build args or environment variables.


5. **Update the security scanning.** BuildKit's SBOM and provenance attestation features (BuildKit 0.11+) produce attestations that supply-chain tools can consume. Chapter 18's Sigstore/cosign integration benefits from these attestations.


**Specific Dockerfile patterns that need updating:**


- **The "copy secret, use, delete" anti-pattern.** Dockerfiles that copy `.npmrc`, `.pip.conf`, SSH keys, or similar files into the image should switch to secret mounts. The old pattern:


```
COPY .npmrc /root/.npmrc
RUN npm install
RUN rm /root/.npmrc
```


Becomes:


```
RUN --mount=type=secret,id=npmrc,target=/root/.npmrc npm install
```
- **Slow `apt-get install` steps.** A Dockerfile that does `RUN apt-get update &#x26;&#x26; apt-get install -y ...` invalidates the cache for the entire layer whenever the package list changes. Adding `--mount=type=cache,target=/var/cache/apt` and similar caches the apt download separately, so package fetches are faster on subsequent builds.


- **Dockerfiles that don't use multi-stage builds.** Single-stage Dockerfiles that include the toolchain in the final image produce unnecessarily large images. Multi-stage builds with a build stage and a minimal runtime stage produce smaller, more secure images.


The migration project at Currents probably takes Sam a quarter. The bulk of the work is updating templates, CI configuration, and the build-cache infrastructure. The per-team rollout is mostly invisible: each team's next Dockerfile change pulls in the new template, and the team benefits from faster builds without conscious effort. The Currents CI bill drops about 35% over the quarter, which Sam reports to leadership as the platform team's quarterly impact.


---


**Q2.** [This exercise is set in 2022, when dockershim was actively being removed from Kubernetes 1.24.] Verdant is considering switching its Kubernetes node runtime from Docker (via the dockershim) to containerd ahead of the 1.24 upgrade. The migration has been delayed because Henrik Møller is concerned about regressions. List the specific things that could go wrong, how to test for them, and what the rollback plan should look like. (By 2026, when the rest of this book is set, this migration is years behind every supported cluster; the exercise is preserved as a historical case study because the diagnostic discipline it teaches still applies to any node-runtime change.)


Hint
The migration is mostly mechanical, but specific corners of behavior can differ.


**Answer:** Specific things that could go wrong:


**1. Image-pull behavior differences.** Docker and containerd both pull OCI images from registries, but the configuration of registry authentication, registry mirrors, and pull-through caches lives in different places. Docker uses `~/.docker/config.json`; containerd uses `/etc/containerd/config.toml`. A cluster that depended on Docker-specific registry config (private registries with custom certificate authorities, pull-through caches, mirrors) may need explicit containerd configuration.


Test: pull every image used by the cluster's workloads from a node with the new containerd configuration. Check for authentication failures, certificate validation failures, and missing mirrors.


**2. Logging differences.** Docker's logging driver (json-file by default) writes container logs to `/var/lib/docker/containers/&#x3C;id>/`. containerd uses a different path and a different format. The Kubernetes log-collection setup (Fluent Bit, Vector, Datadog Agent, whatever) may need updated configuration.


Test: deploy a workload that produces predictable log output. Verify the log-collection agent picks up the logs from the new path and forwards them correctly.


**3. Storage driver differences.** Docker may have been using a specific storage driver (overlay2, btrfs, devicemapper). containerd uses overlayfs snapshotter by default but supports others. A cluster with significant data on the host (large image caches, persistent volumes that were bind-mounted instead of CSI-managed) may have a transition concern.


Test: confirm image pulls work, confirm container start times are comparable, confirm there is no data loss from the migration.


**4. Networking edge cases.** Most CNI plugins are runtime-agnostic, but some have specific integration points with Docker. The CNI plugin configuration may need verification.


Test: deploy a multi-tier workload with cross-Pod communication, an external-facing Service, and NetworkPolicies. Verify all the network paths work.


**5. Resource limit enforcement.** Both Docker and containerd use cgroups to enforce limits, but they may pick different cgroup paths or default to different cgroup versions. A cluster transitioning to cgroups v2 along with the runtime transition may see subtle behavior changes.


Test: run a load test against workloads with resource limits and confirm that limits are enforced as expected (memory limits trigger OOM kills; CPU limits cause throttling).


**6. Tools that talk directly to the runtime.** Custom tools, monitoring agents, or admins who used `docker ps` directly on nodes will need to switch to `crictl ps` (the CRI-compatible CLI). Anything that scrapes Docker-specific APIs will need updating.


Test: audit any monitoring, observability, or admin tooling that talks to the node runtime. Update or replace.


**7. DaemonSets that mount the Docker socket.** Some monitoring agents and observability tools mount the Docker socket (`/var/run/docker.sock`) to interact with the runtime. After migration, the socket is gone. These tools need to be updated to use the containerd socket (`/run/containerd/containerd.sock`) or the CRI socket, or replaced.


Test: audit all DaemonSets and host-level integrations. Update the ones that need the runtime socket.


**The rollback plan:**


The migration is per-node. The cluster runs both runtimes during the rollout: some nodes are still on Docker, some are on containerd. New Pods are scheduled according to whichever runtime the chosen node has. This means rollback is "drain nodes back to the old runtime configuration," not a cluster-wide flip.


The migration order: take one canary node, drain it, change its runtime configuration to containerd, bring it back into the cluster, observe for a week. If no issues, expand to a second canary, then to a fraction of the cluster, then to the rest. Each expansion is a rollback point. If problems appear at any stage, drain the migrated nodes, change them back to Docker, and pause the migration.


The rollback is straightforward because the workload images are identical and the cluster control plane is unchanged. The runtime change is at the node level and is reversible.


Henrik's typical timeline for this migration is a quarter: two weeks of testing on a canary, two weeks of staged rollout to non-production clusters, four weeks of staged rollout to production, two weeks of cleanup. The cluster runs in mixed-runtime mode for most of this time, which is supported and stable.


---


**Q3.** A platform team is debating whether to allow developers to use Docker Desktop on macOS, or to standardize on a free alternative (Podman Desktop, Rancher Desktop, OrbStack, etc.). The Docker Desktop license cost for the engineering org is approximately 50,000 USD per year. What factors should the decision weigh, and what is a defensible recommendation?


Hint
The decision is not just licensing cost; it includes developer productivity and support cost.


**Answer:** The factors the decision should weigh:


**1. Direct licensing cost.** 50,000 USD per year is real. For an organization where this is meaningful (small or mid-sized), the cost matters. For an organization where this is rounding error (large enterprise), it doesn't drive the decision.


**2. Developer productivity.** Docker Desktop is polished. The alternatives (Podman Desktop, Rancher Desktop, OrbStack) have closed most of the gap by 2026, but each has its own rough edges. A switch that causes every developer to lose two hours a week of productivity (debugging tool quirks, working around missing features) costs much more than 50,000 USD in engineering time at any reasonable scale.


The current state in 2026: OrbStack has the best macOS-native performance and UX of any alternative — and is itself a paid commercial product for business use (free for personal use; per-seat pricing for organizations, typically lower than Docker Desktop's), so the "free alternative" framing is partly misleading: the realistic choice is between two paid products with different price points, plus the genuinely-free Rancher Desktop and Podman Desktop options. Rancher Desktop is the most enterprise-supported open-source option and has the broadest feature set. Podman Desktop is the most ideologically clean (daemonless, free, open-source) but has the roughest UX on macOS. Docker Desktop is still the most polished overall.


**3. Feature parity with production.** If production runs Kubernetes (likely), the local environment should ideally use Kubernetes-compatible tools. Rancher Desktop ships with k3s or kind built-in. Docker Desktop has built-in Kubernetes but it has been less reliable than the alternatives in some periods. OrbStack has a fast Kubernetes mode. All work; the differences are in friction.


**4. Migration cost.** Switching every developer's tooling has a real cost: communication, documentation, helping people through migration issues, fixing edge cases in CI scripts that assumed Docker Desktop. Estimate this honestly. For a 100-engineer organization, it is probably 100-200 engineer-hours of platform-team work plus 1-2 hours per developer in transition friction.


**5. Vendor risk.** Docker Inc.'s licensing changes in 2021 surprised users and have happened again with the registry. The organization that depends on Docker Desktop is exposed to future pricing surprises. A free alternative reduces this exposure (though the open-source alternatives have their own risks: less commercial support, possibly slower fixes for macOS-specific issues).


**6. Security and compliance.** Some organizations have requirements that favor or disfavor specific tools. A defense-contracting context may prefer Podman (Red Hat ecosystem); a startup may not care.


**A defensible recommendation:**


For most organizations in 2026, the right move is to test OrbStack with a pilot group of 5-10 engineers for a quarter. OrbStack has the best macOS UX of the alternatives, is free for personal use (with reasonable commercial pricing for organizations), and is fast. If the pilot succeeds (engineers are not blocked, friction is minor), expand to the whole organization with documented migration. If the pilot reveals serious friction, fall back to Rancher Desktop as the next-best alternative.


The decision is not "switch immediately to save 50,000 USD." The decision is "is the alternative's UX good enough that the productivity cost of switching is recovered within a year?" In 2026, for most organizations, OrbStack passes this test. Podman Desktop usually does not for macOS-heavy shops. Rancher Desktop is a reasonable middle ground.


The platform team should also recognize that the choice is not permanent. Tools evolve. The right answer in 2026 may be different from the right answer in 2028. A platform team that establishes a process for evaluating dev-tool alternatives every 18-24 months is in a healthier position than one that picks once and forgets.


### Think Deeper


**Q1.** The OCI standards created a market for runtimes, registries, and builders. Has this been good for the industry? Argue both sides.


**Discussion:** The case that standardization has been good: the market produced specialization and choice. Production Kubernetes nodes have lightweight runtimes (containerd, CRI-O) that don't carry developer-oriented features they don't need. Developer machines have polished UX (Docker Desktop, OrbStack) without locking developers into a single ecosystem. Security-sensitive workloads have specialized runtimes (Kata, gVisor) that can be plugged in without changing the rest of the stack. Each role has a tool optimized for it. The total quality of the ecosystem is higher than it was when one product had to be all things.


The standardization also reduced vendor risk. Docker Inc.'s licensing changes in 2021 and 2023 caused friction but did not cause a crisis, because alternatives existed and could be migrated to. The CNCF graduation of containerd in 2019 and CRI-O in 2019 meant that Kubernetes had options. The industry's resilience to single-vendor decisions is higher with standards in place.


The case that standardization has slowed innovation: standardization freezes assumptions. The OCI Image Specification assumes layered tarballs over HTTP, which is a 2015 design with known inefficiencies (deduplication is at the layer level, not the file or chunk level; layers are full tarballs even when only one file changed). Newer formats (eStargz, zstd:chunked, OCI Reference Type extensions) work within the standard but show that the standard's constraints have a cost.


The OCI Runtime Specification assumes the Linux container model. Workloads that don't fit (Wasm runtimes, certain GPU workloads, microVMs that want different lifecycle semantics) have to retrofit themselves into the spec or accept being non-standard. The spec's existence is good for interoperability and bad for radical alternatives.


There is also a coordination cost. Changes to the standards require consensus across vendors. This is slower than any single vendor's release cycle. Innovations that need standard support (signed attestations in 2022-2024, multi-architecture manifest lists in earlier years) take a year or two to be standardized after they are useful.


Standardization has been net positive for the industry, but the cost has been real, and specific innovations have been slowed by it. The right posture is to value the standards while staying open to extensions and adjacent ecosystems (Wasm, microVMs, edge-specific runtimes) that may not fit the standard cleanly.


The OCI standards are mature enough that the next decade's container innovation will mostly happen at higher levels (orchestration, supply chain, AI agent management of containers from Chapter 23) rather than at the substrate. The substrate is settled. The competition is elsewhere.


---


**Q2.** Rootless containers are technically possible and security-positive. Why isn't every container in production a rootless container in 2026?


**Discussion:** Several reasons, ranging from technical to organizational.


**Technical reasons:**


- **Some workloads need privileged operations.** Networking sidecars that manipulate iptables, monitoring agents that read host-level data, GPU workloads that need device access. These workloads cannot easily be rootless without significant redesign.
- **Some workloads are easier to write as rootful.** A workload that initializes a data directory expects to own the directory; running as a non-root user requires careful management of UIDs and permissions. The author may have written the workload assuming root and not bothered to make it work as non-root.
- **User-mode networking has performance costs.** The slirp4netns implementation that rootless containers use for networking is slower than the kernel's bridge networking. For most workloads this is invisible; for some (network-heavy services), it is measurable.


**Organizational reasons:**


- **Inertia.** Workloads were written rootful. Migrating them is work. The work doesn't have a customer (no one is asking for "this workload to be rootless"). So the migration doesn't happen.
- **Lack of policy.** Most organizations don't have a policy that says "all new workloads must be rootless." Without the policy, individual teams choose what is easiest, and rootless is sometimes harder.
- **Lack of tooling.** A platform team that does not provide rootless-friendly scaffolders, base images, and Kubernetes templates is implicitly making rootless harder than the alternative. The platform's defaults shape what gets shipped.


**Compatibility reasons:**


- **Some Kubernetes features assume root.** Pod Security Standards have improved this, but specific behaviors (init containers that prepare data directories, sidecar injection that requires specific permissions) still sometimes need adjustment.
- **Some images run as root by default.** Many popular base images (`debian`, `ubuntu`, older `alpine`) default to root. A workload that uses these images and doesn't explicitly switch user is rootful. The fix is in the Dockerfile (`USER nonroot`), but it has to be made.


**The trajectory.** By 2026, most new workloads at organizations with mature platform discipline are rootless. The Kubernetes Pod Security Standards' "restricted" profile is increasingly the default for new namespaces. The platform's templates produce rootless-by-default services. The trend is positive, but the installed base of older workloads catches up slowly.


A platform team that wants to move the trajectory faster has three levers: (1) make the rootless path the easiest path (scaffolders, templates, base images all default rootless); (2) require rootless for new workloads via policy (Pod Security Standards enforce); (3) migrate existing workloads opportunistically when they are touched for other reasons.


The projection: by the end of the decade, the majority of production container workloads will be rootless, with the rootful holdouts being workloads that genuinely need privilege. The transition is well underway in 2026, but it is incremental, not sudden.


---


**Q3.** Predict the container ecosystem in 2030. Which tools persist? Which decline? What new categories emerge?


**Discussion:** Predictions are speculative; here is one defensible reading.


**Persisting tools (high confidence):**


- **containerd** as the dominant high-level runtime for Kubernetes. Its position is entrenched, its maintenance is healthy, and there is no clear replacement.
- **runc** as the dominant low-level runtime. Same reasoning.
- **BuildKit** as the dominant image builder. The features are unique enough and the migration painful enough that displacing BuildKit would require a clear technical advantage.
- **OCI standards** as the substrate format. Standards are sticky once established.


**Declining tools (moderate confidence):**


- **The Docker daemon as a production runtime.** Already largely declined by 2026; will be a curiosity by the end of the decade.
- **The legacy Docker build.** Largely replaced by BuildKit; the last holdouts will migrate as legacy systems are updated.
- **CRI-O,** unless Red Hat's OpenShift ecosystem grows. It is fine, but containerd has more momentum.


**Likely growing categories:**


- **Specialized runtimes for confidential computing.** Kata Containers, Confidential Containers, and similar will grow as compliance requirements (Chapter 19) drive adoption. The use cases (multi-tenant SaaS with sensitive customer data) are growing.
- **AI-aware runtimes.** GPU scheduling extensions (Chapter 20), accelerator-aware runtime features. NVIDIA's container toolkit will likely deepen its integration with mainstream runtimes.
- **Edge-specific runtimes.** WebAssembly runtimes (Chapter 27) for edge workloads, lightweight container runtimes for IoT.
- **Agentic container management.** Tools that AI agents drive to deploy, debug, and reconfigure containers (Chapter 23) will mature. The CLI of 2030 may be a conversational interface for many workflows.


**Possible disruptors (lower confidence):**


- **WebAssembly displacing containers for specific workloads.** Stateless functions, edge handlers, plugin sandboxes. Containers will still win for stateful and complex workloads; Wasm will win for simple stateless ones. The boundary will shift.
- **A successor image format.** OCI 2.0 or a parallel format with better deduplication, better streaming, native attestation support. The pressure for one exists; the consensus to ship one may take years.
- **Hardware-level isolation as a substrate change.** Confidential computing primitives (Intel TDX, AMD SEV-SNP, NVIDIA Confidential Compute) may become so standard that containers later in the decade run inside a confidential VM by default rather than as plain Linux processes. The container abstraction would persist; the substrate would be different.


The deeper bet: the container abstraction itself is stable, but the ecosystem around it will continue to specialize and stratify. The platform engineer of 2030 will work with a wider, more specialized toolset than the platform engineer of 2026. The skill of choosing among tools, which this chapter has tried to develop, will matter more, not less.


## Chapter Summary


This chapter mapped the container ecosystem in 2026. The OCI standards (Image, Runtime, Distribution) define the substrate; the substrate is implemented by multiple tools at each layer. Docker is one tool among several, dominant in developer experience but no longer the production-runtime default. containerd and CRI-O are the high-level runtimes that Kubernetes uses; runc is the low-level runtime that does the kernel work. Podman provides a daemonless rootless alternative. BuildKit is the modern image builder, with cache mounts and secret mounts that solve concrete problems the legacy Docker build could not.


Rootless containers, enabled by the user namespace from Chapter 3, should be the default for most workloads. The Pod Security Standards in Kubernetes make this enforceable as policy. The trajectory is positive but the installed base catches up slowly.


The practical decision matrix recognizes that there is no single right tool. Developer machines, CI builders, production node runtimes, image registries, and local Kubernetes environments each have appropriate tools that are not always the same.


Chapter 5 takes the next step: Kubernetes as the operating system that schedules and orchestrates containers at scale. We will look at the reconciliation loop as the central pattern, at Pods, Services, Deployments, and ReplicaSets as the primary abstractions, at resource requests and limits as the cost-control primitive, and at probes (liveness, readiness, startup) with the honest assessment of their failure modes. Workflow #2 is a production-grade Kubernetes deployment. By the end of Chapter 5, the reader can write a Kubernetes manifest that would survive a code review at a serious platform team.

© Socratopia — socratopia.app← PreviousContainers from First PrinciplesNext →Kubernetes as Operating System•*The decision matrix says no single tool wins everywhere. Want to walk your own dev box, CI builders, and prod nodes against this table and see where the answers diverge?

Download FreeSocratopia · No reading required · No language barrier