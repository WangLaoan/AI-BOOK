# Chapter 8: Cilium and eBPF as the Modern Networking Platform


In 2014 a kernel feature called eBPF was extended from its narrow tracing role into something more general. By 2026, eBPF has become the substrate for production networking, observability, and security on Linux at hyperscale. Almost every cloud provider, every major Kubernetes distribution, and every serious networking vendor in cloud-native space has built on eBPF. The shift has been quiet at the user-facing level (Kubernetes manifests look the same) and profound at the substrate level. The Linux networking stack is now programmable in a way it was not before.


This chapter is about that shift and what it means for platform engineers. We will look at eBPF: what it is, where it runs, what it can attach to, and the safety guarantees that make in-kernel programmability safe. We will look at XDP (eXpress Data Path) as the fastpath for packet processing. We will look at Cilium as the dominant Kubernetes networking layer built on eBPF, comparing it to the iptables-based alternatives that preceded it. We will survey adjacent eBPF tooling: Tetragon for runtime security, Katran for L4 load balancing, Pixie for observability. The chapter binds Workflow #5: Cilium + eBPF replacing iptables, with NetworkPolicy expressed at L7.


The chapter is dense at the kernel level but practical at the platform level. The depth matters because Cilium's behavior under operational stress (incident response, debugging, performance tuning) requires understanding what is happening below the Kubernetes abstraction. The platform engineer who treats Cilium as a black box will be stuck when the box leaks.


## 8.1 What eBPF Is


eBPF (extended Berkeley Packet Filter) is a kernel technology that allows user-space programs to run safely inside the Linux kernel, at specified attachment points, with verified safety properties. The name is historical: the original BPF was a packet-filtering mechanism for tools like tcpdump. eBPF generalizes the concept far beyond packet filtering, but the name stuck.


### Definition: eBPF


**eBPF** is a kernel feature that allows user-space programs, written in a restricted instruction set and verified at load time, to be attached to specific kernel events (system calls, network events, function entry/exit, perf events, and more). When the event fires, the eBPF program runs in the kernel, can read kernel data structures, and can return values that the kernel uses to make decisions.


In plain language, eBPF is "the Linux kernel's plugin system: user space can ask the kernel to run small, safe programs at specific kernel points."


### What Makes eBPF Different From Kernel Modules


Before eBPF, the way to extend the Linux kernel was to write a kernel module: a piece of C code compiled against the kernel's headers, loaded with `insmod`, and able to run arbitrary kernel code. Kernel modules are powerful and dangerous. A buggy kernel module can panic the kernel, corrupt data, or open security holes. Loading a kernel module requires root and is a meaningful operational and security event.


eBPF is the safe alternative. An eBPF program is:


- **Verified at load time.** The kernel's eBPF verifier examines the program's bytecode and refuses to load programs that could panic the kernel, loop forever, or access unauthorized memory. The verifier is conservative: it rejects programs that it cannot prove safe, even if those programs would in fact be safe. The verification is a hard constraint on what eBPF can do, and it is the basis for trusting eBPF programs in production.
- **Restricted in what it can do.** eBPF programs cannot allocate memory dynamically, cannot call arbitrary kernel functions, cannot block. They have a restricted instruction set (eBPF bytecode) that is JIT-compiled to the host's native machine code.
- **Loaded by privileged operations but more granular.** Loading an eBPF program requires `CAP_BPF` (in modern kernels) or `CAP_SYS_ADMIN` (older kernels), but the program's effect is bounded by what eBPF can do, not by the full root powers of a kernel module.


The combination is safety with performance. eBPF programs run at near-native speed (JIT-compiled, no context switches to user space) with the safety guarantees of verified bytecode. This makes them suitable for high-performance code paths that previously required kernel modules.


### What eBPF Can Attach To


eBPF programs are attached to kernel events. The available attachment points include:


- **kprobes and kretprobes.** Run on function entry and return for any kernel function. Used for tracing, observability, performance analysis.
- **tracepoints.** Run on kernel tracepoints (instrumentation points that kernel developers have added). More stable than kprobes because tracepoints have explicit ABIs.
- **XDP (eXpress Data Path).** Run on incoming network packets before the kernel's networking stack processes them. Used for high-performance packet processing (filtering, load balancing, redirecting).
- **TC (Traffic Control).** Run on packets at the qdisc layer, after XDP but before the higher network stack. Used for more complex packet processing.
- **Socket filters.** Run on packets associated with sockets. Used for socket-level policies.
- **cgroup hooks.** Run on operations within a cgroup, such as connect, bind, sendmsg. Used for per-cgroup network policies.
- **perf events.** Run on hardware or software performance events. Used for sampling-based profiling.
- **LSM hooks.** Run on Linux Security Module hooks. Used for security policy.
- **User-space probes (uprobes).** Run on functions in user-space programs. Used for application-level tracing.


The breadth is striking. eBPF programs can observe and react to almost anything happening in the kernel and, increasingly, in user space.


### eBPF Maps


An eBPF program by itself is ephemeral: each invocation runs, returns a value, and exits. To maintain state, eBPF programs use *maps*. A map is a kernel-managed data structure (hash table, array, ring buffer, etc.) that eBPF programs can read and write.


Maps serve two purposes:


1. **State within the eBPF program.** A counter for packets seen, a hash table mapping connection tuples to forwarding decisions, a queue of events for user space to consume.
2. **Communication with user space.** User-space programs read maps to observe what the eBPF program is doing. They write maps to configure the eBPF program. This is how a user-space controller (like Cilium's daemon) configures the in-kernel behavior.


The map abstraction is what makes eBPF a complete programming model rather than just an event handler. Maps let eBPF programs maintain real state and integrate with the rest of the system.


## 8.2 XDP and Fast Packet Processing


The eXpress Data Path (XDP) is the eBPF attachment point that matters most for high-performance networking. XDP programs run on incoming network packets at the earliest point in the kernel's networking stack: before the packet has been allocated a `sk_buff` (the kernel's packet metadata structure), before any of the standard networking stack has processed it.


### Why XDP Matters


The standard Linux networking stack is sophisticated but expensive per-packet. A packet entering the kernel goes through allocation, IP processing, conntrack lookup, netfilter rules, routing, and more. For some use cases, most of this work is unnecessary. A packet that will be dropped (DDoS attack, unauthorized client) does not need to go through the full stack. A packet that will be forwarded to a specific destination (a load balancer decision) does not need full routing analysis. A packet that will be redirected to a different network namespace can skip the standard processing.


XDP lets these decisions be made early, before the expensive work. An XDP program can:


- **Drop the packet (XDP_DROP).** The packet is discarded immediately. No allocation, no further processing. This is how eBPF-based DDoS protection achieves line-rate filtering.
- **Pass the packet (XDP_PASS).** Continue with normal kernel processing.
- **Redirect the packet (XDP_REDIRECT).** Send the packet to a different interface, a different CPU, or an AF_XDP socket for user-space processing. This is how high-performance load balancers and traffic processors work.
- **Modify and retransmit (XDP_TX).** Modify the packet and send it back out the same interface. Used for some load-balancing patterns.


The performance impact is large. A user-space packet processor (DPDK, for example) is fast but requires dedicated CPUs and complex setup. An XDP program runs in the kernel, can use the standard networking interfaces, and achieves comparable performance for many use cases.


### XDP in Production


Real-world XDP uses in 2026:


- **Cilium** uses XDP for its DDoS protection layer and for some load-balancing paths.
- **Katran**, Meta's L4 load balancer open-sourced in 2018, uses XDP to process tens of millions of packets per second per machine.
- **Cloud provider DDoS protection** (AWS Shield, GCP Cloud Armor) increasingly uses XDP-based filtering at the network edge.
- **High-performance security tools** (Tetragon for runtime security) use XDP for packet-level observability.


For a platform engineer, XDP is mostly invisible. The tools that use XDP (Cilium, Tetragon) abstract it. But understanding that the kernel can process packets at line rate via eBPF/XDP is what makes the rest of the cloud-native networking story make sense.


## 8.3 Cilium: The eBPF-Native CNI


Cilium is a Container Network Interface (CNI) plugin for Kubernetes that uses eBPF to implement networking, network policies, observability, and (optionally) service mesh. By 2026, Cilium has emerged as the dominant choice for new Kubernetes clusters at scale, surpassing the older iptables-based alternatives (Calico in iptables mode, Flannel, kube-proxy) in adoption.


### Definition: CNI


