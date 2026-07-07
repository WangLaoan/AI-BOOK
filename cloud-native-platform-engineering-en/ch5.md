# Chapter 5: Kubernetes as Operating System


Kubernetes did not become the operating system of the production cloud because of any single feature. It became the default because it gave the industry a vocabulary for distributed workloads that survived being learned. A team that learned Pods, Services, and Deployments in 2017 still uses the same vocabulary in 2026. The substrate underneath has changed: the network plugins, the runtimes, the storage backends, the observability stack. The vocabulary has not. That is what makes Kubernetes operating-system-like. It is the stable API surface above the substrate.


This chapter introduces Kubernetes from the perspective that matters to a platform engineer in 2026. The center of the chapter is the reconciliation loop, which is the single pattern that the rest of Kubernetes is variations on. Around that center we will introduce Pods, Services, Deployments, ReplicaSets, the resource model (requests and limits, QoS classes), the probe model (liveness, readiness, startup), and disruption controls (PodDisruptionBudget, affinity, anti-affinity). Workflow #2 binds this chapter: a production-grade Kubernetes deployment that would pass review at a serious platform team.


The chapter does not try to be a Kubernetes textbook. It tries to convey the mental model. Once the mental model is in place, the Kubernetes reference documentation becomes legible. Without the mental model, the documentation is a wall of nouns.


## 5.1 The Reconciliation Loop


The single most important pattern in Kubernetes is the reconciliation loop. Every Kubernetes controller, from the built-in Deployment controller to a custom Operator written by a platform team, implements the same pattern.


### Definition: The Reconciliation Loop


A **reconciliation loop** is a control structure that continuously compares the desired state of the world (declared by the user) with the actual state of the world (observed in the cluster) and takes actions to drive the actual state toward the desired state. The loop is level-triggered, not edge-triggered: it works from the current state of the world, not from a stream of events.


In plain language, a reconciliation loop is a process that says, "this is what should be true. Is it true? If not, what action moves us closer to it being true? Take that action. Check again."


### Why Level-Triggered Matters


The distinction between level-triggered and edge-triggered control is consequential. An edge-triggered system reacts to events: a Pod was created, a node disappeared, a configuration changed. If the system misses an event (the event-handler crashed, the network dropped the message), the system is now out of sync with reality, and there is no automatic mechanism to recover. Edge-triggered systems require careful event-ordering and acknowledgment to be reliable at scale.


A level-triggered system reacts to state. The current state is what it observes. If the controller crashes and restarts, it observes the current state on resume and proceeds from there. Missed events are irrelevant because the controller does not depend on having seen them; it depends on being able to observe the current state.