A **Container Network Interface (CNI)** is the contract between Kubernetes (or another orchestrator) and the networking implementation. When a Pod is created, the CNI plugin is invoked to set up the Pod's networking: assigning an IP, configuring routes, applying network policies. The CNI is a plugin point; many implementations satisfy the same interface.


In plain language, the CNI is "the part of the cluster that decides how Pods reach the network."


### What Cilium Does


Cilium provides:


**1. Pod networking.** Cilium assigns IPs to Pods (using one of several IP allocation modes: cluster-scope, per-node, native cloud routing). Cilium configures the Pod's network namespace and the host's routing so that Pod traffic flows correctly.


**2. Network policies.** Cilium implements Kubernetes NetworkPolicy (L3/L4 rules) and its own CiliumNetworkPolicy (which extends to L7: HTTP methods, paths, headers; Kafka topics; DNS-based policies). The policies are enforced via eBPF programs at the kernel level.


**3. Service load balancing.** Cilium can replace kube-proxy entirely. Service traffic is load-balanced via eBPF programs that maintain backend tables and perform connection-tracking in the kernel. This is faster and more scalable than iptables-based kube-proxy.


**4. Encryption.** Cilium can encrypt Pod-to-Pod traffic, either via IPSec (kernel native) or via WireGuard. The encryption is transparent to applications.


**5. Observability (Hubble).** Cilium's observability component, Hubble, uses eBPF to capture every network flow in the cluster. Hubble produces metrics, traces, and a real-time view of which Pods are talking to which.


**6. Service mesh.** Cilium Service Mesh (covered in Chapter 7) extends the eBPF data plane with service-mesh capabilities.


The integration is the value. A cluster running Cilium gets all of the above from a single CNI installation, without separate components for service-routing, observability, encryption, or (optionally) service mesh.


### Cilium Versus iptables-Based CNIs


The traditional Kubernetes networking stack used kube-proxy with iptables rules to implement Services. Network policies were implemented by an additional CNI (Calico, Weave) that also used iptables. The result, at scale, was a Linux host with thousands of iptables rules, each evaluated on every packet.


The problems with iptables-based networking:


**1. Linear evaluation.** iptables rules are evaluated linearly. The 1000th rule on a chain costs ten times what the 100th rule costs. At scale, the per-packet overhead becomes significant.


**2. Rule update cost.** Adding or removing a rule requires rewriting the chain. With thousands of rules, every update has measurable cost. Kubernetes Services with frequent endpoint changes (a Pod is replaced, the underlying Service's endpoints update) cause iptables churn.


**3. Operational opacity.** Debugging an iptables-based cluster requires reading iptables output, which at scale is a thousand-line dump. Tools exist to make sense of this, but the cognitive load is real.


**4. Connection tracking limits.** iptables uses conntrack for stateful connection tracking. At very high connection rates, conntrack table size and lookup performance become bottlenecks.


Cilium's eBPF-based implementation addresses these:


**1. Hash-table lookups.** Instead of linear rule evaluation, Cilium uses hash tables (eBPF maps) for routing and policy decisions. The per-packet cost is constant regardless of the number of policies.


**2. Atomic updates.** Map updates are atomic. Adding a Service endpoint is a single map write, with no rule rewriting.


**3. Better observability.** Hubble provides a real-time, queryable view of network flows. The opacity of iptables is replaced by visibility.


**4. Higher connection scale.** eBPF conntrack maps can be sized for the workload's actual scale, with less of the global-namespace contention iptables conntrack has.


The performance and operational benefits at scale are significant. By 2026, organizations running Kubernetes at any meaningful scale (more than 50 nodes, more than 1000 Pods) have largely migrated to Cilium or an equivalent eBPF-based CNI.


## 8.4 Network Policies, L4 and L7


Kubernetes NetworkPolicy is an L3/L4 firewall: rules specify which Pods can communicate with which, on which ports, with which protocols. The standard NetworkPolicy is implemented by every conforming CNI. It is enough for many cases but limited.


CiliumNetworkPolicy extends to L7. The platform team can write rules like:


```
apiVersion: cilium.io/v2
kind: CiliumNetworkPolicy
metadata:
  name: "payments-api-policy"
  namespace: payments
spec:
  endpointSelector:
    matchLabels:
      app: payments-api
  ingress:
    - fromEndpoints:
        - matchLabels:
            app: orders-api
            namespace: orders
      toPorts:
        - ports:
            - port: "8080"
              protocol: TCP
          rules:
            http:
              - method: "POST"
                path: "/v1/payments"
              - method: "GET"
                path: "/v1/payments/[^/]+"
    - fromEndpoints:
        - matchLabels:
            app: api-gateway
            namespace: ingress
      toPorts:
        - ports:
            - port: "8080"
              protocol: TCP
          rules:
            http:
              - method: "POST"
                path: "/v1/payments"
```


This policy enforces that:


- Only the `orders-api` (in the `orders` namespace) and the `api-gateway` (in the `ingress` namespace) can call the `payments-api`.
- The `orders-api` can POST to `/v1/payments` and GET to `/v1/payments/{id}`. No other paths or methods are allowed.
- The `api-gateway` can POST to `/v1/payments`. No other operations.


Everything else is denied (Cilium policies are default-deny within the matched scope).


The enforcement is at the kernel level. An eBPF program at the network interface examines incoming HTTP requests, matches them against the policy, and drops requests that violate. The L7 inspection is fast (eBPF programs are JIT-compiled and run inline) and accurate (the HTTP parsing is implemented in the eBPF program; it does not rely on application cooperation).


The implications for platform teams:


**Zero Trust within the cluster.** Default-deny network policies plus L7 rules give a meaningful Zero Trust posture inside the cluster. Even if a Pod is compromised, it cannot reach services it is not explicitly authorized to reach. Chapter 17 returns to this in the Zero Trust context.


**Application-aware policies.** The cluster's policy layer can express application-level rules (HTTP, gRPC, Kafka, DNS). This was previously the domain of service meshes; Cilium's L7 policies bring it to the CNI layer.


**Compliance simplification.** Auditors examining how data access is restricted can read the CiliumNetworkPolicy resources rather than guess at iptables rules or trust application-level enforcement. The policy is the documentation.


The cost is non-trivial. L7 policies require deep packet inspection (well, deep TCP-stream inspection); they have higher per-packet overhead than L3/L4 policies. For workloads with extremely high request rates, the overhead may matter. For typical workloads, the overhead is negligible compared to the application's own processing time.


## 8.5 Hubble: Observability for the Cluster's Network


Hubble is Cilium's observability component. It uses eBPF to capture every network flow in the cluster (every connection establishment, every packet, every policy decision) and produces:


- **Metrics**: per-flow rates, error rates, latency distributions, exposed as Prometheus metrics.
- **Flow logs**: a queryable stream of flow events, with source, destination, port, protocol, verdict (allowed, dropped), and (for L7) HTTP/gRPC/Kafka details.
- **A graphical UI**: a real-time service map showing which Pods are talking to which, with traffic rates and policy verdicts.


What this enables:


**Real-time service map.** A platform engineer can see, at any moment, the cluster's actual communication graph. Which services are calling which. At what rates. With what error patterns. This is what mesh observability provides; Cilium provides it at the CNI level without requiring a mesh.


**Policy verdict visibility.** When a NetworkPolicy or CiliumNetworkPolicy drops a flow, the drop is logged in Hubble. The platform engineer can see exactly which flow was dropped, by which policy, and why. Debugging "why can't service A reach service B" goes from "read the policies and guess" to "look at Hubble and see."


**L7 visibility without sidecars.** HTTP request paths, methods, status codes are visible in Hubble for any traffic the cluster's network can decode. This works out of the box for unencrypted HTTP. For HTTPS, Hubble does not do TLS decryption itself; getting per-request L7 visibility on TLS traffic requires either terminating TLS at a Cilium-integrated Envoy proxy or running a service mesh that terminates and re-emits in plaintext for inspection. The unencrypted-HTTP case is where Hubble most clearly substitutes for mesh-level visibility.


For platform teams, Hubble is one of the most directly useful features Cilium provides. The visibility it gives into the cluster's actual behavior is hard to obtain by other means and is essential for incident response, capacity planning, and debugging.


## 8.6 Tetragon: Runtime Security via eBPF


Tetragon is a sibling project to Cilium, built by the same community. Where Cilium focuses on networking, Tetragon focuses on runtime security: observing and enforcing security policy at the kernel level using eBPF.


### What Tetragon Does


Tetragon attaches eBPF programs to security-relevant kernel events: system call entry/exit, process creation, network connections, file operations, capability use. The eBPF programs evaluate the events against policies. The result is one of:


- **Log the event.** The event is recorded for audit and investigation.
- **Alert.** A notification is sent to security tooling.
- **Enforce.** The action is blocked. For example, a process attempting to call `setuid(0)` can be killed; an attempt to open `/etc/shadow` from a container can be blocked.


Tetragon's enforcement is at the kernel level, before the action takes effect. This is meaningfully different from agent-based runtime security (where an agent observes events after they have occurred and reacts). Kernel-level enforcement can prevent the malicious action from completing.


### When Tetragon Adds Value


Tetragon is appropriate for:


- **High-security environments.** Multi-tenant clusters, regulated environments, environments where post-compromise behavior matters.
- **Compliance-driven runtime monitoring.** SOC2, HIPAA, FedRAMP requirements for runtime activity monitoring.
- **Container escape detection.** Tetragon can detect and block patterns associated with container escapes (privilege escalation attempts, suspicious capability use, kernel module loading).
- **Application-aware policies.** Tetragon can enforce policies based on the calling process's identity (its container, its workload, its parent process tree).


For most clusters, Tetragon is overkill. The standard Linux security stack (seccomp, capabilities, AppArmor/SELinux profiles) provides baseline protection. Tetragon adds the next layer for environments where the standard stack is not enough.


Chapter 18 returns to Tetragon in the supply-chain security context.


## 8.7 Katran and L4 Load Balancing


Katran is Meta's L4 (TCP/UDP) load balancer, open-sourced in 2018. It is a stateless load balancer that runs as an eBPF/XDP program on the load-balancer hosts. Each host runs Katran; client traffic arrives at the host's IP and Katran decides which backend server to route the connection to.


The technical interest:


**Performance.** Katran processes tens of millions of packets per second per host, with single-digit microsecond per-packet latency. The XDP integration is essential to this; no userspace load balancer matches it.


**Statelessness with consistency.** Katran maintains no per-connection state. Instead, it uses consistent hashing to map (client IP, port, server pool) to a specific backend. Different Katran hosts arrive at the same backend choice for the same client, allowing horizontal scaling without state sharing. The consistency is robust to backend pool changes (a backend is added; existing connections to other backends are preserved).


**Use cases.** Hyperscale load balancing where conventional load balancers cannot keep up. Examples: Meta's incoming traffic, Cloudflare's edge, some CDN providers.


For most platform engineers, Katran is not directly relevant. You will not run Katran yourself. But the existence of Katran is informative: it shows what eBPF/XDP enables at the high end. The same techniques produce the load-balancing in cloud providers' offerings, the DDoS protection at the network edge, and the high-performance ingress controllers that cluster operators use.


## 8.8 Pixie: Application Observability via eBPF


Pixie (acquired by New Relic in 2020) is an eBPF-based application observability tool. It uses eBPF to instrument application processes without code changes: capturing function calls, HTTP requests, database queries, gRPC calls, all by attaching to relevant kernel and user-space hooks.


The value proposition: applications get observability without modification. For polyglot environments where instrumenting each language separately is expensive, Pixie offers a uniform layer.


The trade-off: depth. Pixie's auto-instrumentation captures what kernel-visible events can show. Custom business metrics, application-internal state, and high-cardinality dimensions require explicit instrumentation. Pixie complements OpenTelemetry rather than replaces it.


In 2026, Pixie is one of several eBPF-based observability tools. Others include Falco (security-focused), Coroot (observability), and various vendor offerings building on the same primitives.


## 8.9 Workflow #5: Cilium + eBPF Replacing iptables


This chapter binds Workflow #5: deploying Cilium as the CNI and configuring L7 NetworkPolicy. The scenario is Henrik Møller's migration at Verdant from an iptables-based CNI (Calico in iptables mode) to Cilium.


### Phase 1: Cluster Preparation


Before migrating, Henrik audits the existing networking setup:


- Current CNI: Calico in iptables mode.
- Current network policies: about 30 NetworkPolicy resources, mostly L3/L4.
- Service load balancing: kube-proxy in iptables mode.
- Cluster scale: 100 nodes, 800 Pods, 60 services.


The migration target:


- New CNI: Cilium in eBPF mode.
- kube-proxy replacement: Cilium handles Service load balancing directly.
- Existing NetworkPolicy: continues to work; Cilium implements the standard NetworkPolicy spec.
- Additional L7 CiliumNetworkPolicy for high-sensitivity workloads (payments, user data).


### Phase 2: Test in Non-Production


Henrik deploys Cilium in a non-production cluster identical to production. The deployment:


```
# Cilium Helm values (abbreviated)
kubeProxyReplacement: "strict"     # Cilium replaces kube-proxy entirely
ipam:
  mode: "kubernetes"                # use Kubernetes' Pod-CIDR
hubble:
  enabled: true
  relay:
    enabled: true
  ui:
    enabled: true
encryption:
  enabled: false                    # not enabling encryption initially
  type: "wireguard"
loadBalancer:
  algorithm: "maglev"              # consistent-hash load balancing
prometheus:
  enabled: true
```


The non-production validation runs for two weeks:


- Synthetic workloads exercise Pod-to-Pod, Pod-to-Service, ingress, and egress paths.
- Existing NetworkPolicy resources are loaded; Henrik verifies they are enforced correctly.
- Hubble is configured and queried for visibility.
- Performance is measured: per-packet latency, connection establishment time, request rate sustainable.
- Failure modes are exercised: Cilium agent restart, node failure, control-plane disconnection.


The validation reveals two issues:


1. A specific NetworkPolicy with a complex `to` selector was interpreted differently in Cilium versus Calico. Henrik adjusts the policy syntax to be unambiguous.
2. The `iptables-legacy`-based metric exporter that Henrik's team had built for capacity planning no longer works. Henrik migrates the metric collection to Hubble metrics.


Otherwise the validation is clean. Performance is better than Calico (lower per-packet latency, lower CPU overhead from the cluster networking layer). The visibility from Hubble is a meaningful upgrade.


### Phase 3: Production Migration


The production migration uses a per-node approach:


1. Deploy Cilium alongside Calico in `chaining` mode initially. Cilium provides observability via Hubble but does not yet replace Calico for policy or routing.
2. Validate Hubble's view of production traffic matches expectations.
3. Switch the cluster to Cilium-only mode in a maintenance window. The change is a Helm upgrade plus a kube-proxy removal. Pods are not affected; their existing connections continue (kernel connection tables are preserved across the CNI change with appropriate sequencing).
4. Monitor for 24 hours, with rollback available (re-deploy Calico, re-enable kube-proxy).


The migration completes successfully. The cluster runs on Cilium with kube-proxy removed.


### Phase 4: Adding L7 Policies


After the basic migration stabilizes (one month of production operation), Henrik adds L7 CiliumNetworkPolicy for the highest-sensitivity workloads:


```
apiVersion: cilium.io/v2
kind: CiliumNetworkPolicy
metadata:
  name: "user-data-api-l7"
  namespace: user-data
spec:
  endpointSelector:
    matchLabels:
      app: user-data-api
  ingress:
    - fromEndpoints:
        - matchLabels:
            io.cilium.k8s.policy.serviceaccount: orders-api
            io.kubernetes.pod.namespace: orders
      toPorts:
        - ports:
            - port: "8080"
              protocol: TCP
          rules:
            http:
              - method: "GET"
                path: "/v1/users/[^/]+/profile"
              - method: "GET"
                path: "/v1/users/[^/]+/orders"
    - fromEndpoints:
        - matchLabels:
            io.cilium.k8s.policy.serviceaccount: admin-api
            io.kubernetes.pod.namespace: admin
      toPorts:
        - ports:
            - port: "8080"
              protocol: TCP
          rules:
            http:
              - method: ["GET", "PUT", "DELETE"]
                path: "/v1/users/.*"
```


This policy:


- Allows `orders-api` (identified by service account) to GET specific paths under `/v1/users/{id}/...`. Specifically, it can read profile and orders for any user; it cannot list all users or modify them.
- Allows `admin-api` to GET, PUT, DELETE any user. The admin API has broader access for its administrative function.
- Denies everything else (Cilium L7 policies are default-deny within the matched scope).


The policy is enforced at the kernel level. An attempted POST to `/v1/users/123` from `orders-api` is dropped at the Cilium data path; the request never reaches the `user-data-api` application. Hubble logs the drop with the violation reason.


### Outcomes


Henrik's migration outcomes:


**Cluster networking performance.** Per-packet latency on Service paths dropped by approximately 50% (from ~5 μs to ~2.5 μs at the median). CPU consumed by kube-proxy / Calico iptables churn dropped to near-zero (kube-proxy is gone; Cilium's eBPF programs are far cheaper).


**Observability.** Hubble replaced several ad-hoc monitoring scripts the platform team had built. Real-time flow visibility, with policy verdict logging, made cross-service debugging dramatically faster.


**Security posture.** L7 policies on the highest-sensitivity workloads gave Verdant a meaningfully stronger Zero Trust posture. A compromised Pod can no longer reach the user data API arbitrarily; the kernel enforces the path-level restriction.


**Operational burden.** Cilium is a more sophisticated CNI than Calico; the team invested ~1 quarter learning its operational characteristics, debugging tooling, and failure modes. After the learning curve, day-to-day operation is comparable to (or slightly easier than) Calico because of Hubble's visibility.


The migration is the kind of platform-team investment that pays back over years. The improved performance, observability, and security accumulate; the one-time cost (learning, validation, migration) is amortized across the cluster's continued operation. For Verdant at its scale (100 nodes, 800 Pods), the migration was clearly justified.


For smaller clusters, the calculation may differ. A 20-node cluster with no high-sensitivity workloads probably doesn't justify the migration cost. The platform team's job is to evaluate based on their cluster's scale and requirements, not on the existence of a better technology.


## 8.10 Exercises


### Concept Check


**Q1.** Explain in your own words what eBPF is and why it is safer than kernel modules.


Hint
The verifier is the key.


**Answer:** eBPF (extended Berkeley Packet Filter) is a Linux kernel feature that allows user-space programs, written in a restricted bytecode and verified at load time, to run inside the kernel at specific attachment points. When a kernel event the program is attached to occurs, the eBPF program runs, can read kernel state via specific helpers, and returns a value the kernel uses for its decision.


eBPF is safer than kernel modules for several reasons:


**1. The verifier guarantees safety.** Before an eBPF program is loaded, the kernel's eBPF verifier examines its bytecode and refuses to load programs that could panic the kernel, loop forever, or access arbitrary memory. The verification is conservative: programs that the verifier cannot prove safe are rejected, even if they would be safe in practice. This is a hard constraint on what eBPF programs can do, but it means that a loaded eBPF program cannot corrupt kernel state or crash the system.


A kernel module, by contrast, is arbitrary C code with full kernel privileges. A buggy module can panic the kernel, corrupt memory, or open security holes. The kernel trusts that the module author wrote correct code; there is no verification.


**2. Restricted operations.** eBPF programs cannot call arbitrary kernel functions. They use a fixed set of helper functions provided by the kernel. They cannot allocate memory dynamically; they use eBPF maps for state. They cannot block; programs that would block are rejected by the verifier. The restrictions prevent the most common kinds of kernel-mode bugs (use-after-free, double-free, locking errors, deadlocks).


**3. Bounded resource use.** eBPF programs run for bounded time (the verifier ensures termination); they use bounded memory (maps have configured sizes). Resource exhaustion attacks via eBPF are limited.


**4. Granular privilege.** Loading an eBPF program requires CAP_BPF (in modern kernels), a more granular capability than the CAP_SYS_ADMIN required for kernel modules in older models. Different eBPF program types can have different privilege requirements. The privilege boundary is more refined.


The combination produces safety with performance. eBPF programs are JIT-compiled to native machine code and run at near-native speed. The verifier's cost is paid once, at load time. The runtime safety properties are guaranteed by the verifier's static analysis, not by runtime checks that would slow execution.


The result is that eBPF programs can be loaded into the kernel by trusted-but-not-fully-privileged actors (a platform team's networking software, a security agent, an observability tool) with much higher confidence than kernel modules. The flexibility of in-kernel code with much of the safety of user space.


---


**Q2.** What is XDP and what use cases does it enable that the standard Linux networking stack cannot?


Hint
Where in the packet path does XDP run, and what does that position enable?


**Answer:** XDP (eXpress Data Path) is the eBPF attachment point on incoming network packets at the earliest stage of the kernel's networking pipeline. XDP programs run before the kernel has allocated a `sk_buff` (the kernel's packet metadata structure) and before any of the standard networking stack (IP processing, conntrack, netfilter, routing) has processed the packet.


XDP programs return a verdict that determines what happens to the packet:


- `XDP_DROP`: discard the packet immediately.
- `XDP_PASS`: continue to the normal kernel networking stack.
- `XDP_REDIRECT`: send to another interface, another CPU, or to an AF_XDP socket for user-space processing.
- `XDP_TX`: modify the packet and retransmit it back out the same interface.


The position in the packet path is what makes XDP powerful. Packets that will be dropped (DDoS attacks, unauthorized clients) can be discarded before the kernel has done any work on them. Packets that will be forwarded (load-balancer decisions) can be processed without going through the full routing stack. The performance is dramatically better than equivalent work done later in the pipeline.


Use cases XDP enables that the standard stack cannot match:


**1. Line-rate DDoS filtering.** A host can drop tens of millions of packets per second using XDP, with the dropped packets never reaching the rest of the kernel. This is the basis for modern DDoS protection at the network edge. The standard iptables-based filtering, with its per-packet rule evaluation, cannot match this rate.


**2. High-performance L4 load balancing.** Katran (Meta's L4 LB) processes tens of millions of packets per second per host using XDP. The load-balancing decision is made in the eBPF program; the packet is redirected to the backend network or rewritten as needed. No userspace networking is on the data path.


**3. Programmable packet capture for security or analysis.** XDP programs can selectively copy packets (or packet headers) to user space for analysis, while passing the original packet through unchanged. This is significantly more efficient than promiscuous-mode capture for the same purpose.


**4. Stateless protocol translation.** XDP programs can rewrite packets at line rate, enabling stateless NAT, header modifications, encapsulation/decapsulation.


**5. Custom routing decisions.** A kernel module-like behavior, but safely: an XDP program can examine packet headers and decide where the packet should go, taking the decision out of the standard routing tables. Used for cluster overlay networks, multi-tenant routing, edge gateway functions.


What XDP cannot do well:


- **Outbound traffic.** XDP is only on the ingress path. Outbound packets go through the standard stack. (TC programs at the egress qdisc can do some of the same work, but with slightly different semantics.)
- **Per-connection state.** XDP is stateless per packet. Maintaining per-connection state requires eBPF maps, which are fast but more limited than full conntrack.
- **Higher-layer protocols.** XDP sees raw packets. HTTP, gRPC, and other higher-layer protocols require reconstruction from TCP streams, which is at the edge of what XDP programs can do.


The combination of capabilities and limitations makes XDP appropriate for fast-path traffic decisions: drop early, route early, transform early. Code that does these things at XDP-level has performance the standard stack cannot match. Code that needs higher-level processing uses XDP for the early decisions and passes packets to the standard stack for the deeper work.


---


**Q3.** Why has Cilium displaced iptables-based CNIs for large-scale Kubernetes deployments?


Hint
The cost of iptables at scale and the benefits of the eBPF alternative.


**Answer:** Cilium has displaced iptables-based CNIs because the iptables model has fundamental scaling problems that eBPF avoids.


**1. Linear rule evaluation versus hash-table lookups.** iptables evaluates rules linearly within a chain. With thousands of Services and NetworkPolicies, the rule count reaches into the thousands per host. Each packet pays the cost of evaluating, on average, half the rules in the relevant chain. The per-packet CPU cost grows linearly with rule count.


Cilium replaces this with hash-table lookups in eBPF maps. The per-packet cost is constant regardless of the number of policies or Services. At small scale the difference is invisible; at large scale (hundreds of nodes, thousands of Services), the iptables approach measurably costs CPU that Cilium does not.


**2. Atomic updates versus rule rewriting.** Adding or removing an iptables rule requires rewriting the affected chain. For Kubernetes Services, where endpoints change frequently (Pod restarts, scaling events, rolling updates), the iptables churn becomes a real burden. At scale, kube-proxy's iptables work can consume significant CPU just maintaining the rule set.


Cilium's eBPF maps support atomic updates. Adding a Service endpoint is a single map write. Removing one is the same. The cluster's response to endpoint churn is much faster, and the resource cost of churn is much lower.


**3. Connection tracking scale.** iptables uses the kernel's conntrack module for stateful connection tracking. Conntrack has historically had scaling problems: a global lock under high churn, table-size limits that can be hit on busy hosts, hash-table collisions that degrade lookup performance. At hyperscale, conntrack is a known pain point.


Cilium can replace conntrack entirely (its own connection-tracking in eBPF maps, tuned for the cluster's actual scale). The result is higher sustainable connection rates and more predictable performance under churn.


**4. Observability.** iptables provides almost no observability. You can count rule hits with the `iptables -L -n -v -x` output, but that is per-rule and per-chain; following a specific connection's path through the rules is difficult. Debugging "why was this packet dropped" requires reading the rules and inferring.


Cilium provides Hubble: real-time flow visibility, with per-flow policy verdicts, accessible via UI and queryable via API. The difference is night and day for incident response and debugging.


**5. Functional capabilities.** Beyond performance, Cilium provides capabilities that iptables CNIs don't:


- L7 network policies (HTTP, gRPC, Kafka, DNS).
- Service mesh integration without sidecars.
- Workload-identity-based policies (via SPIFFE-style identities).
- Multi-cluster networking (ClusterMesh) with cross-cluster service discovery.
- Native encryption (WireGuard, IPSec).


The combination is enough that organizations operating Kubernetes at scale find the Cilium migration to be one of the higher-ROI platform investments. The performance improves; the operability improves; the security improves; the capability gap closes. The cost is the migration itself (a quarter or two of platform-team work for a mature cluster) and the operational learning curve.


The choice is less clear at smaller scale. A 10-node cluster with a few hundred Pods doesn't see most of the benefits because the iptables stack isn't stressed. The iptables-based CNIs (Calico in iptables mode, Flannel) are simpler to operate and perfectly adequate at that scale. The migration to Cilium pays off above a threshold: probably 50-100 nodes or 1000+ Pods, with the threshold dropping as Cilium matures and its operational tooling improves.


For larger clusters, by 2026, the migration has largely already happened. New large clusters increasingly default to Cilium; on EKS the choice is between the default AWS VPC CNI (which is ENI-based and still uses iptables/nftables for kube-proxy) and Cilium (which AWS supports as an opt-in alternative through the EKS add-on). The iptables-based CNI category has shrunk into a smaller niche, but it remains the EKS default for clusters that have not opted in to Cilium.


---


**Q4.** How does L7 NetworkPolicy in Cilium differ from a service mesh's L7 capabilities? Are they substitutes or complements?


Hint
Both can inspect HTTP traffic; they differ in scope and integration.


**Answer:** Both Cilium L7 NetworkPolicy and service-mesh L7 capabilities inspect application-layer traffic and can enforce rules based on HTTP methods, paths, headers, gRPC services, Kafka topics. The functional overlap is real.


The differences:


**1. Layer of operation.** Cilium L7 policies operate at the CNI level. The eBPF data path inspects packets and enforces policy before they reach the application. There is no per-Pod sidecar; the enforcement is in the kernel. Service-mesh L7 (in the sidecar pattern) operates at the proxy level: every request is parsed by the sidecar's userspace proxy. In sidecar-less meshes (Istio Ambient, Cilium Service Mesh), the proxy work happens per-node or per-namespace, closer to Cilium's model.


**2. Scope and focus.** Cilium L7 policies are network-policy-shaped. They are written using the CiliumNetworkPolicy resource, with the same general shape as Kubernetes NetworkPolicy plus L7 extensions. The focus is "which sources can call which destinations with which operations." Service-mesh L7 is broader: it includes routing rules (canary, A/B), retries, timeouts, circuit breakers, observability, in addition to authorization.


**3. Workload identity integration.** Service meshes typically use workload identity (SPIFFE, derived from Kubernetes service accounts) for authorization. The identity is established via mTLS handshake; policies reference identities directly. Cilium L7 policies can use the same identity model (Cilium has SPIFFE integration), or they can use simpler endpoint selectors (label-based).


**4. Encryption.** Service meshes typically provide mTLS between services automatically. The encryption is part of the mesh's value proposition. Cilium provides transparent encryption (WireGuard or IPSec) at the network layer, which is similar in effect but different in implementation. The mesh's mTLS is per-connection; Cilium's encryption is per-link.


**5. Observability.** Service meshes provide rich observability (metrics, traces, logs) for inter-service traffic. Cilium with Hubble provides comparable visibility for network flows. The depth of HTTP-level information is similar in both.


Are they substitutes or complements?


For most organizations, **they are substitutes for the L7 policy and observability use cases.** An organization adopting Cilium with L7 policies and Hubble gets:


- L7 authorization (HTTP path/method enforcement).
- Network-flow observability with HTTP details.
- Transparent encryption.


These are the same capabilities a basic service mesh adoption provides. If those are the only mesh capabilities the organization needs, Cilium alone is enough; adding a service mesh is duplicate work.


For organizations needing **traffic management features (canary routing, retries, circuit breakers, fault injection)**, Cilium L7 NetworkPolicy does not cover these. The organization needs a service mesh (or another tool: a deployment controller like Argo Rollouts can handle canary; application-level libraries can handle retries and circuit breakers). For these capabilities, Cilium and a service mesh are complements: Cilium provides the L4 networking and observability; the mesh provides traffic management.


For organizations adopting Cilium Service Mesh specifically, the question doesn't apply: Cilium Service Mesh integrates both layers in one product.


The decision framework in 2026:


- **Adopting Cilium for networking.** Almost always a good choice at scale. Provides L4 networking, NetworkPolicy, Hubble observability, optional encryption.
- **Adopting Cilium L7 NetworkPolicy.** If you need application-layer authorization (HTTP path/method rules) and your traffic-management needs are minimal, this is sufficient. No service mesh required.
- **Adopting a service mesh in addition.** If you need traffic management (canary, retries, circuit breakers) beyond what Cilium provides. The mesh sits alongside Cilium; the mesh handles traffic management while Cilium handles networking and basic policy.
- **Adopting Cilium Service Mesh.** If you need both Cilium's networking benefits and service-mesh capabilities, and you want them integrated.


In short: Cilium L7 NetworkPolicy has reduced the need for a service mesh for many organizations. Organizations that adopted Istio in 2018 primarily for mTLS and L7 policy could often replace it with Cilium today. Organizations with deeper mesh needs (traffic management, observability beyond what Hubble provides) still benefit from a mesh layer.


---


**Q5.** What is Tetragon, and when should a platform team consider deploying it?


Hint
Tetragon operates at the kernel level, similar to Cilium but with a security focus.


**Answer:** Tetragon is an eBPF-based runtime security and observability tool, built by the Cilium community. It attaches eBPF programs to security-relevant kernel events (system call entry/exit, process creation, network connections, file operations, capability use, Linux Security Module hooks) and evaluates them against policies. The result is one of:


- **Log the event** for audit and investigation.
- **Alert** to security tooling.
- **Enforce** by blocking the action.


Unlike agent-based runtime security tools that observe events after they occur, Tetragon's enforcement happens at the kernel level, before the action takes effect. A process attempting to call `setuid(0)` can be killed mid-call; an attempt to open `/etc/shadow` from a container can fail.


A platform team should consider deploying Tetragon when:


**1. The organization has high-security requirements that exceed what standard Linux security provides.** Multi-tenant clusters where tenant boundaries must be enforced strongly. Regulated environments (financial services, healthcare, defense) with specific runtime monitoring requirements. Environments where post-compromise behavior matters and the cost of a compromised workload reaching beyond its intended scope is high.


**2. Container escape detection is required.** Tetragon can detect patterns associated with container escapes: privilege escalation attempts, suspicious capability use, kernel module loading, mount namespace manipulation. For organizations facing sophisticated threats, the early detection is valuable.


**3. Application-aware security policies are needed.** Tetragon can enforce policies that consider not just "what is happening" but "which workload is doing it." A policy can be expressed as "the payments-api workload should not call any process other than itself" or "no process in this namespace should open files outside its intended workspace." The granularity is higher than standard seccomp profiles can express.


**4. Compliance frameworks require runtime activity monitoring.** SOC2, HIPAA, FedRAMP, PCI-DSS all have requirements that map onto runtime monitoring. Tetragon's eBPF-based capture and policy enforcement supports these requirements with lower performance overhead than alternatives.


**5. The platform team has the operational capacity to maintain it.** Tetragon is another system to deploy, configure, upgrade, monitor. Its policies require security expertise to author and tune. False positives are a real concern; policies that block legitimate behavior produce incidents. The team must have the capacity to operate Tetragon as a real component, not deploy it and forget.


When NOT to deploy Tetragon:


**1. Standard Linux security is sufficient.** Most clusters do not face the threat model Tetragon is designed for. The default container security model (rootless containers, seccomp, capabilities, AppArmor/SELinux profiles, the Pod Security Standards in Kubernetes) provides baseline protection. Adding Tetragon on top of an already-strong default produces marginal value at meaningful cost.


**2. The team lacks security expertise.** Tetragon's policies require understanding kernel-level events and what is normal versus anomalous for the organization's workloads. Without that expertise, the team either authors policies that are too permissive (no value) or too restrictive (production incidents).


**3. Performance constraints are tight.** Tetragon's eBPF programs have measurable overhead. For most workloads it is negligible; for workloads with extreme performance requirements, the overhead can matter.


For most organizations in 2026, Tetragon is overkill. The standard stack is enough. For the specific population where Tetragon fits (high-security, regulated, multi-tenant adversarial), it is a serious addition to the security architecture. Chapter 18 returns to it in the supply-chain security context, where its capabilities align with software-supply-chain protections.


### Application Problems


**Q1.** A platform team is debugging an intermittent connectivity issue between two services. Pods sometimes cannot reach a backend Service for ~10 seconds during rollouts. Walk through how Cilium and Hubble would help diagnose the issue, and what the likely cause is.


Hint
The cluster's CNI is iptables-based; switching to Cilium changes the diagnostic surface.


**Answer:** With an iptables-based CNI, diagnosing the issue requires:


- Reading kube-proxy's iptables rules to understand the cluster's Service routing.
- Watching for endpoint changes during the rollout (via `kubectl get endpoints -w`).
- Correlating endpoint changes with the iptables rule updates kube-proxy performs.
- Inspecting conntrack tables on relevant nodes to see if stale connection-tracking entries are pointing to gone Pods.


The result is a multi-step manual investigation across multiple tools. The likely cause is identified through inference: kube-proxy's iptables rule update lags the endpoint change; during the lag, new connections to the Service are routed to a Pod that no longer exists; the connection times out; after kube-proxy updates, new connections work.


With Cilium and Hubble, the diagnostic is dramatically faster:


**Step 1: Open Hubble UI during a rollout.** The service map shows real-time flow rates between Pods and their target Services. The visualization includes drop counts and policy verdicts.


**Step 2: Identify the drops.** During the rollout, Hubble shows specific flows being dropped or failing connection. The failure includes the source Pod, the target Service, the specific endpoint the flow was attempting to reach, and the verdict ("connection refused", "no route to host", or in policy cases, "policy denied").


**Step 3: Correlate with endpoint changes.** Hubble's timeline shows when the specific endpoint (Pod IP) was active versus when it stopped. The failed flows can be correlated with the moment the endpoint went away.


**Step 4: Identify the cause.** The cluster's Pod termination sequence is:


1. Pod marked for termination.
2. Kubernetes removes the Pod's endpoints from Services.
3. Pod receives SIGTERM and begins graceful shutdown.
4. Pod terminates.


Between steps 2 and 4, the Pod is still receiving connections that were established before its endpoints were removed. The issue: applications that don't gracefully drain in-flight connections during SIGTERM, combined with load balancers that don't immediately notice the endpoint removal, produce the 10-second observed window.


**Step 5: Verify the fix.** Adding a `preStop` hook with a `sleep` that gives the load balancer time to deregister the Pod, before the SIGTERM, eliminates the failure window. Re-running the rollout and observing Hubble confirms no failed flows.


The lesson is twofold. First, the diagnostic shifted from "infer from iptables and conntrack" to "observe in Hubble." The time-to-diagnosis dropped from hours to minutes. Second, the underlying issue (Pod termination not coordinated with load balancer deregistration) is a Kubernetes pattern, not a CNI pattern. Cilium did not cause the issue; it made it observable.


The platform team's outputs from this incident:


- Update the paved-road Deployment template to include a 10-second `preStop` sleep.
- Document the pattern in the platform's runbook.
- Add a Hubble alert that fires when a Service has flow drops correlated with endpoint changes, so future occurrences are caught before they affect users significantly.


Cilium's observability turns operational improvements like this into routine work rather than heroic debugging.


---


**Q2.** Design a CiliumNetworkPolicy for the `user-data-api` service at Verdant. Requirements: only the `orders-api` and `admin-api` can call it; `orders-api` can only read user profiles and orders; `admin-api` has full CRUD on users; all paths must be HTTPS; all requests must have a specific tenant header; default deny.


Hint
Use endpointSelector with labels, fromEndpoints with service account matching, and rules.http with method, path, and header constraints.


**Answer:** The policy:


```
apiVersion: cilium.io/v2
kind: CiliumNetworkPolicy
metadata:
  name: user-data-api-policy
  namespace: user-data
spec:
  endpointSelector:
    matchLabels:
      app: user-data-api
  ingress:
    # orders-api can read user profiles and orders
    - fromEndpoints:
        - matchLabels:
            io.cilium.k8s.policy.serviceaccount: orders-api
            io.kubernetes.pod.namespace: orders
      toPorts:
        - ports:
            - port: "8443"
              protocol: TCP
          rules:
            http:
              - method: "GET"
                path: "/v1/users/[^/]+/profile"
                headers:
                  - 'X-Tenant-Id: .+'
              - method: "GET"
                path: "/v1/users/[^/]+/orders"
                headers:
                  - 'X-Tenant-Id: .+'

    # admin-api has full CRUD on users
    - fromEndpoints:
        - matchLabels:
            io.cilium.k8s.policy.serviceaccount: admin-api
            io.kubernetes.pod.namespace: admin
      toPorts:
        - ports:
            - port: "8443"
              protocol: TCP
          rules:
            http:
              - method: "GET"
                path: "/v1/users.*"
                headers:
                  - 'X-Tenant-Id: .+'
              - method: "POST"
                path: "/v1/users"
                headers:
                  - 'X-Tenant-Id: .+'
              - method: "PUT"
                path: "/v1/users/[^/]+"
                headers:
                  - 'X-Tenant-Id: .+'
              - method: "DELETE"
                path: "/v1/users/[^/]+"
                headers:
                  - 'X-Tenant-Id: .+'
```


Walking through the design choices:


**`endpointSelector`** matches the `user-data-api` Pods. The policy applies to traffic destined for those Pods.


**Default deny.** CiliumNetworkPolicy is default-deny within the scope of its `endpointSelector` when at least one ingress or egress rule exists. Any traffic not matching one of the explicit rules is dropped.


**`fromEndpoints`** in each rule identifies the source workloads. The match uses both the service account (which Cilium derives from the Pod's Kubernetes service account when in identity mode) and the namespace, providing two-factor identity that resists label spoofing.


**`toPorts: 8443`** specifies that traffic must come on port 8443 (the conventional HTTPS port for the `user-data-api`). HTTP traffic to port 8080 (if it existed) would not match. This restricts the *port*; it does not by itself enable HTTPS-aware policy inspection — Cilium's L7 HTTP inspection requires either plaintext at this point or TLS terminated at a Cilium-integrated proxy. The "HTTPS only" property is therefore enforced as "port-8443 only, with TLS termination configured separately at the proxy or application layer."


**`rules.http`** specifies the L7 constraints. The `path` field uses RE2-style regular expressions (Envoy's default regex engine, not POSIX). For example, `/v1/users/[^/]+/profile` matches `/v1/users/123/profile` but not `/v1/users/123/profile/sensitive-data` (the `[^/]+` does not match `/`).


**`headers`** requires specific headers. `X-Tenant-Id: .+` requires the header to be present with any non-empty value. A more restrictive form would specify the expected tenant values; for a platform-level policy, just requiring the header's presence may be enough, with application-level enforcement validating the specific value.


What this policy does NOT cover, and what to layer on top:


- **TLS termination.** The policy says "traffic must be on port 8443," which is the HTTPS port. The actual TLS handshake is the application's or the service mesh's responsibility. Cilium can verify that the connection is TLS at the L7 inspection point (by recognizing the TLS handshake), but Cilium does not terminate TLS itself.


- **mTLS.** If mTLS is required between services, that is provided by Cilium's transparent encryption (WireGuard/IPSec at the link layer) or by a service mesh. The CiliumNetworkPolicy specifies "which workloads can call which"; the mTLS handshake is the separate identity-establishment mechanism.


- **Tenant value validation.** The policy requires the X-Tenant-Id header but does not validate its value. Tenant-value validation is the application's responsibility, with the application checking that the calling workload is authorized for the specific tenant. The platform layer's role is to ensure the header is present and authentic; the application enforces what the header's value means.


- **Rate limiting.** Cilium L7 policies do not include rate limiting in the standard syntax. Rate limiting is typically the responsibility of an API gateway (for external clients) or a service mesh (for internal clients).


For a deeper Zero Trust posture, the platform team would combine:


- The CiliumNetworkPolicy above (which workloads can call, on which paths).
- mTLS via Cilium's transparent encryption or a mesh.
- Application-level tenant validation.
- API gateway rate limiting and request validation for external traffic.


The defense-in-depth pattern is intentional. Chapter 17 returns to it.


---


**Q3.** A team is considering deploying Tetragon for runtime security. They have a 30-node cluster, 200 Pods, no specific compliance requirements, mostly trusted internal users. Walk through the cost-benefit and give a recommendation.


Hint
Tetragon's value is highest in specific contexts; the team's context matters.


**Answer:** The cost-benefit analysis:


**Costs:**


- **Operational burden.** Tetragon is another system to deploy, configure, upgrade, monitor. The platform team's bandwidth for other work decreases. Estimated capacity: 0.25-0.5 FTE during deployment and policy development, 0.1-0.2 FTE ongoing.
- **Policy authoring complexity.** Tetragon's policies require kernel-level understanding (which syscalls indicate which behavior, what is normal versus anomalous for the workloads). The team needs security expertise; if absent, policies are either too permissive (no value) or too restrictive (production incidents).
- **False-positive incidents.** Even well-tuned policies produce false positives. The team must triage alerts, investigate, and refine policies. The first six months of operation typically produce significant false-positive traffic.
- **Performance overhead.** eBPF programs have measurable cost. For most workloads, negligible; for high-throughput latency-sensitive workloads, potentially measurable.
- **Cognitive load on stream-aligned teams.** When Tetragon alerts on a workload, the owning team must engage to determine whether the alert is real. This is an additional reason for teams to be paged.


**Benefits:**


- **Detection of container escapes.** Tetragon's primary value. Patterns indicating container escape attempts (privilege escalation, suspicious capability use, kernel module loading) are detected.
- **Detection of post-compromise behavior.** A compromised Pod attempting to read sensitive files, connect to external command-and-control, install additional tools. Tetragon detects these.
- **Audit trail of security-relevant events.** Every event Tetragon observes can be logged for compliance and forensics.
- **Enforcement of process / file / network constraints beyond standard mechanisms.** Tetragon can enforce more granular rules than seccomp / AppArmor / SELinux.


The team's context:


- **30-node cluster, 200 Pods.** Small to mid-scale. Tetragon's operational burden does not amortize over many workloads.
- **No specific compliance requirements.** The strongest reason for Tetragon (compliance frameworks requiring runtime monitoring) does not apply.
- **Mostly trusted internal users.** The threat model is lower. Insider threats are possible but not the team's primary concern.


**Recommendation: do not deploy Tetragon for this team at this time.**


The reasoning:


1. The team's threat model is below Tetragon's value-add threshold. The standard container security stack (rootless containers, seccomp, Pod Security Standards, network policies) provides baseline protection that is sufficient for the team's risk profile.


2. The operational burden is significant. The team's bandwidth would be better spent on other security work that has higher leverage: Pod Security Standards enforcement, secrets-management hardening, RBAC review, supply-chain security (Chapter 18).


3. The team lacks the specific motivation that justifies Tetragon's complexity. Without compliance pressure, without an actively adversarial threat model, Tetragon is "more security in theory" without a clear consumer of the security in practice.


**When the recommendation would change:**


- **If the cluster grew to ~100+ nodes with multi-tenant isolation.** The blast radius of a compromised tenant becomes large enough to justify investment.
- **If compliance frameworks were adopted** (SOC2, HIPAA, FedRAMP). The frameworks' runtime-monitoring requirements would push toward Tetragon as a fitting tool.
- **If specific threats materialized** (a security incident involving a compromised Pod, intelligence about targeted threats against the organization). The risk profile would shift; Tetragon's value would rise.


**Alternative recommendations for the team:**


Instead of Tetragon, the team should invest in:


- **Pod Security Standards enforcement.** Require the "restricted" profile for all new namespaces; migrate existing namespaces incrementally.
- **Secrets management.** Move from Kubernetes Secrets in etcd (with default base64 encoding) to External Secrets Operator pulling from Vault or a cloud secrets manager.
- **RBAC review.** Audit cluster-level permissions; tighten the policies that grant broad access; document why each over-broad permission exists.
- **Supply-chain security.** Implement Sigstore signing and cosign verification for all images. Generate SBOMs. Set up vulnerability scanning.


These items have higher leverage for the team's specific context. They address the threats the team actually faces, with operational burden the team can absorb. Tetragon is the right tool for a different team; this team's investments should match its needs.


The platform-engineering discipline is to match tools to context. A tool that is excellent in one context can be the wrong investment in another. The judgment is the work.


### Think Deeper


**Q1.** eBPF has changed what is possible in Linux networking, observability, and security. Will it change other parts of the kernel similarly? What might be next?


**Discussion:** eBPF's pattern is "user-space programs that run safely in the kernel at specific attachment points." The pattern has expanded to many kernel subsystems already. The trajectory suggests further expansion.


**Where eBPF is already dominant or growing:**


- **Networking** (Cilium, Katran, etc.). The kernel networking stack is largely eBPF-programmable.
- **Observability** (Pixie, Hubble, Coroot, perf-based tooling). eBPF replaces traditional kernel tracing tools.
- **Security** (Tetragon, Falco, KubeArmor). Runtime security increasingly uses eBPF.
- **Storage** (eBPF for IO accounting, IO prioritization). Less mature but growing.


**Where eBPF is plausibly going next:**


**1. Scheduler customization.** sched_ext, an eBPF-based scheduler-extension framework, was merged into Linux in 2024. It allows organizations to load custom scheduling policies as eBPF programs. The use cases include latency-sensitive workloads (AI inference, real-time processing) that benefit from custom scheduling, multi-tenant clusters where scheduling decisions need to reflect tenant priorities, and specialized hardware where the kernel's default scheduler is not optimal. By 2030, custom schedulers for specific workload patterns may be common, deployed as eBPF programs alongside other platform extensions.


**2. Filesystem customization.** Some eBPF filesystem work exists (eBPF for file IO observability, restricted file-access policies). The pattern could extend to more aggressive interception: cgroup-aware file IO, per-tenant filesystem policies, encrypted-at-rest enforcement at the kernel level. The trajectory is plausible.


**3. Memory management.** eBPF for memory observability is mature. eBPF for memory policy (allocation policies, OOM-kill decisions, page-cache management) is less so. As workloads become more memory-sensitive (AI inference with large models, high-tenant-density services), customizing memory behavior may become valuable.


**4. Device drivers.** eBPF cannot replace device drivers (the verifier's constraints are too tight for general driver work). But eBPF can augment drivers: programmable filters for hardware events, custom telemetry, security checks. Some specialized hardware (smart NICs, accelerators) is increasingly programmed via eBPF.


**5. Application sandboxing as a generalization of containers.** eBPF programs at security-relevant hooks can enforce per-application policies similar to but more granular than seccomp. Some sandboxing tools (gVisor's user-space kernel; firejail) could be replaced or supplemented by eBPF-based enforcement.


**The broader trend.** eBPF is transforming the Linux kernel from a fixed-function operating system into a programmable platform. The "make Linux programmable" project has been quietly successful over the past decade. The question may shift from "where does eBPF apply" to "where does it not apply."


What this means for platform work:


- **Networking expertise increasingly means eBPF expertise.** Engineers operating Kubernetes clusters at scale will need to understand eBPF data planes.
- **Security expertise expands.** Runtime security via eBPF requires understanding both security and the kernel.
- **The vendor ecosystem evolves.** Vendors who built tools around traditional kernel interfaces (iptables-based networking, agent-based security) are being displaced by eBPF-native alternatives. Platform engineers should evaluate vendors' eBPF adoption as a forward-looking criterion.


What this does NOT mean:


- Every platform engineer must write eBPF programs. The tooling layers (Cilium, Tetragon, Pixie) abstract eBPF programming. The skill is using the tools well, not necessarily authoring the programs.
- Kernel modules disappear. eBPF cannot replace all kernel-mode code; some functions are outside its verification scope. Kernel modules remain for the work eBPF cannot do.
- The Linux kernel's API surface shrinks. eBPF adds to the kernel's surface; it does not replace existing interfaces.


The eBPF era is mid-curve in 2026. The early adopters have shown what is possible; the mainstream is catching up; the next wave of innovation is just beginning. A platform engineer entering the field today should learn eBPF at least at the conceptual level. The investment will compound over a 5-10 year career.


---


**Q2.** Cilium has replaced iptables-based CNIs for large-scale Kubernetes. Will it remain dominant, or will something replace it?


**Discussion:** Cilium's position in 2026 is strong: it is the dominant CNI for large-scale Kubernetes, with deep integration across the cloud-native ecosystem (Hubble for observability, Tetragon as a sibling project, Cilium Service Mesh integration). The CNCF graduation, the operational maturity, and the breadth of features make Cilium hard to displace.


**Factors that support Cilium's continued dominance:**


- **Network effects.** Tools and integrations target Cilium. The ecosystem advantage compounds.
- **The cloud providers have adopted similar approaches.** GKE Dataplane V2 is Cilium under the covers; Azure CNI Powered by Cilium is an opt-in mode on AKS; AWS does not bundle Cilium in the default EKS VPC CNI (which remains ENI + iptables/nftables) but supports Cilium as an EKS add-on. The cloud providers' adoption — even where opt-in — normalizes Cilium-style networking.
- **The technical advantages are real.** eBPF-based CNIs are genuinely better than iptables-based alternatives at scale. The advantage is not going away.
- **Active development.** Isovalent (the company sponsoring Cilium) has commercial sustainability. The project's roadmap is healthy.


**Factors that could shift the picture:**


- **eBPF further commoditization.** If eBPF data planes become so commodity that they are integrated into the kernel itself or into every cloud provider's substrate, the value of a distinct CNI like Cilium declines. The Cilium-specific features (Hubble, Cilium Service Mesh, ClusterMesh) would still differentiate, but the core CNI role would be less distinct.
- **A new CNCF graduation challenger.** Calico (now with eBPF data plane support) is a credible alternative. By 2030, Calico's eBPF mode could close some of Cilium's lead. Other entrants are possible but less likely given the ecosystem gravity.
- **A shift to non-Kubernetes substrates.** If WebAssembly cloud runtimes, microVMs, or other alternatives erode Kubernetes' position (unlikely in 2026, but possible by 2030 for specific workloads), the CNI's importance shrinks proportionally.
- **A radical alternative networking model.** Service-Direct routing, networking-as-code paradigms, or other architectural shifts could change the landscape. These are speculative; none has critical mass in 2026.


**The most likely 2030 outcome.** Cilium remains dominant for general-purpose Kubernetes networking. Its features deepen. Its integration with AI-era workloads (Chapter 20-23) is strong because eBPF-based networking handles GPU traffic, multi-tenant inference traffic, and AI agent traffic well. Cilium-style approaches are absorbed into more cloud providers' managed offerings, making Cilium less visible to users of those offerings but more pervasive in the substrate.


**A possible disruption.** AI-managed Kubernetes (Chapter 23) may abstract the CNI choice further. An AI agent that "operates the cluster" may make the CNI choice invisible to platform engineers. The platform engineer's day-to-day work shifts upward; the CNI is a substrate-level decision made by the platform's autonomous layer, with human review at strategic moments.


For platform engineers in 2026, the practical advice is to invest in Cilium expertise where the cluster's scale justifies it. The investment compounds for the foreseeable future. The risk of betting on Cilium and being wrong is low (eBPF-based networking is the right direction; even if a competitor wins, the conceptual skills transfer).


---


**Q3.** Predict what Linux looks like in 2035 with eBPF's continued growth.


**Discussion:** A speculative prediction:


By 2035, the Linux kernel is a more programmable platform than it was in 2026. eBPF programs are loaded as part of normal system configuration, similar to systemd units in today's systems. Most modern Linux deployments have dozens of eBPF programs active, handling networking, observability, security, scheduling, IO, and miscellaneous specialized tasks. The pattern of "loading a small program to customize the kernel's behavior at a specific hook" is normalized.


Tooling has matured. Authoring eBPF programs is comparable in difficulty to authoring a small kernel module today, but with the safety guarantees of the verifier. Higher-level languages (Rust is dominant by 2035, C remains common, possibly a domain-specific eBPF language emerges) compile to eBPF bytecode with good ergonomics. The toolchain (compilers, debuggers, profilers) is comparable to general-purpose programming.


The platform-engineering implications:


- **Custom in-kernel logic is normal.** Platform teams routinely load custom eBPF programs to enforce organization-specific policies, expose organization-specific observability, or optimize organization-specific workloads.
- **The CNI / runtime / observability / security distinction blurs.** A 2035 platform may have a single integrated "eBPF substrate" rather than separate Cilium / Tetragon / Pixie deployments. The boundary between these tools collapses as their eBPF programs coexist on each node.
- **AI agents author eBPF programs.** Routine eBPF programs (specific observability extensions, specific security policies) are written by agents. Human review is at the policy level; the implementation in eBPF is automated.
- **The kernel-vs-userspace boundary is less rigid.** Some workloads (high-performance networking, observability) shift to eBPF as the appropriate implementation layer. Others (general application logic) remain in user space. The choice is per-component, not architectural.


The risks:


- **eBPF programs accumulate like layers of historic configuration.** A 2035 production system may have 50 eBPF programs from various subsystems, with unclear interactions and difficult debugging. The same operational discipline that applies to systemd unit sprawl applies to eBPF program sprawl.
- **Security depends on the verifier's correctness.** A bug in the eBPF verifier that allows unsafe programs to load could be a systemic vulnerability across all Linux systems. The verifier's correctness is one of the most security-critical parts of the kernel.
- **Vendor-specific eBPF programs create lock-in.** A platform that depends on a vendor's eBPF programs is coupled to that vendor's release cadence, security posture, and feature direction. The same lock-in concerns that apply to userspace components apply to eBPF.
- **The kernel programming surface expands the skill requirement.** Platform engineers in 2035 need a broader skill set than in 2026: traditional Linux administration, Kubernetes, networking, eBPF programming concepts, AI-agent operations. The role's depth increases.


The biggest unknown is whether eBPF remains Linux-specific. Windows, macOS, and BSD systems have related but distinct mechanisms (DTrace on macOS, ETW on Windows). By 2035, a cross-platform eBPF equivalent could emerge, driven by the need for portable observability and security tools. Or the platforms could remain distinct, with eBPF being a Linux advantage that drives further consolidation around Linux for cloud workloads.


A platform engineer entering the field in 2026 should plan for eBPF to be a major part of their skill set within five years. The investment is durable; the trajectory is clear; the alternatives are not displacing eBPF.


## Chapter Summary


This chapter introduced eBPF as the substrate transformation that has reshaped Linux networking, observability, and security. We covered eBPF's nature (verified user-space programs running in the kernel at specific attachment points), the safety guarantees from the verifier, the breadth of attachment points, and the role of eBPF maps for state management. XDP was treated as the fastpath for packet processing, with line-rate filtering, load balancing, and packet manipulation enabled by its early position in the kernel networking pipeline.


Cilium was the chapter's central example: an eBPF-native CNI that has displaced iptables-based alternatives for large-scale Kubernetes deployments. Cilium provides networking, network policies (including L7 with CiliumNetworkPolicy), service load balancing (replacing kube-proxy), encryption, and observability (Hubble). The performance, operability, and capability advantages over iptables-based CNIs are significant at scale.


The eBPF ecosystem extends beyond Cilium. Tetragon handles runtime security; Katran handles high-performance L4 load balancing; Pixie handles application observability; many more tools are emerging. The common thread is "kernel-level programmability with userspace ergonomics."


Workflow #5 traced a migration from an iptables-based CNI to Cilium, with phased validation and the addition of L7 policies for high-sensitivity workloads. The migration is the kind of platform investment that pays back over years.


Chapter 9 closes Part III with edge compute platforms from a platform-engineering perspective. Cloudflare Workers, Vercel Edge, Fastly Compute@Edge, V8 isolates and WebAssembly as the dominant edge runtimes, the state-at-edge story (Durable Objects, D1, KV), and the decision of when an application should live at the edge versus in the cluster. Chapter 9 completes the networking foundation before Part IV moves to IaC, GitOps, and CI/CD.

© Socratopia — socratopia.app← PreviousService Mesh ArchitectureNext →Edge Compute Platforms: A Platform-Engineering View•*The platform engineer who treats Cilium as a black box gets stuck the moment the box leaks—want to walk through Workflow #5's migration path against your own networking stack?

Download FreeSocratopia · No reading required · No language barrier