This is why Kubernetes is robust to controller failures, network partitions, and the long list of distributed-system failures that plague edge-triggered designs. The cost is that level-triggered systems are slower to react to specific events (you have to wait for the next loop iteration) and they do more "wasted" work (checking state that hasn't changed). The cost-benefit favors level-triggered for cluster orchestration, where reliability dominates latency.


### The Loop in Action


A concrete example. An engineer applies this manifest to a cluster:


```
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
    spec:
      containers:
        - name: api
          image: my-app:1.2.3
```


The Kubernetes API server accepts the Deployment object and writes it to etcd. The Deployment controller, watching for Deployment objects, observes the new Deployment and reconciles:


1. Desired state: 3 Pods with the spec described.
2. Actual state: 0 Pods.
3. Action: create a ReplicaSet that owns the Pods.


The ReplicaSet controller, watching for ReplicaSet objects, observes the new ReplicaSet and reconciles:


1. Desired state: 3 Pods matching the selector.
2. Actual state: 0 Pods matching the selector.
3. Action: create 3 Pod objects.


The scheduler, watching for unscheduled Pods, observes the 3 new Pods and reconciles:


1. Desired state: each Pod assigned to a node.
2. Actual state: each Pod has no node assignment.
3. Action: pick a node for each Pod based on scheduling constraints.


The kubelet on each chosen node, watching for Pods assigned to its node, observes the new Pod assignments and reconciles:


1. Desired state: this Pod is running with the specified containers.
2. Actual state: this Pod's containers do not exist.
3. Action: pull images, create containers via CRI, start them.


If any controller crashes during this sequence, the others continue. When the crashed controller restarts, it observes the current state and resumes from there. If a node disappears, the controllers observe the change in actual state and reconcile to restore desired state on a different node. The composition of independent reconciliation loops produces the orchestration behavior.


### Why This Matters for Platform Engineers


The reconciliation loop is the pattern you will see again in Operators (Chapter 6), Argo CD (Chapter 11), Crossplane (Chapter 10), and other tools. Each is a controller observing some resource, comparing desired and actual state, and taking action.


Understanding this pattern is more important than memorizing any specific Kubernetes resource. The Pod, Service, Deployment, and ReplicaSet are particular reconciliation targets. Custom resources (Chapter 6) add new reconciliation targets. The pattern composes; the resources are particulars.


A platform engineer who debugs a "stuck" Kubernetes resource almost always finds that some controller's reconciliation is failing. The diagnostic is: which controller is responsible for this resource? Why is its reconciliation not progressing? What does its log say about the comparison between desired and actual?


## 5.2 The Pod


The Pod is the smallest schedulable unit in Kubernetes. A Pod contains one or more containers that share namespaces (network, IPC, possibly PID) and are scheduled together on one node. Within a Pod, containers can communicate over localhost; across Pods, containers communicate over the network using Pod IPs or Service IPs.


### Why Pods, Not Containers


The Kubernetes designers chose the Pod abstraction deliberately. Some workloads are naturally a single container; many are not. A web server might need a sidecar that handles TLS termination, a log shipper, a service-mesh proxy. These can be co-deployed in a Pod, sharing the network namespace so that the application can talk to the proxy on localhost without crossing the Pod boundary.


The Pod is also the unit of scheduling because containers that need to share lifecycle and network properly should be scheduled together. Two containers that need to be on the same node cannot be expressed cleanly with container-level scheduling.


The common pattern is "one main container per Pod, plus zero or more sidecars." Some patterns are richer: an init container runs before the main container to prepare data, then exits; a sidecar runs alongside the main container providing supplementary capability; an ephemeral container can be attached for debugging.


### Pod Lifecycle


A Pod proceeds through a defined lifecycle:


- **Pending**: the Pod has been accepted by the API server but is not yet running. Either the scheduler has not assigned it to a node, or the containers are still being pulled, or initialization is in progress.
- **Running**: at least one container in the Pod is running.
- **Succeeded**: all containers have exited with status 0 (for batch workloads that complete).
- **Failed**: at least one container has exited with a non-zero status, and the restart policy has not asked for restart.
- **Unknown**: the kubelet for the Pod's node cannot be reached. The cluster does not know the Pod's state.


The lifecycle is consumed by controllers (Deployments, StatefulSets, Jobs) that take action on Pod state changes. A Deployment that sees a Pod transition to Failed will create a replacement.


### Pods Are Not Persistent


A critical property of Pods: they are not persistent. A Pod has a name, but the same name does not mean the same Pod across restarts. When a Pod is recreated (by a Deployment, by a node failure, by an upgrade), the new Pod has a new IP, possibly a different host, and is a fundamentally new object. Anything that expected the previous Pod to persist is wrong.


This is why services that need stable identity (databases, leader-elected systems, applications with sticky sessions) use StatefulSets, which provide stable Pod names and persistent volumes per Pod. For stateless workloads, the lack of Pod persistence is a feature: any Pod is interchangeable with any other Pod for the same workload.


## 5.3 The Service


A Service is a stable network endpoint that selects a set of Pods. Pods come and go; their IPs change. A Service has a stable IP (the ClusterIP) and a stable DNS name that resolves to the ClusterIP. Behind the Service, kube-proxy or the CNI load-balances traffic across the selected Pods.


The Service's stable IP is a virtual IP — there is no interface on any node that owns it. The actual translation from ClusterIP to a Pod IP happens at one of three implementation layers, depending on cluster configuration. In the default kube-proxy mode, the kube-proxy daemon writes NAT rules into iptables on every node, one rule per Endpoint, so any packet destined for the ClusterIP is rewritten to a randomly-chosen Pod IP. At cluster sizes where the iptables rule count becomes prohibitive (roughly thousands of Services), kube-proxy can switch to IPVS, which uses kernel-level hash tables for O(1) lookup. Modern CNIs like Cilium replace kube-proxy entirely with eBPF programs attached to the socket and network device, doing the same translation in-kernel without iptables. The Service abstraction is the same in all three cases; only the data-plane mechanism differs. Chapter 8 returns to the eBPF path.


### Definition: Service


A **Service** is a Kubernetes resource that defines a stable virtual IP and DNS name, with a selector that picks Pods, so that clients can reach the Pods through the Service rather than directly. The Service is the level of indirection that lets Pods be impermanent without breaking the clients that talk to them.


In plain language, a Service is the answer to "how do I reach the back-end Pods when the Pods keep changing IPs?"


### Service Types


Services come in several types:


- **ClusterIP** (the default): the Service is reachable only from inside the cluster. The ClusterIP is a virtual IP that kube-proxy routes to the selected Pods.
- **NodePort**: the Service is also reachable on a specific port on every node. Useful for legacy integrations or for development; in production, an Ingress (next section) usually replaces NodePort.
- **LoadBalancer**: the Service is exposed via an external load balancer provisioned by the cloud provider (AWS ELB, GCP Load Balancer, etc.). This is the typical way to expose a service to the internet.
- **ExternalName**: the Service is a DNS alias to an external hostname. No load balancing; just a DNS-level indirection.
- **Headless**: a Service with `clusterIP: None`. The DNS query returns the IPs of the matched Pods directly, with no virtual IP. Useful for stateful workloads where the client wants direct access to specific Pods.


### Ingress


In addition to Services, Kubernetes has the Ingress resource, which routes external HTTP/HTTPS traffic to Services based on host and path rules. An Ingress is implemented by an Ingress controller (Nginx, Traefik, the cloud provider's controller). The Ingress is the typical entry point for external traffic to a cluster.


Modern Kubernetes (2026) also has the Gateway API, which is intended to replace the Ingress resource over time. The Gateway API is richer (it supports per-route configuration, multi-protocol traffic, more sophisticated traffic management) and is the direction the ecosystem is heading. As of 2026, Ingress is still widely used; Gateway API adoption is growing.


For the purposes of this chapter, treat Ingress (or Gateway) as "the thing that exposes Services to external traffic with HTTP routing." Chapter 7 returns to the question of when to use a service mesh in addition to an Ingress.


## 5.4 Deployments and ReplicaSets


A Pod alone is not what you typically deploy. You deploy a Deployment, which manages a ReplicaSet, which manages Pods. The Deployment is the user-facing abstraction; the ReplicaSet is the layer that handles replica count and Pod management; the Pods are the actual workloads.


### Why Three Layers


The layering exists because Deployments support rolling updates. When you change a Deployment's Pod template (say, updating the image version), the Deployment controller creates a new ReplicaSet with the new template and gradually scales it up while scaling the old ReplicaSet down. The old ReplicaSet's Pods are not modified; they are replaced. This is what makes a Kubernetes rollout safe: the old version remains alive until the new version is ready.


The user typically only interacts with the Deployment. The ReplicaSet is a controller artifact. The Pods are the workloads. The three-layer structure is what makes the user's experience simple ("just update the Deployment") while preserving the cluster's ability to do safe rollouts.


### Rolling Update Strategy


A Deployment's update strategy controls how the rollout proceeds. The default is `RollingUpdate` with `maxSurge: 25%` and `maxUnavailable: 25%`, meaning during a rollout the cluster can have up to 25% extra Pods (surge) and up to 25% of the desired Pods unavailable. Tuning these affects rollout speed and capacity utilization during rollouts.


The other strategy is `Recreate`, which terminates all old Pods before starting new ones. This is appropriate for workloads that cannot run two versions simultaneously (singleton workloads, certain database migrations), but introduces downtime during the rollout.


### Other Workload Types


Deployments are for stateless workloads. Other workload resources exist for different patterns:


- **StatefulSet**: for stateful workloads. Pods have stable names (`pod-0`, `pod-1`), per-Pod persistent volumes, and ordered startup and shutdown. Used for databases, leader-elected systems, anything that needs stable identity.
- **DaemonSet**: runs one Pod per node. Used for node-level agents: log collectors, monitoring agents, CNI components.
- **Job**: runs a Pod (or several) until completion. Used for batch work.
- **CronJob**: runs a Job on a schedule. Used for periodic batch work.


For most application workloads, Deployment is correct. The other types are for the specific patterns they match.


## 5.5 The Resource Model


Kubernetes manages resources (CPU, memory, ephemeral storage) through requests and limits on container specs. Understanding requests and limits is the foundation for understanding how Kubernetes schedules workloads and how it enforces resource use.


### Requests


A request is what a container needs to be guaranteed. The scheduler uses requests to decide which node can host the Pod: the sum of requests for all Pods on a node cannot exceed the node's allocatable resources. A request of `cpu: 500m, memory: 1Gi` means "schedule me on a node that has at least 500 millicores of CPU and 1 GiB of memory available."


Requests do not limit how much a container can use. A container with `cpu: 500m, memory: 1Gi` requests can use more (up to its limit, or up to the node's available resources if no limit is set). Requests are about scheduling; limits are about enforcement.


### Limits


A limit is the maximum a container can use. The container runtime enforces limits via cgroups (Chapter 3). A container's CPU limit of `1000m` (one CPU) means the kernel throttles the container's processes when they collectively try to use more than one CPU. A container's memory limit of `1Gi` means the kernel OOM-kills processes inside the container when memory use exceeds 1 GiB.


The behavioral consequence: a workload that hits its CPU limit becomes slow (throttling); a workload that hits its memory limit dies (OOM). Chapter 3's worked example traced this at the kernel level.


### QoS Classes


Kubernetes assigns each Pod a Quality of Service class based on its requests and limits. The QoS class determines how Pods are treated under resource pressure.


- **Guaranteed**: every container in the Pod has requests equal to limits for both CPU and memory. These Pods are the highest priority; the kernel will preferentially preserve them under memory pressure.
- **Burstable**: at least one container has a request but requests are not equal to limits for all resources. These Pods can burst above their requests but are not guaranteed the higher level.
- **BestEffort**: no container has requests or limits. These Pods are the lowest priority; under resource pressure, they are evicted first.


The default state for most workloads should be Guaranteed for memory (request equals limit to avoid surprises) and Burstable for CPU (request lower than limit to allow bursting). BestEffort is rarely the right choice in production.


### Common Misconception


A common misconception is that setting a high limit gives the workload "more resources." It does not. The scheduler uses requests, not limits. A Pod with `cpu: requests 100m, limits 4000m` is scheduled as if it needs 100m. If it tries to use 4000m, it will compete with everything else on the node for the available CPU. The high limit only matters when there is unclaimed CPU available on the node.


A related misconception is that CPU limits prevent CPU starvation. They don't. CPU limits cap the maximum the container can use; they don't guarantee the container gets its request. The scheduler's job is to ensure the node has enough capacity for all requests; the CFS scheduler's job is to fairly allocate CPU among running processes. If a noisy neighbor is using its full request, your container gets what it asked for; if the noisy neighbor is bursting, your container may be throttled below its request.


This is why, for latency-sensitive workloads, the right pattern is Guaranteed QoS for CPU (request equals limit) combined with `cpuManagerPolicy: static` on the node (which pins CPUs to Pods exclusively). For most workloads, Burstable CPU with reasonable requests is fine.


## 5.6 Probes


A probe is a small health check that the kubelet performs on a container at regular intervals. Probes determine when the container is ready to serve traffic, when it has become unhealthy, and when it has finished starting up. There are three probe types in modern Kubernetes:


### Liveness Probe


A liveness probe answers: is this container healthy? If the probe fails repeatedly, the kubelet kills the container, and the Pod's restart policy decides what to do (usually: restart it).


A liveness probe should detect catastrophic failure that requires a restart. A common misuse is to make the liveness probe a general health check that fails on any problem; this causes the container to be restarted for transient issues (a momentarily slow database, a brief network blip) that don't need a restart and don't get fixed by a restart.


The right discipline is: a liveness probe should fail only when the container is in a state that a restart will fix. Deadlocks. Memory leaks. Inability to recover from a known bad state. Anything that is fixed by a restart.


### Readiness Probe


A readiness probe answers: is this container ready to serve traffic? If the probe fails, the kubelet removes the container's endpoints from Services. The container is still running; it just isn't receiving traffic.


A readiness probe is for transient unhealthiness. A backend that has lost its database connection should fail readiness (so traffic stops flowing to it) but not liveness (so it doesn't get restarted, just paused from traffic). When the database comes back, readiness recovers and traffic resumes.


The discipline: readiness can be aggressive; failing readiness is a temporary measure that traffic flows back from when the condition clears. Liveness is destructive; failing liveness ends the container's life.


### Startup Probe


A startup probe answers: has this container finished starting up? Until the startup probe succeeds for the first time, the kubelet does not run the liveness or readiness probes. After startup succeeds, startup is no longer evaluated; liveness and readiness take over.


The startup probe exists because some workloads have long initialization periods (database recoveries, large JVM warmups, heavy data loading) during which a liveness probe would prematurely kill the container. The startup probe lets the container have a long deadline for initialization, without requiring the long deadline for the steady-state liveness probe.


### Probe Failure Modes


Misconfigured probes are one of the most common sources of Kubernetes pain. The failure modes:


- **Liveness probe too aggressive.** The liveness probe fails for any transient issue, and the container is killed and restarted repeatedly. The workload never stabilizes.
- **Readiness probe missing.** Traffic flows to a container that is not yet ready (during startup, or during a transient outage). Users see errors that disappear when the container "catches up."
- **No startup probe with slow startup.** The liveness probe kills the container during initialization because the workload hasn't finished starting up. The workload never gets to a stable state.
- **Probe checks the wrong thing.** The liveness probe is a TCP check on port 8080, which succeeds even if the application has deadlocked. The probe is technically passing while the workload is technically broken.


The discipline is to think about each probe deliberately. What state am I trying to detect? Is detecting that state worth the cost (restart for liveness, traffic removal for readiness, delay for startup)? Is the probe actually checking that state, or is it checking a proxy that doesn't catch the real failure?


A well-configured probe set, for a typical HTTP service:


```
startupProbe:
  httpGet:
    path: /health/ready
    port: 8080
  failureThreshold: 30
  periodSeconds: 2

readinessProbe:
  httpGet:
    path: /health/ready
    port: 8080
  periodSeconds: 5
  failureThreshold: 3

livenessProbe:
  httpGet:
    path: /health/live
    port: 8080
  periodSeconds: 10
  failureThreshold: 5
  initialDelaySeconds: 30
```


Note that `/health/ready` and `/health/live` are different endpoints in the application. The application chooses what each means. `/health/ready` returns 200 when the application can serve traffic (database connection alive, dependencies reachable). `/health/live` returns 200 when the process is not in a state that requires a restart (no deadlocks, no fatal errors). The application's authors choose the semantics; the probe's job is to query.


## 5.7 Disruption Controls


Pods can be terminated for many reasons: node failure, voluntary disruption (drain for maintenance), eviction under resource pressure, rollout. Workloads that care about availability need to express what disruption they tolerate.


### PodDisruptionBudget


A PodDisruptionBudget (PDB) constrains how many Pods of a workload can be disrupted simultaneously by voluntary disruptions. A PDB with `minAvailable: 2` says "no voluntary disruption should leave fewer than 2 Pods of this workload available."


```
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: api-pdb
spec:
  minAvailable: 2
  selector:
    matchLabels:
      app: api
```


A PDB does not prevent involuntary disruption (node crashes, hardware failures). It constrains the voluntary disruptions that the platform team can initiate (`kubectl drain`, cluster autoscaler removals, cluster upgrades). The PDB is the workload owner's way of telling the platform team, "respect this minimum during maintenance."


### Pod Anti-Affinity


Pod anti-affinity rules tell the scheduler to spread Pods across failure domains (nodes, zones, regions). A typical pattern: "schedule each Pod of this workload on a different node, so a single node failure doesn't take out all replicas":


```
spec:
  affinity:
    podAntiAffinity:
      requiredDuringSchedulingIgnoredDuringExecution:
        - labelSelector:
            matchLabels:
              app: api
          topologyKey: kubernetes.io/hostname
```


`requiredDuringSchedulingIgnoredDuringExecution` makes the constraint hard at scheduling time but doesn't enforce it once Pods are running (so if the cluster shrinks below the constraint, existing Pods stay). The alternative, `preferredDuringScheduling`, makes the constraint soft.


For zone-spreading, change `topologyKey` to `topology.kubernetes.io/zone`. For regional spreading, use `topology.kubernetes.io/region`.


### Topology Spread Constraints


A newer, more expressive alternative to anti-affinity is `topologySpreadConstraints`, which lets you say "spread Pods evenly across these topology domains, with this maximum imbalance." It is the recommended approach for spreading in modern Kubernetes:


```
spec:
  topologySpreadConstraints:
    - maxSkew: 1
      topologyKey: topology.kubernetes.io/zone
      whenUnsatisfiable: ScheduleAnyway
      labelSelector:
        matchLabels:
          app: api
```


This says: across zones, the difference between the most-loaded zone and the least-loaded zone (counted in Pods matching the selector) should be at most 1. If the constraint cannot be satisfied, schedule anyway rather than block scheduling.


## 5.8 Workflow #2: A Production-Grade Kubernetes Deployment


This chapter binds Workflow #2: a Kubernetes deployment with resource limits, three probes, anti-affinity, and a PDB. Here is the manifest, with annotations explaining each section:


```
apiVersion: apps/v1
kind: Deployment
metadata:
  name: url-shortener-api
  labels:
    app: url-shortener-api
    component: api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: url-shortener-api
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  template:
    metadata:
      labels:
        app: url-shortener-api
        component: api
    spec:
      serviceAccountName: url-shortener-api
      terminationGracePeriodSeconds: 60
      securityContext:
        runAsNonRoot: true
        runAsUser: 10001
        runAsGroup: 10001
        fsGroup: 10001
        seccompProfile:
          type: RuntimeDefault
      topologySpreadConstraints:
        - maxSkew: 1
          topologyKey: kubernetes.io/hostname
          whenUnsatisfiable: ScheduleAnyway
          labelSelector:
            matchLabels:
              app: url-shortener-api
        - maxSkew: 1
          topologyKey: topology.kubernetes.io/zone
          whenUnsatisfiable: ScheduleAnyway
          labelSelector:
            matchLabels:
              app: url-shortener-api
      containers:
        - name: api
          image: registry.currents.internal/url-shortener-api:1.4.2
          imagePullPolicy: IfNotPresent
          ports:
            - name: http
              containerPort: 8080
          env:
            - name: LOG_LEVEL
              value: info
            - name: DATABASE_URL
              valueFrom:
                secretKeyRef:
                  name: url-shortener-db
                  key: connection-string
            - name: OTEL_EXPORTER_OTLP_ENDPOINT
              value: http://otel-collector.observability.svc:4317
            - name: OTEL_SERVICE_NAME
              value: url-shortener-api
          resources:
            requests:
              cpu: 250m
              memory: 256Mi
            limits:
              cpu: 1000m
              memory: 256Mi
          startupProbe:
            httpGet:
              path: /health/ready
              port: http
            failureThreshold: 30
            periodSeconds: 2
          readinessProbe:
            httpGet:
              path: /health/ready
              port: http
            periodSeconds: 5
            failureThreshold: 3
          livenessProbe:
            httpGet:
              path: /health/live
              port: http
            periodSeconds: 10
            failureThreshold: 5
          lifecycle:
            preStop:
              httpGet:
                path: /shutdown
                port: http
            # Why httpGet, not `exec: sleep 5`: the production image here is
            # distroless (no /bin/sh, no sleep). An exec hook would fail silently.
            # The application's /shutdown endpoint returns 200 after marking
            # itself unready (so the Service stops sending new traffic) and
            # draining in-flight requests; terminationGracePeriodSeconds: 60
            # above gives it the window.
          securityContext:
            allowPrivilegeEscalation: false
            readOnlyRootFilesystem: true
            capabilities:
              drop: ["ALL"]
          volumeMounts:
            - name: tmp
              mountPath: /tmp
      volumes:
        - name: tmp
          emptyDir: {}
---
apiVersion: v1
kind: Service
metadata:
  name: url-shortener-api
  labels:
    app: url-shortener-api
spec:
  type: ClusterIP
  selector:
    app: url-shortener-api
  ports:
    - name: http
      port: 80
      targetPort: http
---
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: url-shortener-api-pdb
spec:
  minAvailable: 2
  selector:
    matchLabels:
      app: url-shortener-api
```


Walking through what makes this production-grade:


**Replica count and update strategy.** Three replicas with `maxSurge: 1, maxUnavailable: 0` means rollouts add a new Pod before terminating an old one, never dropping below the steady-state replica count. The PDB then prevents drain operations from dropping below 2 available.


**Security context.** The Pod runs as a non-root user (10001), with a seccomp profile, with `allowPrivilegeEscalation: false`, with a read-only root filesystem, and with all capabilities dropped. This is the Pod Security Standards "restricted" profile.


**Topology spread.** The Pod template spreads across hostnames (so no two replicas land on the same node) and across zones (so the workload survives a zone failure). The `whenUnsatisfiable: ScheduleAnyway` is forgiving: if perfect spreading isn't possible, Pods are scheduled anyway.


**Resource model.** Memory is Guaranteed (request equals limit) to avoid surprises. CPU is Burstable (request 250m, limit 1000m) to allow latency-sensitive bursts without over-allocating capacity.


**Probes.** Startup probe gives the application up to 60 seconds to start (30 failures at 2-second intervals). Readiness probe is aggressive (15-second threshold) to remove unhealthy Pods from traffic quickly. Liveness probe is more forgiving (50-second threshold) and uses a different endpoint that detects only catastrophic failure.


**Pre-stop hook.** The `preStop` lifecycle hook calls `httpGet /shutdown` against the container's HTTP endpoint before the SIGTERM. The application's `/shutdown` handler marks itself unready (so the Service stops sending it new traffic) and drains in-flight requests; the `terminationGracePeriodSeconds: 60` above gives that drain window. We use `httpGet` instead of an `exec` sleep because the platform's standard image is distroless — there is no `/bin/sh` or `sleep` to invoke — so an exec hook would silently fail. Without a working preStop, in-flight requests get cut off during rolling updates.


**Service.** A ClusterIP service exposes the workload to other in-cluster clients. External access would come through an Ingress, not shown here.


**PDB.** The PDB ensures that during voluntary disruptions (node drains, cluster upgrades) at least 2 Pods remain available.


A platform engineer reviewing this manifest at Currents would approve it. A platform engineer reviewing a manifest without these elements would either send it back or, if the team has paved-road templates, push the team toward the template that produces these elements automatically.


## 5.9 Exercises


### Concept Check


**Q1.** Explain the reconciliation loop pattern in your own words. Then give two examples of Kubernetes resources that are managed by reconciliation loops.


Hint
The pattern is more important than any specific resource.


**Answer:** The reconciliation loop is a control pattern in which a controller continuously compares the desired state of a resource (declared by the user or by another controller) with the actual state of the world (observed in the cluster), then takes actions to drive the actual state toward the desired state. The loop is level-triggered: it works from the current state, not from a stream of events. If the controller crashes and restarts, it observes the current state on resume and continues.


Two examples of Kubernetes resources managed by reconciliation loops:


1. **Deployment.** The Deployment controller observes Deployment objects and reconciles them to ReplicaSets. Desired state: a ReplicaSet with the spec described by the Deployment, at the desired replica count. Actual state: the existing ReplicaSets (if any). Action: create a new ReplicaSet on template change; scale the new ReplicaSet up while scaling the old down to perform rolling updates. The Deployment controller does not directly manage Pods; that is the ReplicaSet controller's job. The composition of two reconciliation loops produces rolling updates.


2. **Pod scheduling.** The scheduler observes unscheduled Pods (Pods without a `nodeName` assignment). Desired state: each unscheduled Pod has a node assigned that satisfies its constraints (resources, affinity, tolerations, etc.). Actual state: Pods are unscheduled. Action: pick a feasible node for each Pod using the scheduling algorithm and update the Pod's `spec.nodeName`. The kubelet on that node then sees the assignment and reconciles to running containers.


The pattern is the same in each case: observe desired and actual, drive toward desired. The same pattern extends to Custom Resource Definitions and Operators (Chapter 6), where platform teams define their own reconciliation targets and write their own controllers.


---


**Q2.** A workload has resource requests `cpu: 500m, memory: 1Gi` and limits `cpu: 1000m, memory: 1Gi`. What QoS class is this Pod, and what happens if the workload tries to allocate 2 GiB of memory?


Hint
Match the requests-vs-limits pattern to the QoS class definition. Then trace what the kernel does at the memory limit.


**Answer:** The Pod is **Burstable**. The classification rule: Guaranteed requires every container to have requests equal to limits for both CPU and memory; this Pod has CPU request 500m and CPU limit 1000m, so they are not equal. Burstable requires at least one container to have a request set, with the requests-vs-limits relationship not meeting the Guaranteed criteria. This Pod has both CPU and memory requests set but does not meet Guaranteed because of CPU. So Burstable.


What happens when the workload tries to allocate 2 GiB of memory: the kernel will not let the cgroup exceed its memory limit of 1 GiB. As the workload approaches the limit, the kernel attempts to reclaim memory (write dirty pages back, drop page cache). When an allocation request would push the cgroup above 1 GiB, the kernel triggers the OOM killer scoped to the cgroup. The OOM killer picks a process inside the container and terminates it with SIGKILL. The Pod's restart policy then decides what to do; for a Deployment, the kubelet restarts the container.


The behavioral consequence is OOMKilled. The user sees `kubectl get pods` show the Pod as having a recent restart, and `kubectl describe pod` shows the reason "OOMKilled" in the last termination state. The cure depends on the cause: increase the memory limit (if the workload's actual need is higher than 1 GiB), reduce memory use (if the workload is leaking or inefficient), or split the workload (if a single Pod legitimately needs to grow large).


A subtle point: the Pod's memory request equals its memory limit (both 1 GiB), so the Pod is Burstable but its memory class is effectively Guaranteed at the memory dimension. Under cluster-level memory pressure, the kernel preferentially preserves Pods with higher memory guarantees. This Pod, with a memory request of 1 GiB, will be preserved over a BestEffort Pod with no memory request, even though the Pod's overall QoS class is Burstable.


---


**Q3.** Distinguish liveness, readiness, and startup probes. For a slow-starting Java service that takes 90 seconds to warm up, then handles HTTP traffic, and occasionally suffers a temporary database outage, design the three probes.


Hint
What state is each probe detecting? What action follows each failure?


**Answer:** **Liveness probe** detects state that a restart will fix: deadlocks, fatal errors, conditions that the workload cannot recover from in place. Failing liveness causes the kubelet to restart the container.


**Readiness probe** detects state that should temporarily remove the container from traffic: a database connection drop, a dependency outage, a transient unhealthy state. Failing readiness removes the container's endpoints from Services; the container is not restarted, just paused from traffic. When readiness recovers, traffic flows back.


**Startup probe** detects whether the container has finished starting up. Until startup succeeds, the kubelet does not run liveness or readiness probes (they would fire prematurely during initialization). After startup succeeds once, startup is no longer evaluated.


For a slow-starting Java service that takes 90 seconds to warm up, the three probes:


```
startupProbe:
  httpGet:
    path: /health/ready
    port: 8080
  failureThreshold: 60
  periodSeconds: 2
  # gives the container 120 seconds to start; longer than 90s budget
```


Startup is generous: 60 failures at 2-second intervals (120 seconds total) before declaring startup failed. This accommodates the 90-second warm-up with margin. The probe checks `/health/ready` because once the service is ready to serve traffic, it has also finished starting up.


```
readinessProbe:
  httpGet:
    path: /health/ready
    port: 8080
  periodSeconds: 5
  failureThreshold: 3
  # 15 seconds of unreadiness before traffic is removed
```


Readiness is aggressive enough to react to transient outages within a few seconds. `/health/ready` should return 200 when the service can handle requests (warm-up complete, database connection alive, dependencies reachable). When the database goes down, `/health/ready` returns 5xx, three failures over 15 seconds remove the container from traffic. When the database recovers, readiness recovers and traffic flows back.


```
livenessProbe:
  httpGet:
    path: /health/live
    port: 8080
  periodSeconds: 10
  failureThreshold: 5
  # 50 seconds before declaring the container dead
```


Liveness is conservative: 50 seconds before a restart. `/health/live` is a different endpoint that returns 200 unless the process is in a state that a restart will fix. A database outage should not fail liveness (a restart doesn't fix it; the database is the problem). A deadlock in the application's worker pool should fail liveness (a restart resets the pool).


The key discipline: `/health/ready` and `/health/live` are different endpoints. The application's authors choose what each returns. The temptation to wire both to the same handler is the source of most probe-misconfiguration incidents. A database outage should fail readiness but not liveness; the two endpoints make that possible.


---


**Q4.** Explain why a Pod's IP changes when the Pod is recreated. What design pattern does Kubernetes provide to make this acceptable to applications?


Hint
Pods are not persistent; what provides stable identity?


**Answer:** When a Pod is recreated (by a Deployment scaling, by a node failure, by an upgrade), the new Pod is a fundamentally new object. It is scheduled on (possibly) a different node, given a new IP from that node's allocated CIDR, and has its own lifecycle. The new Pod shares the workload's identity (the Deployment's selector matches both old and new) but it is not a continuation of the old Pod. There is no mechanism to preserve the old Pod's IP for the new Pod because Pod IPs are tied to the network namespace on the specific node where the Pod is running, and that namespace ceases to exist when the Pod terminates.


This impermanence is deliberate. Pods being interchangeable lets the cluster freely move, recreate, and scale workloads. If Pod IPs were permanent, Kubernetes would have to coordinate IP preservation across nodes, persist IPs across Pod restarts, and handle the network-routing complexity of stale IPs. The cost would be enormous and the value would be small for most workloads.


The design pattern Kubernetes provides to make Pod impermanence acceptable to applications is the **Service**. A Service is a stable virtual IP (the ClusterIP) and a stable DNS name (`&#x3C;service-name>.&#x3C;namespace>.svc.cluster.local`) that selects Pods by label. The Service itself does not change when Pods change. Clients connect to the Service IP/DNS; kube-proxy or the CNI load-balances connections across the currently-matched Pods.


The composition: workloads can be impermanent because they are addressed through a persistent intermediary. The application code uses the Service's DNS name, never the Pod IP. When Pods come and go, the application code doesn't care; it keeps using the Service name, and the routing layer handles the rest.


For workloads that need stable per-Pod identity (databases, leader-elected systems), StatefulSets exist. A StatefulSet gives each Pod a stable name (`db-0`, `db-1`, `db-2`) and a stable DNS name (`db-0.db-headless.namespace.svc.cluster.local`). The Pod's IP still changes across recreations, but the DNS name follows the Pod through restarts. For workloads that need stable per-Pod addressing, this is the answer.


The deeper pattern is "indirection at the addressing layer." Pods are addressed through Services or through stable DNS names, never directly by IP. This is how Kubernetes makes the impermanence of Pods tolerable to the applications running on it.


---


**Q5.** A junior engineer sets `resources.requests.cpu: 4000m, resources.limits.cpu: 4000m` on a workload, then notices the Pod is stuck in Pending. What happened? What are the possible fixes?


Hint
The scheduler uses requests to decide which node can host the Pod.


**Answer:** The Pod is stuck in Pending because the scheduler cannot find a node with 4000m (four cores) of CPU available. CPU requests are about scheduling: the scheduler looks for a node whose allocatable CPU minus all currently-requested CPU is at least 4000m. If no node meets that criterion, the Pod cannot be scheduled, and it remains Pending until either the criterion becomes satisfiable (a node frees up resources) or the request is reduced.


The diagnostic command is `kubectl describe pod &#x3C;pod>`, which shows the scheduling events. A typical message is:


```
Warning  FailedScheduling  10s  default-scheduler  0/8 nodes are available:
  3 Insufficient cpu, 5 node(s) didn't match Pod's node affinity/selector.
```


This says: of 8 nodes, 3 don't have enough CPU available for the Pod's request; 5 are filtered out by some other constraint (node selector, taints, affinity rules).


The possible fixes:


**1. Reduce the request.** If the workload doesn't actually need 4 cores guaranteed, lower the request. Maybe `cpu: 1000m, limits: 4000m` is more appropriate (Burstable, can use up to 4 cores when available, but only guaranteed 1 core). This is the most common fix.


**2. Add capacity to the cluster.** If the workload genuinely needs 4 guaranteed cores, the cluster needs a node with at least 4 cores of allocatable capacity that isn't already requested. Add a node, or wait for an existing node to free up resources.


**3. Use larger instance types.** If the cluster's nodes are 4-core instances, and each node is reserving overhead for system components (kubelet, container runtime, system daemons), a 4-core request may exceed the allocatable on every node. Moving to 8-core or larger instance types would give nodes that can accommodate the request.


**4. Evict another workload.** If a lower-priority workload is using capacity that this workload needs, evict the lower-priority workload to make room. Kubernetes priority classes and preemption support this pattern: a higher-priority Pod can preempt a lower-priority Pod.


**5. Reconsider the workload design.** A workload that needs 4 guaranteed cores in a single Pod is unusual. Most applications can split into smaller Pods that scale horizontally. If the workload is a monolith that genuinely needs a single large Pod, the cluster's node sizing and capacity planning has to accommodate that requirement.


The general principle: requests are scheduling decisions, and the scheduler respects them strictly. A request that no node can satisfy means the workload won't be scheduled. The platform team's job is to ensure (a) the workload's request reflects its actual need, not an inflated number, and (b) the cluster's node sizes can accommodate the realistic requests in the org's workload mix. Both sides of this matter; tuning either alone produces a bad outcome.


### Application Problems


**Q1.** Sam Reyes at Currents is reviewing a Deployment manifest submitted by a stream-aligned team. The manifest has 5 replicas, no resource limits, a single liveness probe with `initialDelaySeconds: 5`, no readiness probe, no anti-affinity, no PDB. Identify five concrete issues and propose fixes for each.


Hint
Each missing element from §5.8 corresponds to a specific failure mode.


**Answer:** Five concrete issues:


**1. No resource limits.** Without limits, the workload can consume the entire node's resources, starving other workloads. Without limits, the Pod is in the BestEffort QoS class (assuming no requests are set either) or Burstable with no upper bound. Under cluster pressure, the workload may be evicted unpredictably. Fix: set explicit `resources.requests` and `resources.limits` for both CPU and memory. Based on the workload's profile, something like `requests: {cpu: 200m, memory: 256Mi}, limits: {cpu: 1000m, memory: 256Mi}` would be a reasonable starting point.


**2. Liveness probe with `initialDelaySeconds: 5` is too aggressive for any non-trivial workload.** Five seconds is rarely enough time for an application to fully start. The probe will fire during startup and likely kill the container before it is ready, producing a CrashLoopBackOff that has nothing to do with application bugs. Fix: replace the `initialDelaySeconds` approach with a proper startup probe that allows enough time for initialization (say, 60-120 seconds total), and have the liveness probe run only after startup succeeds.


**3. No readiness probe.** Traffic flows to Pods as soon as they are running, even if the application is not yet ready to handle requests. Users see errors during startup. During transient outages (database disconnection, dependency degradation), traffic continues to flow to the unhealthy Pod. Fix: add a readiness probe that checks the application's actual readiness state (a `/health/ready` endpoint that checks dependencies).


**4. No anti-affinity or topology spread.** Kubernetes' scheduler may put all 5 replicas on the same node or in the same zone. A single node failure or zone outage takes out the entire workload. Fix: add topology spread constraints across hostnames and zones, as in the Workflow #2 manifest. With 5 replicas across 3 zones, a single zone failure leaves at least 3 Pods running.


**5. No PodDisruptionBudget.** During cluster maintenance (node drains, upgrades), the cluster has no constraint on how many of the workload's Pods can be disrupted simultaneously. A node drain that empties two nodes simultaneously could remove 4 out of 5 Pods, leaving the workload severely degraded for the duration. Fix: add a PDB with `minAvailable: 3` or `maxUnavailable: 2`. The platform team's drain operations will respect this constraint.


Sam's review feedback to the team should be specific about each issue, point to the platform's paved-road template that addresses all five, and offer a 30-minute walkthrough to help the team apply the template. The discipline is to make the right path the easiest path: a paved-road template with these elements pre-configured is faster for the team than fixing each issue individually.


---


**Q2.** Design a complete set of Kubernetes manifests for the Thread B URL shortener, deployed on Kubernetes with: 3 replicas of the API service, Postgres as a StatefulSet, Redis as a Deployment. Include Services for each, and PDBs for the API and Postgres. Highlight the differences from the Docker Compose version in Chapter 4 (which itself replaced the bare-metal-VM deployment from Chapter 3's prelude).


Hint
The translation from Docker Compose to Kubernetes is mostly mechanical, but specific patterns (StatefulSet for Postgres, secrets management, service discovery) need attention.


**Answer:** The full manifest set:


```
# Namespace
apiVersion: v1
kind: Namespace
metadata:
  name: url-shortener
---
# Secret for the database password (in production, managed via Vault / External Secrets)
apiVersion: v1
kind: Secret
metadata:
  name: db-credentials
  namespace: url-shortener
type: Opaque
stringData:
  password: changeme-real-password-from-secret-store
---
# Postgres StatefulSet
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: db
  namespace: url-shortener
spec:
  serviceName: db-headless
  replicas: 1
  selector:
    matchLabels:
      app: db
  template:
    metadata:
      labels:
        app: db
    spec:
      securityContext:
        runAsNonRoot: true
        runAsUser: 999
        fsGroup: 999
      containers:
        - name: postgres
          image: postgres:16
          ports:
            - name: postgres
              containerPort: 5432
          env:
            - name: POSTGRES_USER
              value: shortener
            - name: POSTGRES_DB
              value: shortener
            - name: POSTGRES_PASSWORD
              valueFrom:
                secretKeyRef:
                  name: db-credentials
                  key: password
            - name: PGDATA
              value: /var/lib/postgresql/data/pgdata
          resources:
            requests:
              cpu: 500m
              memory: 1Gi
            limits:
              cpu: 2000m
              memory: 1Gi
          volumeMounts:
            - name: data
              mountPath: /var/lib/postgresql/data
          readinessProbe:
            exec:
              command: ["pg_isready", "-U", "shortener"]
            periodSeconds: 5
          livenessProbe:
            exec:
              command: ["pg_isready", "-U", "shortener"]
            periodSeconds: 30
            failureThreshold: 6
  volumeClaimTemplates:
    - metadata:
        name: data
      spec:
        accessModes: ["ReadWriteOnce"]
        resources:
          requests:
            storage: 10Gi
---
# Headless Service for the StatefulSet
apiVersion: v1
kind: Service
metadata:
  name: db-headless
  namespace: url-shortener
spec:
  clusterIP: None
  selector:
    app: db
  ports:
    - name: postgres
      port: 5432
---
# ClusterIP Service for clients to use
apiVersion: v1
kind: Service
metadata:
  name: db
  namespace: url-shortener
spec:
  selector:
    app: db
  ports:
    - name: postgres
      port: 5432
---
# PDB for Postgres (single replica, but expresses the contract)
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: db-pdb
  namespace: url-shortener
spec:
  minAvailable: 1
  selector:
    matchLabels:
      app: db
---
# Redis Deployment
apiVersion: apps/v1
kind: Deployment
metadata:
  name: cache
  namespace: url-shortener
spec:
  replicas: 1
  selector:
    matchLabels:
      app: cache
  template:
    metadata:
      labels:
        app: cache
    spec:
      securityContext:
        runAsNonRoot: true
        runAsUser: 999
      containers:
        - name: redis
          image: redis:7-alpine
          args: ["redis-server", "--save", "", "--appendonly", "no"]
          ports:
            - name: redis
              containerPort: 6379
          resources:
            requests:
              cpu: 100m
              memory: 128Mi
            limits:
              cpu: 500m
              memory: 128Mi
          readinessProbe:
            exec:
              command: ["redis-cli", "ping"]
            periodSeconds: 5
          livenessProbe:
            exec:
              command: ["redis-cli", "ping"]
            periodSeconds: 10
---
apiVersion: v1
kind: Service
metadata:
  name: cache
  namespace: url-shortener
spec:
  selector:
    app: cache
  ports:
    - name: redis
      port: 6379
---
# API Deployment
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
  namespace: url-shortener
spec:
  replicas: 3
  selector:
    matchLabels:
      app: api
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  template:
    metadata:
      labels:
        app: api
    spec:
      securityContext:
        runAsNonRoot: true
        runAsUser: 10001
        fsGroup: 10001
        seccompProfile:
          type: RuntimeDefault
      topologySpreadConstraints:
        - maxSkew: 1
          topologyKey: kubernetes.io/hostname
          whenUnsatisfiable: ScheduleAnyway
          labelSelector:
            matchLabels:
              app: api
      containers:
        - name: api
          image: registry.currents.internal/url-shortener-api:1.4.2
          ports:
            - name: http
              containerPort: 8080
          env:
            - name: DATABASE_URL
              value: postgres://shortener:$(DB_PASSWORD)@db:5432/shortener
            - name: DB_PASSWORD
              valueFrom:
                secretKeyRef:
                  name: db-credentials
                  key: password
            - name: REDIS_URL
              value: redis://cache:6379
          resources:
            requests:
              cpu: 250m
              memory: 256Mi
            limits:
              cpu: 1000m
              memory: 256Mi
          startupProbe:
            httpGet:
              path: /health/ready
              port: http
            failureThreshold: 30
            periodSeconds: 2
          readinessProbe:
            httpGet:
              path: /health/ready
              port: http
            periodSeconds: 5
          livenessProbe:
            httpGet:
              path: /health/live
              port: http
            periodSeconds: 10
          securityContext:
            allowPrivilegeEscalation: false
            readOnlyRootFilesystem: true
            capabilities:
              drop: ["ALL"]
---
apiVersion: v1
kind: Service
metadata:
  name: api
  namespace: url-shortener
spec:
  selector:
    app: api
  ports:
    - name: http
      port: 80
      targetPort: http
---
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: api-pdb
  namespace: url-shortener
spec:
  minAvailable: 2
  selector:
    matchLabels:
      app: api
```


Differences from the Docker Compose version in Chapter 4:


**1. Postgres becomes a StatefulSet.** Docker Compose treated Postgres as a single container with a named volume. Kubernetes uses a StatefulSet to give Postgres a stable name (`db-0`) and a per-Pod persistent volume (claimed via the `volumeClaimTemplates`). The stable name matters because a Postgres restart with a different name would be a different database.


**2. Secrets become Kubernetes Secrets.** Docker Compose used inline environment variables. Kubernetes uses a Secret resource. In production, this Secret would not be hand-written; it would be managed by an External Secrets Operator pulling from Vault or a cloud secrets manager (Chapter 17).


**3. Service discovery becomes DNS-based.** Docker Compose used the service name as a hostname within the compose network. Kubernetes does the same, with DNS names like `db.url-shortener.svc.cluster.local` (or just `db` when in the same namespace).


**4. Health checks become probes.** Docker Compose's `healthcheck` becomes the Kubernetes probe model, with the additional distinction between liveness, readiness, and startup.


**5. Resource limits and security context are explicit.** Docker Compose has no requests/limits model; Kubernetes makes them explicit. Security context (non-root, dropped capabilities, read-only root filesystem) is part of the Pod spec.


**6. Multi-replica patterns require more configuration.** Docker Compose's `replicas` (in swarm mode) is a count; Kubernetes' Deployment is a count plus topology spread plus a PDB plus an update strategy. The complexity reflects the production-readiness gap between local development and a real cluster.


**7. The PDBs are a Kubernetes-specific addition.** Docker Compose has no equivalent. The PDB expresses the workload's availability contract to the cluster's maintenance operations.


The translation is mostly mechanical, but the additions (StatefulSet for stateful workloads, security context, probes with proper semantics, topology spread, PDBs) are what make a production-grade Kubernetes deployment different from a copy of the Docker Compose file.


**Thread C callout — and why this Q2 is partly Lie #1 in action.** The Q2 walkthrough produced something on the order of 280 lines of YAML to run a URL shortener that, in Chapter 3's prelude, was a Python file plus a `systemd` unit on a single VM (~50 lines total) and, in Chapter 4's Docker Compose sidebar, was a 50-line `compose.yaml`. For a service handling 100 requests per minute — the URL shortener's actual scale in any reasonable hypothetical — the Kubernetes version is exactly Lie #1 from Chapter 1 in action: an LLM-or-platform-engineer reflex to reach for Kubernetes when the workload doesn't need it. The Kubernetes treatment in this chapter exists as a pedagogical comparison so that the reader can see what production-grade Kubernetes manifests *look like*, not as a recommendation that this particular workload belongs on Kubernetes. Chapter 27 places the same URL shortener on AWS Lambda and Cloudflare Workers, and §27.4's five-model comparison table makes the cost-and-operational trade-offs explicit. For 100 RPM the right answer is almost certainly serverless or a managed PaaS; the right answer is *not* the manifest above. Recognizing when you're shipping Lie #1 is the discipline this chapter wants to install.


---


**Q3.** A workload is observed to be CPU-throttled in production, with `nr_throttled` rising rapidly relative to `nr_periods` in its cgroup stats. The workload's resource spec is `requests: {cpu: 500m}, limits: {cpu: 1000m}`. Walk through the diagnosis and fix.


Hint
Throttling means the cgroup's CPU quota is being exhausted. Multiple causes are possible.


**Answer:** The diagnosis walk-through:


**Step 1: Confirm the throttling is real.** Read `/sys/fs/cgroup/.../cpu.stat` for the container's cgroup, or check Kubernetes' container_cpu_cfs_throttled_periods_total metric (exposed by the kubelet via cAdvisor). Ratio of throttled periods to total periods over 1 indicates throttling is occurring most periods. The user's report of "rising rapidly" suggests this is happening.


**Step 2: Confirm the workload is actually trying to use more than its limit.** Look at the container's CPU usage. If the container is using close to 1000m (its limit) consistently, then it's being throttled because it's at the limit. If the container is using much less than 1000m and still being throttled, something more interesting is going on (see step 5).


**Step 3: Examine the application's CPU usage pattern.** Is the workload steadily using 1000m, or is it bursty? Bursty workloads (a service that mostly idles but does heavy work for short windows) can hit throttling during bursts even if their average usage is far below the limit. The CFS bandwidth control enforces the quota over each 100ms window; a workload that wants to use 4 CPUs for 20ms is throttled to 100ms (its quota) over the next 100ms window. The user observes the throttling without seeing high average CPU usage.


**Step 4: Decide whether the workload's actual need is higher than its limit.** If yes, raise the limit. The workload was sized incorrectly. Move from `limits: {cpu: 1000m}` to something matching the actual need, perhaps `limits: {cpu: 2000m}` or `limits: {cpu: 4000m}`. Coordinate with the team to confirm the request should also rise (so the workload is scheduled on nodes with enough capacity).


If the workload's actual *average* need is at or below the limit but it bursts, the situation is more nuanced. Options:


- **Raise the limit to accommodate bursts.** This costs nothing if the cluster has spare CPU when bursts happen.
- **Increase the CFS period** (a node-level kernel sysctl, `cpu.cfs_period_us`), which changes the time window over which the quota is enforced. Larger windows are more forgiving of bursts. This is a node-level change and affects all containers on the node.
- **Disable CPU CFS quota for specific workloads.** A workload assigned to the Guaranteed QoS class with `cpuManagerPolicy: static` pins entire CPUs to the workload, bypassing the CFS bandwidth control entirely. This is appropriate for latency-sensitive workloads but uses CPUs less efficiently.


**Step 5: A subtler cause: kernel CFS quirks.** In some Linux kernels (before 5.4 and intermittently after), the CFS bandwidth control has bugs that cause throttling even when the workload is using far less than its quota. The classic symptom is throttling occurring when `nr_throttled` rises but the workload's actual CPU usage is well below the limit. The fix is to upgrade to a recent kernel (most distributions have the fixes by 2026) or to apply the workaround of disabling CFS quota for the affected workload.


**Step 6: Reconsider the application's design.** A workload that hits throttling reliably may have an architectural issue: too much per-request work, missing concurrency, blocking IO that pegs the CPU. Profile the application. The CFS throttling may be a symptom of a fixable application-level problem.


The fix, in summary:


1. Raise the CPU limit to match the workload's actual need (after confirming the need is real).
2. If the workload is bursty and the limit is correct on average, consider raising the limit anyway to accommodate bursts (cheap if the cluster has spare capacity).
3. For latency-sensitive workloads where throttling is observable in user-perceived latency, consider Guaranteed QoS with CPU pinning.
4. Confirm the kernel is recent enough not to have known CFS bandwidth bugs.
5. If none of the above apply, profile the application; the throttling may be a symptom of an application-level performance issue worth fixing directly.


The platform team's reusable lesson from this incident: provide guidelines for resource sizing that distinguish steady-state from bursty workloads, and provide a paved-road option for latency-sensitive workloads (Guaranteed QoS with CPU pinning) so teams don't have to discover this on their own.


### Think Deeper


**Q1.** Argue either side: "Kubernetes is the operating system of the cloud, and engineers should think of it that way." Be specific about what 'operating system' means in this analogy.


**Discussion:** The case for: Kubernetes provides a stable abstraction over heterogeneous hardware, just as a traditional operating system does. It manages process lifecycle (Pods), resource allocation (the resource model), inter-process communication (Services, the network plane), naming (DNS, labels), and storage (PersistentVolumes). It has a syscall-like API (the Kubernetes API) that workloads and tools target. Different vendors implement the underlying substrate (GKE, EKS, AKS, on-prem) but the API is stable, in the same way that Linux on different hardware presents the same syscall interface.


Engineers who think of Kubernetes as an operating system tend to:


- Use stable Kubernetes APIs rather than vendor-specific extensions where possible.
- Write workloads that assume the operating-system model (the workload is impermanent, addresses things by name not by IP, expects the OS to manage resources).
- Build tools that integrate at the API layer rather than at the substrate layer.


The case against: the operating-system analogy is misleading in important ways. Kubernetes is not really managing one machine; it is orchestrating many. The control plane has its own consistency properties (etcd, leader election, the watch protocol) that real operating systems do not. Resource management is more conservative than a real OS (the scheduler is global; a real OS scheduler is local). The failure modes are different: a Kubernetes cluster has partitions, lost messages, and inconsistent observations that a single-host OS doesn't.


The analogy can also produce wrong intuitions. Engineers who think Kubernetes is "just an OS" sometimes write workloads that assume strong consistency, that depend on Pod IPs being stable across operations, or that don't handle the operational realities of a distributed system (network partitions, sudden Pod death, eventual consistency between watchers and reality). Real production workloads have to engage the distributed-system properties, not just the OS-like surface.


The most useful version of the analogy: Kubernetes is an OS-like abstraction over distributed infrastructure, and it succeeds because the abstraction is useful for most workloads. Engineers should treat it as an OS for the workloads where the abstraction holds and engage the distributed-system properties when the abstraction leaks. The skill is knowing which mode applies for which workload.


---


**Q2.** Predict what Kubernetes looks like in 2030. Will it still be central? Will it have been displaced? Will it have evolved into something different?


**Discussion:** Kubernetes is highly likely to still be central in 2030, but its role will have shifted.


The base infrastructure (etcd, the API server, controllers, kubelet) is unlikely to change radically. The API surface is the asset; the implementation can evolve. Etcd may be replaced with a different consistent store, controllers may be more standardized, but the API surface (Pods, Services, Deployments, Custom Resources) will look recognizable.


The user-facing experience is more likely to change. By the end of the decade:


- **Direct Kubernetes manifest authorship will be less common.** Higher-level abstractions (Crossplane control planes, IDP-mediated scaffolders, AI-assisted code generation) will produce manifests rather than have engineers write them by hand. The manifest layer will be increasingly something engineers consume rather than produce.
- **AI agents will manage more of the operational surface** (Chapter 23). Cluster upgrades, resource sizing, anomaly detection, incident response will increasingly be AI-mediated. The platform engineer's role shifts toward supervising agent decisions and handling escalations.
- **The boundary between "Kubernetes" and "the platform" blurs further.** Backstage, Port, Argo CD, Crossplane, and similar tools become so tightly integrated that the experience is "the platform," with Kubernetes being one (large) substrate underneath.


What might displace Kubernetes? Three candidates have been discussed historically and remain unlikely to fully displace it:


- **Serverless / managed PaaS.** For a subset of workloads, fully managed serverless (Lambda, Cloud Run) is simpler than Kubernetes. More workloads may live in this mode, but workloads needing Kubernetes-level control (stateful systems, complex resource constraints, specific networking, regulatory requirements) will keep Kubernetes central.
- **WebAssembly runtimes.** For very lightweight workloads, Wasm has cold-start and isolation advantages. Wasm may have grown into a peer of containers for specific use cases, but it does not replace Kubernetes as the orchestrator; Kubernetes can schedule Wasm workloads via specialized runtimes.
- **Specialized control planes.** Crossplane and other control-plane-as-Kubernetes tools extend Kubernetes rather than replace it. More infrastructure may be managed via Kubernetes APIs (Crossplane-style) rather than directly via cloud APIs, deepening Kubernetes' role rather than displacing it.


The deeper bet: Kubernetes' specific implementation may change, but its position as "the standard distributed orchestrator API" will persist. The pattern is similar to how POSIX persisted long after the specific Unix implementations of the 1970s were replaced; the standard outlived its origin systems.


---


**Q3.** What is the strongest argument that Kubernetes is over-engineered for most workloads?


**Discussion:** The strongest version of the argument:


Most workloads in 2026 are simple HTTP services with modest scale (a few hundred requests per second, a few replicas, no exotic state requirements). For such workloads, Kubernetes provides:


- Orchestration that the workload doesn't actually need (scaling, scheduling decisions that could be hand-configured)
- A control plane (etcd, API server, controllers) that has its own operational burden (upgrades, backups, monitoring)
- A vocabulary (Pods, Services, Deployments, ConfigMaps, Secrets, Ingresses, HPAs, PDBs, NetworkPolicies, etc.) that the engineer has to learn before they can be productive
- Configuration surface (YAML manifests, Helm charts) that is large enough to be a maintenance burden


The same workload could run on a managed PaaS (Google Cloud Run, AWS App Runner) with a fraction of the operational surface. The engineer writes the application, points the PaaS at it, and is done. The PaaS handles scaling, deployment, ingress, observability. The engineer never learns Pods, Services, or Deployments.


The argument is that Kubernetes was designed for the workloads that need its full power (massive scale, complex stateful systems, sophisticated networking) and is now applied universally because of social and ecosystem momentum. The 80% of workloads that don't need Kubernetes-level control pay the cost of Kubernetes-level complexity without receiving Kubernetes-level value.


The proponent's response: Kubernetes' complexity is largely amortized once a platform team is operating it. The marginal workload on an existing Kubernetes cluster has low complexity cost; the platform team has already absorbed the operational burden. For an organization that runs many workloads (even simple ones), the shared platform is cheaper than each workload finding its own PaaS.


The opponent's rebuttal: the amortization argument assumes the platform team's cost is independent of workload count. It isn't. A platform team's complexity grows with the number of workloads it serves, with the diversity of workload patterns, with the policies that have to apply uniformly. A small organization with simple workloads is paying for platform-team capacity it would not otherwise need.


The honest synthesis: Kubernetes is over-engineered for the simplest workloads in the smallest organizations. Below some scale threshold (perhaps 10-15 engineers, 5-10 workloads, no significant stateful or compliance requirements), a managed PaaS is the right answer. Above that threshold, the platform-discipline value Kubernetes enables justifies its complexity. The threshold is contested, but the principle (it depends) is durable.


The deeper point is Chapter 1's: platform engineering, including Kubernetes, has appropriate domains of application. Applying it outside those domains is the mistake Kelsey Hightower's critiques have made publicly visible. Applying it inside those domains is platform-engineering done right. The skill is knowing which side of the threshold a given organization is on.


## Chapter Summary


This chapter introduced Kubernetes through the reconciliation loop, which is the single pattern that the rest of Kubernetes is variations on. Pods, Services, Deployments, ReplicaSets, and other resources are particular reconciliation targets; the pattern composes; the resources are particulars.


We covered the Pod as the smallest schedulable unit (with shared namespaces among containers, no persistence across restarts), the Service as the stable indirection that lets Pods be impermanent, Deployments and ReplicaSets as the layered abstraction that supports rolling updates, and the resource model (requests, limits, QoS classes) that determines scheduling and enforcement.


The probe model (liveness, readiness, startup) is where most Kubernetes pain comes from when configured poorly. The discipline is to think about each probe deliberately: what state am I detecting, and what action follows from failure?


Disruption controls (PodDisruptionBudgets, anti-affinity, topology spread constraints) let workload owners express availability contracts that the platform team's operations respect.


Workflow #2, the production-grade Deployment with PDB, topology spread, three probes, and a hardened security context, is the manifest a serious platform team would approve. The patterns in Workflow #2 are what paved-road templates should produce by default.


Chapter 6 extends Kubernetes beyond its built-in resources. Custom Resource Definitions (CRDs) and Operators let platform teams extend the Kubernetes API with their own reconciliation targets. We will look at Kubernetes alternatives: Nomad, K3s and K0s, AWS ECS, with the honest engagement of Kelsey Hightower's 2024 platform-complexity critique. The chapter is what Workflow #3 binds (a custom Operator with a CRD) and is the bridge to the GitOps material in Chapter 11.

© Socratopia — socratopia.app← PreviousThe Container Ecosystem: Docker, Podman, containerd, BuildKitNext →Beyond Vanilla Kubernetes and the K8s Alternatives•*Workflow #2 is a manifest a serious platform team would approve. Want to diff it against your own paved-road template and see which lines are missing?

Download FreeSocratopia · No reading required · No language barrier