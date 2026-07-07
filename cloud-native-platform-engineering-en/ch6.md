# Chapter 6: Beyond Vanilla Kubernetes and the K8s Alternatives


In late 2023, Kelsey Hightower posted a thread that the Kubernetes community spent the next year arguing about. The thread, paraphrased, said: most teams running Kubernetes do not need Kubernetes. They have absorbed the complexity because it is the default, not because it is the right tool. The thread came from someone who had done as much as anyone to popularize Kubernetes. It was credible precisely because it was not a critic's argument; it was an insider's reckoning.


This chapter is about Kubernetes after the reckoning. We will look at two threads. The first is how Kubernetes extends beyond its built-in resources, via Custom Resource Definitions (CRDs) and Operators, into the substrate that platform teams build on top of. The second is the alternative question: when is Kubernetes not the right substrate, and what are the alternatives? Nomad, K3s and K0s, AWS ECS each occupy a niche. We will treat the alternatives seriously, neither dismissing them as "not Kubernetes" nor recommending them out of contrarianism.


Workflow #3 binds this chapter: a custom Operator with a CRD. The Operator is the artifact that demonstrates how Kubernetes becomes a platform substrate rather than just a workload host.


## 6.1 Custom Resource Definitions


A Custom Resource Definition (CRD) is a Kubernetes mechanism for adding a new resource type to the cluster's API. Once a CRD is registered, the cluster can store, version, and serve custom resources just like the built-in resources (Deployments, Services, ConfigMaps). The CRD is the schema; the custom resources are the instances; a controller (the Operator) is what makes the instances mean something.


### Definition: CRD


A **Custom Resource Definition** is a Kubernetes API extension that adds a new kind of object to the cluster's API. The CRD declares the object's name, version, schema (using OpenAPI), and validation rules. Once installed, users can create, read, update, and delete instances of the custom resource via `kubectl` or any Kubernetes client, exactly as they would with built-in resources.


In plain language, a CRD lets you say to the cluster: "here is a new kind of thing the cluster should know about, and here is what it looks like."


### A CRD Example


Suppose Currents wants to manage internal databases through Kubernetes. The team defines a `Database` custom resource. The CRD:


```
apiVersion: apiextensions.k8s.io/v1
kind: CustomResourceDefinition
metadata:
  name: databases.platform.currents.internal
spec:
  group: platform.currents.internal
  versions:
    - name: v1
      served: true
      storage: true
      schema:
        openAPIV3Schema:
          type: object
          properties:
            spec:
              type: object
              required: ["engine", "version", "size"]
              properties:
                engine:
                  type: string
                  enum: ["postgres", "mysql"]
                version:
                  type: string
                size:
                  type: string
                  enum: ["small", "medium", "large"]
                backupRetentionDays:
                  type: integer
                  default: 7
            status:
              type: object
              properties:
                phase:
                  type: string
                connectionString:
                  type: string
                lastBackup:
                  type: string
                  format: date-time
  scope: Namespaced
  names:
    plural: databases
    singular: database
    kind: Database
    shortNames: ["db"]
```


Once this CRD is installed, a Currents engineer can create a database instance with:


```
apiVersion: platform.currents.internal/v1
kind: Database
metadata:
  name: orders-db
  namespace: orders-service
spec:
  engine: postgres
  version: "16"
  size: medium
  backupRetentionDays: 30
```


Applying this manifest creates a `Database` object in etcd. The object has a spec the user wrote. The status will be populated by the controller (next section) as it reconciles the desired state into a running database.


### Why CRDs Matter


CRDs let platform teams extend the Kubernetes API to express domain-specific concepts. Instead of asking engineers to write 200 lines of YAML for "the Helm chart for a Postgres", the platform team gives them a 10-line `Database` resource. The 200 lines still exist; they are owned by the controller. The engineer sees the simplified abstraction.


The composition matters. A `Database` resource can be referenced by an `Application` resource. An `Application` resource can be referenced by an `Environment` resource. Each layer abstracts the layer below. The platform team builds a hierarchy of custom resources that map onto the team's own concepts (services, environments, tenants) and the Kubernetes API surface becomes the platform's product interface.


This is what people mean when they say "Kubernetes is a platform for building platforms." The platform is not Kubernetes itself; the platform is what you build on Kubernetes by extending its API with the abstractions your organization needs.


## 6.2 Operators and the Controller Pattern


A CRD without a controller is data without behavior. The controller is what makes the CRD do something. An Operator is a controller that manages a custom resource (or set of related custom resources) by encoding operational knowledge about the resource's domain.


### Definition: Operator


An **Operator** is a Kubernetes controller that automates the operational lifecycle of a specific application or domain. The Operator watches custom resources of a particular type, reconciles them to desired state, and encodes domain knowledge about how to run, upgrade, back up, monitor, and recover the underlying resource.


In plain language, an Operator is "an SRE-team's runbook, written as code that runs as a Kubernetes controller."


### The Controller Pattern


An Operator implements the reconciliation loop from Chapter 5. The structure:


1. **Watch**: subscribe to API server events for the custom resource type. The Operator receives notifications when resources are created, updated, or deleted.
2. **Reconcile**: for each notification (and on a periodic timer), read the current state of the custom resource and the actual state of the world. Compute what action, if any, drives the actual state toward the desired state.
3. **Act**: take the action. Usually this involves creating, updating, or deleting other Kubernetes resources (Deployments, StatefulSets, Services, ConfigMaps, Secrets). The action may also reach outside the cluster (call a cloud API, configure DNS, send a notification).
4. **Update status**: write the result of the action back to the custom resource's status field. Other controllers and humans read the status to understand the current state.
5. **Loop**: continue. The reconciliation is level-triggered; the Operator works from current state, not from event history.


The Operator's source code is, fundamentally, a function that takes a custom resource and the current state of the world, and returns "what action should I take." Everything else (the watch loop, the queue, the rate limiter, the leader election) is plumbing that the operator-sdk or controller-runtime libraries provide.


### A Worked Operator Sketch


Continuing the `Database` example: an Operator that reconciles `Database` resources would:


1. **On create**: provision a managed database (via the cloud provider's API or by creating a StatefulSet running the database engine), create the necessary backing storage, generate credentials, store them in a Secret, expose the database via a Service. Update the `Database` resource's status with the connection string and the phase (`Provisioning` → `Ready`).


2. **On update**: examine what changed. If the size changed, scale the underlying resources (resize the volume, scale the StatefulSet's replicas, update the cloud provider's resource size). If the version changed, perform an upgrade (apply a migration, restart the workload). If the backup retention changed, update the backup configuration.


3. **On delete**: tear down the underlying resources. The Operator may use finalizers (a Kubernetes mechanism for delaying resource deletion until cleanup completes) to ensure backups are preserved or the resource is gracefully decommissioned before the Kubernetes object is removed.


4. **Periodically**: check that the underlying database is still healthy. If the cloud provider reports a failover, update the status. If the backups have lapsed, alert.


The Operator's value is that the engineer who creates the `Database` resource does not have to know any of this. They write 10 lines of YAML. The Operator does the work. The platform team owns the Operator; the stream-aligned team owns the database's logical configuration.


### Operator Maturity


Operators vary widely in sophistication. The Operator Framework defines a maturity model (the "Operator Capability Levels"):


- **Level 1: Basic Install.** The Operator can install the underlying application.
- **Level 2: Seamless Upgrades.** The Operator can upgrade the application across versions.
- **Level 3: Full Lifecycle.** The Operator handles backups, failure recovery, and configuration changes.
- **Level 4: Deep Insights.** The Operator exposes metrics, logs, and operational insights about the managed resource.
- **Level 5: Auto Pilot.** The Operator can scale, tune, and self-heal autonomously based on workload patterns.


In 2026, mature Operators exist for most popular applications: Postgres (CloudNativePG, Zalando), Kafka (Strimzi), Elasticsearch (Elastic Cloud on Kubernetes), Redis (Redis Operator), Prometheus (Prometheus Operator), and many more. The platform team's job is often to choose among existing Operators rather than write their own.


When does the platform team write its own Operator? When the abstraction is platform-specific. A `CurrentsService` Operator that combines a Deployment, a Service, an Ingress, observability instrumentation, and IDP catalog registration is something the platform team owns because the abstraction is shaped by Currents' platform, not by an upstream community.


## 6.3 Workflow #3: A Custom Operator With a CRD


This chapter binds Workflow #3: a custom Operator with a CRD that reconciles an external resource. We will sketch the Operator at the design level; the implementation would be a Go program using the controller-runtime library, of perhaps 500-1500 lines.


The scenario: Currents wants engineers to be able to declare a DNS record for a service, and have the platform manage the underlying Cloudflare DNS API. The CRD:


```
apiVersion: apiextensions.k8s.io/v1
kind: CustomResourceDefinition
metadata:
  name: dnsrecords.platform.currents.internal
spec:
  group: platform.currents.internal
  versions:
    - name: v1
      served: true
      storage: true
      subresources:
        status: {}    # required so r.Status().Update() actually targets the status subresource
                      # and spec-vs-status updates don't collide on resourceVersion.
      schema:
        openAPIV3Schema:
          type: object
          properties:
            spec:
              type: object
              required: ["zone", "name", "type", "value"]
              properties:
                zone:
                  type: string
                name:
                  type: string
                type:
                  type: string
                  enum: ["A", "AAAA", "CNAME", "TXT"]
                value:
                  type: string
                ttl:
                  type: integer
                  default: 300
                proxied:
                  type: boolean
                  default: false
            status:
              type: object
              properties:
                phase:
                  type: string
                  enum: ["Pending", "Synced", "Error"]
                providerID:
                  type: string
                lastSyncedAt:
                  type: string
                  format: date-time
                message:
                  type: string
  scope: Namespaced
  names:
    plural: dnsrecords
    singular: dnsrecord
    kind: DnsRecord
    shortNames: ["dns"]
```


An engineer creates a DNS record:


```
apiVersion: platform.currents.internal/v1
kind: DnsRecord
metadata:
  name: orders-api
  namespace: orders-service
spec:
  zone: currents.internal
  name: orders.currents.internal
  type: A
  value: 203.0.113.42
  proxied: true
```


The Operator's reconcile loop, in pseudocode:


```
func (r *DnsRecordReconciler) Reconcile(ctx context.Context, req ctrl.Request) (ctrl.Result, error) {
    // Fetch the DnsRecord resource
    var record platformv1.DnsRecord
    if err := r.Get(ctx, req.NamespacedName, &#x26;record); err != nil {
        // Resource was deleted; cleanup is handled by the finalizer
        return ctrl.Result{}, client.IgnoreNotFound(err)
    }

    // Handle deletion
    if !record.DeletionTimestamp.IsZero() {
        if controllerutil.ContainsFinalizer(&#x26;record, dnsFinalizer) {
            // Delete the record from Cloudflare
            if record.Status.ProviderID != "" {
                if err := r.cloudflare.DeleteRecord(ctx, record.Spec.Zone, record.Status.ProviderID); err != nil {
                    return ctrl.Result{}, fmt.Errorf("cloudflare delete: %w", err)
                }
            }
            // Remove the finalizer so Kubernetes can complete the delete
            controllerutil.RemoveFinalizer(&#x26;record, dnsFinalizer)
            if err := r.Update(ctx, &#x26;record); err != nil {
                return ctrl.Result{}, err
            }
        }
        return ctrl.Result{}, nil
    }

    // Add finalizer on first reconcile
    if !controllerutil.ContainsFinalizer(&#x26;record, dnsFinalizer) {
        controllerutil.AddFinalizer(&#x26;record, dnsFinalizer)
        if err := r.Update(ctx, &#x26;record); err != nil {
            return ctrl.Result{}, err
        }
    }

    // Reconcile: ensure the Cloudflare record matches the spec
    cf, err := r.cloudflare.GetRecord(ctx, record.Spec.Zone, record.Spec.Name, record.Spec.Type)
    if err != nil &#x26;&#x26; !errors.Is(err, cloudflare.ErrNotFound) {
        r.setStatusError(ctx, &#x26;record, fmt.Sprintf("cloudflare get: %v", err))
        return ctrl.Result{RequeueAfter: time.Minute}, nil
    }

    if errors.Is(err, cloudflare.ErrNotFound) {
        // Record doesn't exist yet; create it
        id, err := r.cloudflare.CreateRecord(ctx, record.Spec.Zone, cloudflare.Record{
            Name:    record.Spec.Name,
            Type:    record.Spec.Type,
            Content: record.Spec.Value,
            TTL:     record.Spec.TTL,
            Proxied: record.Spec.Proxied,
        })
        if err != nil {
            r.setStatusError(ctx, &#x26;record, fmt.Sprintf("cloudflare create: %v", err))
            return ctrl.Result{RequeueAfter: time.Minute}, nil
        }
        // Persist the providerID immediately. If we only set it in memory and
        // wait until the bottom-of-function Status().Update, a transient apiserver
        // error there would lose the ID — and the next reconcile would see the
        // record already in Cloudflare (GetRecord succeeds, not-found branch is
        // skipped) but with no providerID locally, so finalizer-driven cleanup
        // could not delete it.
        record.Status.ProviderID = id
        if err := r.Status().Update(ctx, &#x26;record); err != nil {
            return ctrl.Result{}, err
        }
    } else if r.recordDiffers(cf, record.Spec) {
        // Record exists but differs; update it
        if err := r.cloudflare.UpdateRecord(ctx, record.Spec.Zone, cf.ID, cloudflare.Record{
            Content: record.Spec.Value,
            TTL:     record.Spec.TTL,
            Proxied: record.Spec.Proxied,
        }); err != nil {
            r.setStatusError(ctx, &#x26;record, fmt.Sprintf("cloudflare update: %v", err))
            return ctrl.Result{RequeueAfter: time.Minute}, nil
        }
    }

    // Update status to reflect success. Note: an earlier `r.Update(ctx, &#x26;record)`
    // (the finalizer-add path above) bumps the object's resourceVersion in the
    // apiserver but not in our in-memory `record`. To avoid a "the object has
    // been modified" conflict on Status().Update, re-fetch the latest
    // resourceVersion via a fresh Get; controller-runtime client caches the
    // object, so this is cheap.
    if err := r.Get(ctx, req.NamespacedName, &#x26;record); err != nil {
        return ctrl.Result{}, err
    }
    record.Status.Phase = "Synced"
    record.Status.LastSyncedAt = metav1.Now().Time.Format(time.RFC3339)  // metav1.Time wraps time.Time; .Time gets the underlying value
    record.Status.Message = ""
    if err := r.Status().Update(ctx, &#x26;record); err != nil {
        // Conflict is expected occasionally; requeue without burning the
        // exponential backoff.
        if apierrors.IsConflict(err) {
            return ctrl.Result{Requeue: true}, nil
        }
        return ctrl.Result{}, err
    }

    // Requeue periodically to catch drift
    return ctrl.Result{RequeueAfter: 5 * time.Minute}, nil
}
```


What makes this Operator production-ready:


**Finalizer handling.** The Operator adds a finalizer on first reconcile and uses it to delay deletion until the Cloudflare record has been deleted. Without the finalizer, deleting the Kubernetes `DnsRecord` would leave the Cloudflare record orphaned.


**Idempotent reconciliation.** The reconcile function checks current state before acting. If the record already matches the spec, the function does nothing. If it differs, the function updates. This is the level-triggered pattern: actions are determined by current state, not by event history.


**Error handling with backoff.** Failures from the Cloudflare API are caught, surfaced in the status, and the reconciliation is requeued. The standard controller-runtime queue has exponential backoff for failed requeues.


**Status updates.** The custom resource's status reflects the actual state (Synced, Error, the underlying provider ID). Other controllers and humans can read the status to understand what is going on. The status is not the source of truth (the underlying Cloudflare state is); the status is a reflection.


**Periodic re-reconciliation.** The function returns `RequeueAfter: 5 * time.Minute` on success, causing the Operator to re-reconcile every 5 minutes even without external events. This catches drift (someone manually edited the Cloudflare record) and re-asserts the desired state.


An Operator of this shape, with maybe 1000-2000 lines of Go and a CRD definition, lets Currents engineers manage DNS records as Kubernetes objects. The pattern extends to any external resource: cloud-provider databases, S3 buckets, IAM policies, monitoring dashboards, Jira tickets if you really want. Chapter 10 returns to this with Crossplane, which generalizes the pattern to "Kubernetes as a control plane for everything."


## 6.4 The Kubernetes Alternatives


Now the harder part of the chapter. Kubernetes is dominant but not universal. Three alternatives deserve serious treatment in 2026.


### Nomad


Nomad is HashiCorp's workload orchestrator. It is simpler than Kubernetes in scope: it schedules workloads to nodes, handles failure recovery, integrates with HashiCorp's Consul (service discovery) and Vault (secrets). It does not include the entire Kubernetes API surface; it does not have Pods (Nomad has "jobs" and "tasks" with similar shape but different vocabulary); it does not have an explicit network plane (the user picks one). HashiCorp's 2023 Business Source License transition and IBM's 2024-2025 acquisition of HashiCorp have not (as of the 2026 setting of this book) changed Nomad's licensing or its open-source viability for typical platform-team usage, but they have introduced a different kind of vendor-risk question than the pre-2023 era: organizations evaluating Nomad in 2026 should weigh IBM's strategic posture toward the HashiCorp product family alongside Nomad's technical fit.


Nomad's strengths:


- **Significantly simpler operational surface.** A Nomad cluster has fewer moving parts than a Kubernetes cluster. The control plane is one binary. The agent is the same binary.
- **Multi-workload support.** Nomad can schedule containers (via Docker / containerd / Podman), but it can also schedule raw executables, Java applications, batch scripts, and Wasm modules. For organizations with non-containerized workloads, Nomad accommodates them more naturally than Kubernetes.
- **HashiCorp integration.** If an org is already deep in Terraform, Consul, and Vault, Nomad slots into the same operational pattern. The vocabulary and config style match.
- **Faster startup, lower overhead.** Nomad scales to large clusters with less infrastructure investment than Kubernetes.


Nomad's weaknesses:


- **Smaller ecosystem.** Most cloud-native tooling targets Kubernetes first. Helm, Argo CD, most observability integrations, most security tools expect a Kubernetes API. Nomad has Nomad-specific tooling, but the ecosystem is an order of magnitude smaller.
- **Vendor concentration.** Nomad is HashiCorp's. HashiCorp's licensing changes (the Business Source License transition in 2023) created uncertainty about Nomad's open-source future, similar to the Terraform / OpenTofu split. As of 2026, Nomad's license has not been forked into a community alternative the way Terraform was, but the risk persists.
- **Fewer skilled engineers.** Kubernetes has a much larger pool of engineers who know it. Hiring for Nomad is harder.


When is Nomad the right choice? For organizations that:


- Want a simpler orchestrator and are willing to accept the smaller ecosystem.
- Have non-containerized workloads as a significant share of their substrate.
- Are already in the HashiCorp ecosystem and value operational consistency.
- Are not depending on Kubernetes-specific tooling (Argo CD, OPA, most observability integrations).


For most organizations, the ecosystem gravity of Kubernetes is more valuable than the simpler operational surface of Nomad. But for the organizations where Nomad fits, it is a serious alternative worth evaluating.


### K3s and K0s


K3s (from Rancher / SUSE) and K0s (from Mirantis) are lightweight Kubernetes distributions. They are still Kubernetes; the API surface is identical; standard Kubernetes manifests work unchanged. What is different is the implementation footprint: K3s is a single binary that includes the control plane, kubelet, and several built-in components (a flannel CNI, a local-path storage provisioner, traefik as ingress). K3s can run on a Raspberry Pi.


K3s and K0s shine in:


- **Edge deployments.** Running Kubernetes at the edge (in retail stores, in IoT installations, in industrial environments) is what K3s was designed for. Chapter 9 returns to edge platforms.
- **Local development.** K3s in a container (k3d) or K0s as a single-node cluster is faster to start than full Kubernetes for local development.
- **Resource-constrained environments.** Industrial computers, embedded systems, small VPSs. K3s runs in 512 MB of memory; full Kubernetes does not.
- **Single-node or small-cluster deployments.** For organizations that want Kubernetes' API surface without the operational complexity of a multi-node HA control plane, K3s offers single-binary simplicity.


The trade-offs:


- **Less control over implementation choices.** K3s bundles flannel, traefik, etc. You can replace them, but the defaults are opinionated.
- **Different operational model.** K3s clusters do not have separate etcd nodes by default (they use an embedded SQLite or external Postgres / etcd). The operational pattern differs from standard Kubernetes.
- **Some feature differences.** Specific Kubernetes features may not be available or may behave differently in K3s. The compatibility is high but not perfect.


When are K3s / K0s the right choice? Edge deployments, local development, resource-constrained environments, small clusters that want the Kubernetes API but not the operational burden. For most data-center-scale production deployments, standard Kubernetes distributions (cloud-managed or upstream) are the choice.


### AWS ECS (and the "Managed Container Service" Category)


AWS ECS (Elastic Container Service) is Amazon's container orchestrator. It predates AWS's Kubernetes offering (EKS) and continues to exist alongside it. ECS schedules containers to either EC2 instances (you manage the underlying VMs) or to Fargate (AWS manages the underlying compute).


ECS is not Kubernetes-compatible. The API is AWS-specific. The vocabulary is different (tasks, services, clusters, task definitions). Tools written for Kubernetes do not work on ECS.


Why does ECS persist?


- **Tight AWS integration.** ECS integrates natively with IAM, ALB, CloudWatch, ECR, Secrets Manager. Configuration is simpler if you are committed to AWS.
- **Simpler operational model.** ECS has no control plane to manage. AWS runs it. The user manages task definitions and services; the operational surface is much smaller than Kubernetes.
- **Fargate integration.** ECS on Fargate gives a serverless container experience: no VMs to manage, per-task billing. This is the most common reason organizations stay on ECS in 2026.
- **Vendor lock-in is an acceptable trade for some.** Organizations fully committed to AWS may prefer the simplicity of ECS over the portability of Kubernetes.


ECS's analogues in other clouds: Google Cloud Run is similar in spirit (managed container service with serverless billing). Azure Container Apps. These services are not Kubernetes; they are managed container platforms that the cloud provider owns.


When is ECS (or Cloud Run, or Container Apps) the right choice?


- **Single-cloud commitment.** If multi-cloud is not a real concern, the simplicity advantage is meaningful.
- **Smaller scale.** Below a certain workload count and complexity, the cloud-managed surface is faster to use than the Kubernetes ecosystem.
- **Engineering capacity constraints.** A small team without the bandwidth to operate Kubernetes can ship faster on managed container services.


The trade-off: portability is gone. The platform team's investment in ECS-specific tooling does not transfer if the org later wants to leave AWS. For some organizations this trade is fine; for others it is not.


### A Decision Framework


When should a platform team choose Kubernetes versus an alternative?


**Choose Kubernetes when:**


- You need the ecosystem (Argo CD, OPA, most observability and security tools).
- You have or are building a platform team that can operate a Kubernetes substrate.
- Your workload mix is heterogeneous (multiple languages, multiple deployment patterns).
- Portability matters (multi-cloud, on-prem-plus-cloud, supply chain independence from any single vendor).
- The org is at a scale where Kubernetes' complexity is amortized across many workloads.


**Choose Nomad when:**


- You value simpler operational surface and are willing to accept smaller ecosystem.
- You have significant non-containerized workloads.
- HashiCorp's ecosystem is already your platform direction.
- The license concerns do not block adoption.


**Choose K3s / K0s when:**


- You are deploying to the edge or to resource-constrained environments.
- You want the Kubernetes API without the full operational complexity.
- The cluster is small (single-node, few-node).


**Choose ECS / Cloud Run / Container Apps when:**


- You are fully committed to one cloud and value the integration.
- Your scale is modest and the managed surface is faster to use.
- Your team's bandwidth does not support Kubernetes operations.


The general principle: there is no universal right answer. The choice depends on team capacity, ecosystem alignment, scale, and the specific workload mix. A platform team that picks Kubernetes by default without considering the alternatives is making a tradition-driven choice, not an engineering choice.


## 6.5 The Kelsey Hightower Critique, Engaged Honestly


Kelsey Hightower's 2023-2024 thread and follow-up essays argued that the cloud-native community has over-applied Kubernetes. His critique deserves engagement rather than dismissal.


The strongest version of the critique:


Most workloads in most organizations are simple HTTP services with modest scale. For those workloads, a managed PaaS (Cloud Run, App Runner, App Service) is simpler, cheaper to operate, and faster to ship to than Kubernetes. The Kubernetes complexity is overhead.


The Kubernetes adoption pattern has been driven by social factors (engineers learn it because everyone else is learning it; vendors push it because it sells consulting and managed services; conferences celebrate it because it makes good talks) rather than by careful evaluation of fit. The result is many organizations running Kubernetes who would be better served by something simpler.


The critique is correct for a specific population of organizations: small organizations with simple workloads. For these organizations, Kubernetes is overhead. A 15-person startup with three HTTP services on Cloud Run is doing the right thing; the same startup on Kubernetes is doing platform engineering theater.


The critique is wrong as applied universally. For mid-scale and larger organizations, the ecosystem value of Kubernetes (the shared API surface, the ecosystem of tools, the engineer mobility, the portability) outweighs the operational complexity. The complexity is amortized; the value compounds.


The platform engineer's responsibility is to identify which side of the threshold their organization is on. Below the threshold, recommend a managed PaaS even if the platform discipline argument would otherwise push toward Kubernetes. Above the threshold, recommend Kubernetes even if the simplicity argument would push toward a PaaS.


The threshold is soft. Reasonable people disagree about where it sits. A useful heuristic: if your engineering organization is fewer than 30 people, or your production workload count is fewer than 10, or your operational team has fewer than two people with serious distributed-systems experience, you are probably below the threshold. Above any of those, you are probably above it.


The honest answer to "should we use Kubernetes" is "it depends, and here are the specific factors." The dishonest answers are "yes, everyone uses Kubernetes" (which produces wasted complexity in small orgs) and "no, Kubernetes is over-engineered" (which produces wasted opportunity in large ones). Hightower's critique pushes against the first dishonesty; the platform engineer's job is to push against both.


## 6.6 The Six Lies (Continued)


Thread C from Chapter 1 has six lies LLMs tell about platform code. The Kubernetes context surfaces Lie #1 most prominently:


**Lie #1: "Just Kubernetes everything."** An LLM asked to deploy a small Python service will produce a Helm chart, a Deployment, a Service, an Ingress, possibly a HorizontalPodAutoscaler. The output is professional and almost always wrong for the workload. A 50-requests-per-minute internal tool does not need a Kubernetes deployment; it needs a small VM with systemd, or a managed PaaS.


The cure is human judgment about scale and complexity. An AI-assisted deployment for a simple workload should reach for the simpler option. If the LLM produced Kubernetes manifests, the reviewer's job is to ask: does this workload need Kubernetes? If not, replace with simpler infrastructure.


A platform team that wants to address Lie #1 at the template level can offer scaffolders for multiple deployment patterns: "Kubernetes service" for workloads that need it, "managed PaaS service" for workloads that don't, "VM service" for workloads that fit neither. The engineer picks based on the workload; the AI assistant, if pushed in the right direction by the platform, reaches for the right scaffolder.


We will see more lies in their natural chapters. Chapter 5's resource model is where Lie #5 (wrong SLO definitions) and parts of Lie #2 (wrong cost models) live. Chapter 18 is where Lie #4 (naive secrets) is treated in depth. The pattern is the same: LLMs produce confident output that is technically valid and operationally wrong, and the platform team's job is to design templates and review processes that catch the lies before they reach production.


## Platform Discipline Check (Part II)


We close Part II with the platform-discipline check.


**What does the platform team own in containers and orchestration?**


The platform team owns the runtime substrate. The container runtimes are theirs (containerd or CRI-O on the nodes). The Kubernetes control plane (or the alternative) is theirs. The cluster-level operations (upgrades, node management, capacity planning) are theirs. The platform-level resources (the cluster's namespaces, the global RBAC, the cluster-wide policies) are theirs.


**What does the platform team expose?**


The platform team exposes a paved-road deployment surface. The scaffolders that produce manifests are exposed. The CRDs that define the platform's higher-level abstractions are exposed. The deployment commands and dashboards are exposed. The Operators that automate operational concerns are exposed.


**What does the platform team refuse to own?**


The platform team refuses to own per-service business logic, per-service Pod tuning beyond the reasonable defaults, and one-off deployment patterns that don't fit the paved road. The platform team refuses to own the workload's data model. The platform team refuses to own the workload's day-to-day operational decisions (scaling beyond what auto-scaling handles, configuration changes specific to the workload's business needs).


The principled refusal is what keeps the platform team functional. Acceptance of unbounded scope is how platform teams burn out.


## 6.7 Exercises


### Concept Check


**Q1.** Distinguish a Custom Resource Definition from an Operator. Why is one without the other usually not useful?


Hint
A CRD is schema; an Operator is behavior.


**Answer:** A Custom Resource Definition (CRD) declares a new kind of object to the Kubernetes API server: its name, version, schema, and validation rules. Once installed, the cluster can store and serve instances of the custom resource. The CRD is structure: it tells the cluster what shape a `Database` or `DnsRecord` has and what fields are valid.


An Operator is a controller that watches custom resources (typically of a type defined by a CRD) and reconciles them. The Operator encodes the operational behavior: what to do when a `Database` resource is created, updated, or deleted; how to maintain it; how to handle failures; how to surface status. The Operator is action: it makes the custom resource mean something by translating the spec into real operations.


A CRD without an Operator is data. Users can create instances of the custom resource; the cluster will store them; nothing will happen. The instances are inert objects sitting in etcd. Useful for some narrow purposes (data that other tools consume, configuration that is read by external systems), but for most platform purposes, a CRD without a controller is not useful.


An Operator without a CRD is unusual but possible: an Operator could watch built-in resources (Deployments, ConfigMaps) and add behavior. Most Operators are paired with a CRD because the value of the pattern is creating a new abstraction layer, which requires a new resource type.


The composition is what makes the pattern powerful. A CRD says "the cluster now knows about Databases." An Operator says "when a Database is created, here is what happens." Together they extend the Kubernetes API surface with platform-specific abstractions. The engineer interacts with the higher-level abstraction; the Operator handles the lower-level mechanics.


This is what people mean when they say "Kubernetes is a platform for building platforms." The base platform (Kubernetes) provides the API server, the reconciliation loop pattern, and the libraries (controller-runtime, kubebuilder) for writing Operators. The platform team builds the higher-level platform by defining CRDs and writing Operators that match their organization's abstractions.


---


**Q2.** State three conditions under which Nomad is a better choice than Kubernetes for a platform team. Then state three conditions under which Kubernetes wins despite Nomad's simplicity.


Hint
Think about ecosystem, workload mix, and team capacity.


**Answer:** Three conditions where Nomad is a better choice:


1. **Heterogeneous workloads beyond containers.** An organization that runs containers, raw executables, Java applications via `java -jar`, batch scripts, and possibly Wasm modules will find Nomad accommodates all of these naturally. Kubernetes is container-centric (with extensions for VMs and Wasm) but Nomad treats each workload type as a first-class task. Organizations with significant non-containerized workloads pay a lower coordination cost on Nomad.


2. **Deep HashiCorp integration and a small operational team.** An organization already running Terraform, Consul, and Vault has the HashiCorp operational pattern internalized. Nomad slots into this pattern with the same configuration style, the same observability story, the same support relationships. A small platform team (2-3 engineers) can operate a Nomad-plus-Consul-plus-Vault stack with less context-switching than the same team would manage Kubernetes plus the equivalent Kubernetes ecosystem.


3. **Simpler operational surface is a hard requirement.** Some organizations have constraints (regulatory, capacity, philosophical) that make Kubernetes' operational complexity a deal-breaker. A bank that wants to run a small cluster of containers for a specific compliance-bounded workload may prefer Nomad's single-binary control plane to Kubernetes' multi-component control plane. The reduction in moving parts has audit and operational benefits.


Three conditions where Kubernetes wins despite Nomad's simplicity:


1. **Ecosystem gravity matters more than substrate simplicity.** Most cloud-native tooling (Argo CD, OPA, Backstage, the Prometheus / Grafana stack with Kubernetes integrations, External Secrets Operator, Cert-Manager, Cilium, Linkerd, Istio, hundreds more) targets Kubernetes. An organization that wants the ecosystem benefits has to pay the Kubernetes complexity tax. The cost of building Nomad-specific equivalents for each tool exceeds the cost of operating Kubernetes for any organization above a certain scale.


2. **Hiring scale matters.** The pool of engineers who know Kubernetes is much larger than the pool that knows Nomad. A growing engineering organization that needs to hire many engineers benefits from Kubernetes' market share: new hires arrive already trained. Nomad's smaller community produces longer onboarding for each new engineer.


3. **Portability is a real concern.** Kubernetes runs everywhere: every major cloud, on-prem, edge. An organization with multi-cloud aspirations or a need to move between providers has a portable substrate in Kubernetes. Nomad runs everywhere too, but the surrounding ecosystem is less portable; tooling investments in Nomad are more tied to the HashiCorp commercial offering.


In short: Nomad is technically excellent and is the right choice for a specific population of organizations. The population is smaller than the population for which Kubernetes is the right choice. Both have legitimate domains. A platform team's job is to identify which domain they are in.


---


**Q3.** A platform team is considering writing their own Operator for managing per-service Postgres databases at Currents. The CloudNativePG Operator from the community exists and would cover 80% of the team's needs; the remaining 20% are Currents-specific (per-tenant billing tags, custom backup retention by data classification, integration with Currents' internal monitoring). Should the team write their own Operator or extend CloudNativePG? Give a defensible recommendation.


Hint
"Build vs buy" applies to Operators too. The right answer depends on the cost of extension versus the cost of maintenance.


**Answer:** The recommendation is to extend CloudNativePG rather than write a competing Operator, but to do the extension carefully so the boundary between the upstream and the custom layer is clean.


The reasoning:


**The upstream Operator's 80% is genuinely valuable.** CloudNativePG handles Postgres-specific operational concerns at a depth a small platform team cannot easily replicate: backup with point-in-time recovery, failover orchestration, version upgrades with appropriate sequencing, the WAL streaming required for replicas. These are not trivial. They are the result of multiple engineer-years of work at companies that specialize in this. Replicating them from scratch is a multi-quarter project that produces lower-quality results than CloudNativePG and creates ongoing maintenance burden for the platform team.


**The 20% gap is real but addressable in layered ways.** Currents' specific needs:


- **Per-tenant billing tags.** This can be done at the layer above the Operator. Currents could write a thin admission webhook or a small controller that watches `Cluster` resources (CloudNativePG's CRD) and ensures the underlying cloud resources have the right tags. The webhook adds Currents-specific tags to the resources CloudNativePG creates, without modifying CloudNativePG itself.


- **Custom backup retention by data classification.** This is policy on top of the Operator's existing backup mechanism. CloudNativePG exposes backup configuration; Currents writes a higher-level CRD (`CurrentsDatabase`) that maps Currents' data classifications onto CloudNativePG's backup settings. The Currents Operator translates `dataClassification: pii` into `backupRetention: 90d`, and so on, then creates the underlying `Cluster` resource for CloudNativePG to reconcile.


- **Integration with Currents' internal monitoring.** This is observability, handled at the metric-collection layer. CloudNativePG exposes Prometheus metrics; Currents' Prometheus configuration scrapes them and routes them to Currents' observability stack. The integration is at the data layer, not the Operator layer.


**The pattern this produces.** Currents has a higher-level Operator that owns Currents-specific abstractions (`CurrentsDatabase` with `dataClassification`, `tenant`, etc.). The Currents Operator does not manage Postgres directly; it manages CloudNativePG `Cluster` resources, which CloudNativePG then manages. The Currents Operator is small (a few hundred lines of Go, mostly translation logic). The maintenance burden is small. The upstream Operator's value is captured.


**The alternative pattern (writing a competing Operator) would be a mistake.** It would commit the platform team to maintaining all of Postgres' operational concerns themselves. The cost would be massive ongoing investment to keep parity with upstream improvements. The benefit would be tight customization of the 20% gap. The cost-benefit is wrong.


**A meta-principle.** When evaluating "build vs buy" for an Operator, ask: is the upstream Operator handling the deep, domain-specific concerns well? If yes, build the customization layer above it, not a replacement. The pattern is the same as Sam Reyes's IDP decision in Chapter 2: buy the mature product, build the customization that the org actually needs.


The exception: if the upstream Operator is unmaintained, has fundamental architectural mismatches with the platform's needs, or has license terms that block adoption, building a replacement may be necessary. CloudNativePG in 2026 satisfies none of these exceptions; it is healthy, actively maintained, and Apache-licensed. The build path is not justified.


---


**Q4.** What does the level-triggered nature of reconciliation enable that an edge-triggered design would not?


Hint
Think about controller failures, missed events, and the consistency guarantees of the cluster.


**Answer:** The level-triggered design enables resilience properties that an edge-triggered design cannot easily match:


**1. Controller crashes do not corrupt state.** If an edge-triggered controller crashes mid-event, the event may be lost (depending on the event delivery system). When the controller restarts, it has no record of the event and cannot react to it. The system is now out of sync with reality.


A level-triggered controller does not depend on having seen events. When it restarts, it observes the current state of the world (by listing all the resources it cares about and reading their current state). It reconciles each one based on current state, not based on event history. Anything that should be done is done; the missed event is irrelevant because the result of the missed event is observable in the current state.


This is what makes Kubernetes resilient to controller failures. A Deployment controller can crash and restart 100 times; the cluster ends up in the same place.


**2. Out-of-order events are tolerable.** In an edge-triggered system, the order of events matters. "Pod created" before "Pod scheduled" produces one result; "Pod scheduled" before "Pod created" produces a different result. The system has to either guarantee event ordering or handle out-of-order events explicitly.


A level-triggered system doesn't care. The current state is what it observes. If two changes happen close together and the controller observes the result of both, it reconciles to the final state regardless of order. The event-ordering complexity is irrelevant.


**3. Reconciliation can recover from manual interventions.** An operator who manually edits the underlying resource (changes a Deployment's replica count via `kubectl scale`) doesn't break the system. The level-triggered controller observes the new desired state and reconciles. If the manual change is consistent with the spec, no action is needed. If the manual change diverges from the spec, the controller drives back to the spec.


In an edge-triggered system, manual interventions can leave the system in an inconsistent state: the controller may have a stale view of what should be, while the actual state is different.


**4. The system is robust to network partitions.** In a partition, a level-triggered controller continues with the state it can observe locally. When the partition heals, the controller observes the unified state and reconciles. An edge-triggered system in a partition may miss events from the other side and be unable to recover gracefully.


**5. Periodic re-reconciliation catches drift.** A level-triggered controller can re-reconcile on a timer (every 5 minutes, every hour) to catch drift between the spec and reality. An edge-triggered system has no analog: it would need to either re-emit synthetic events on a timer or implement a separate audit mechanism.


The trade-off: level-triggered systems are typically slower to react to specific changes (you wait for the next reconciliation) and do more "wasted" work (checking state that didn't change). The cost is real but acceptable for orchestration use cases. For a system where reliability dominates latency, level-triggered wins.


Kubernetes' level-triggered design is one of the reasons it has been adopted so broadly. The design choices that make it resilient to failures are the same choices that make it conceptually simple: there is no event delivery contract to honor; there is no event ordering to maintain; the controllers are independent. The composition produces robustness.


---


**Q5.** Apply the Kubernetes-versus-alternative decision to a specific scenario: a 25-engineer SaaS startup with 8 production services, all stateless HTTP, running on AWS. They are currently on ECS. They are considering migrating to EKS. Argue for or against the migration.


Hint
Consider scale, ecosystem value, and the cost of migration.


**Answer:** The recommendation is to stay on ECS at this stage and reconsider in 12-18 months.


The reasoning:


**The current scale does not justify EKS's complexity tax.** A 25-engineer startup with 8 stateless HTTP services on ECS is well-served by ECS's managed surface. The operational burden of EKS (control-plane management is shifted to AWS but the in-cluster operations are still the team's responsibility: upgrades, RBAC, monitoring, secrets, networking, ingress) would consume engineering capacity the team needs for product work.


**The ecosystem value is conditional.** Kubernetes' ecosystem (Argo CD, OPA, Backstage, the broad observability ecosystem) is valuable when you can amortize the operational cost over many workloads and absorb the learning cost across many engineers. At 25 engineers and 8 services, the amortization is weak. The team's first six months on EKS would be paying down the substrate-migration cost; the time-to-ecosystem-value would be long.


**The migration cost is real.** Re-platforming from ECS to EKS for 8 services means rewriting task definitions as Kubernetes manifests, redoing IAM (from ECS task roles to IRSA), redoing CI integration, redoing observability instrumentation, retraining the team. This is a 3-6 month project. The opportunity cost (product features not shipped) is significant.


**The vendor lock-in concern is not yet active.** A 25-engineer startup committed to AWS does not have a near-term multi-cloud requirement. The portability argument for Kubernetes does not apply unless and until the org has a real reason to leave AWS, which is rare for SaaS startups at this scale.


**ECS / Fargate's developer experience is genuinely good for stateless HTTP.** The team is already productive. Re-platforming would slow them down without delivering proportional value.


**When to reconsider:**


- **At 60+ engineers and 20+ services**, the ecosystem amortization improves. Kubernetes' standardization across many workloads starts paying off.
- **When stateful workloads or complex resource patterns appear**, ECS's simpler model becomes a constraint. Kubernetes' richer model (StatefulSets, custom resources, sophisticated networking) is then worth the complexity.
- **When the org acquires teams or services from elsewhere**, integration may be easier on Kubernetes (more portable).
- **When a multi-cloud requirement becomes real**, the portability argument activates.


None of these conditions is present for this startup today. The platform-engineering discipline applied here recommends staying with the simpler substrate until the complexity of the alternative is justified.


The deeper principle is Kelsey Hightower's: do not adopt Kubernetes because everyone else is. Adopt it when the value it provides exceeds the complexity it imposes. At 25 engineers with 8 stateless services on AWS, ECS is the right substrate. The team should focus engineering capacity on product, not on infrastructure migration.


A platform engineer who recommends EKS in this scenario is probably driven by ecosystem preference rather than careful evaluation. A platform engineer who recommends ECS is doing the harder, more disciplined work.


### Application Problems


**Q1.** Design a CRD for an internal abstraction at Currents called `CurrentsService` that represents "a service deployed on the Currents platform." The CRD should capture what an engineer needs to specify, and the resulting service should include: a Deployment with the platform's defaults, a Service, an Ingress (if the service is internet-facing), OpenTelemetry instrumentation, secrets injection from Vault, registration in the Backstage catalog. Sketch the CRD schema and outline what the Operator would do.


Hint
The CRD should be small (engineer-facing); the Operator should do the large amount of work translating to underlying resources.


**Answer:** The CRD schema:


```
apiVersion: apiextensions.k8s.io/v1
kind: CustomResourceDefinition
metadata:
  name: currentsservices.platform.currents.internal
spec:
  group: platform.currents.internal
  versions:
    - name: v1
      served: true
      storage: true
      schema:
        openAPIV3Schema:
          type: object
          required: ["spec"]
          properties:
            spec:
              type: object
              required: ["image", "team", "exposure"]
              properties:
                image:
                  type: string
                  description: "Container image including tag, e.g. registry.currents.internal/orders-api:1.2.3"
                team:
                  type: string
                  description: "Owning team identifier (must exist in Currents team registry)"
                exposure:
                  type: string
                  enum: ["internal", "internet"]
                  description: "Whether the service is internal-only or internet-facing"
                replicas:
                  type: integer
                  minimum: 1
                  maximum: 50
                  default: 3
                resources:
                  type: object
                  properties:
                    cpu:
                      type: string
                      enum: ["small", "medium", "large"]
                      default: "small"
                    memory:
                      type: string
                      enum: ["small", "medium", "large"]
                      default: "small"
                port:
                  type: integer
                  default: 8080
                healthCheckPath:
                  type: string
                  default: "/health/ready"
                liveCheckPath:
                  type: string
                  default: "/health/live"
                env:
                  type: array
                  items:
                    type: object
                    properties:
                      name:
                        type: string
                      value:
                        type: string
                      valueFromSecret:
                        type: string
                        description: "Vault path; the Operator will inject the secret"
                ingressHost:
                  type: string
                  description: "If exposure=internet, the hostname; the Operator will provision TLS"
                slo:
                  type: object
                  properties:
                    latencyP99Ms:
                      type: integer
                    availabilityPercent:
                      type: number
            status:
              type: object
              properties:
                phase:
                  type: string
                  enum: ["Pending", "Ready", "Degraded", "Error"]
                deployedRevision:
                  type: string
                catalogID:
                  type: string
                  description: "Backstage entity ID after registration"
                message:
                  type: string
                conditions:
                  type: array
                  items:
                    type: object
                    properties:
                      type:
                        type: string
                      status:
                        type: string
                      lastTransitionTime:
                        type: string
                        format: date-time
                      message:
                        type: string
  scope: Namespaced
  names:
    plural: currentsservices
    singular: currentsservice
    kind: CurrentsService
    shortNames: ["cs"]
```


A typical engineer-facing instance:


```
apiVersion: platform.currents.internal/v1
kind: CurrentsService
metadata:
  name: orders-api
  namespace: orders-service
spec:
  image: registry.currents.internal/orders-api:1.2.3
  team: orders-team
  exposure: internet
  ingressHost: orders.currents.app
  replicas: 5
  resources:
    cpu: medium
    memory: medium
  env:
    - name: DATABASE_URL
      valueFromSecret: secret/orders/database
    - name: STRIPE_KEY
      valueFromSecret: secret/orders/stripe
  slo:
    latencyP99Ms: 800
    availabilityPercent: 99.9
```


This is what the engineer writes. About 20 lines of YAML. The Operator produces everything else.


What the Operator does on reconciliation:


**1. Validate.** Confirm the team identifier exists in the team registry. Confirm the image is from an approved registry. Confirm the SLO is reasonable.


**2. Create the Deployment.** Translate the high-level fields into a production-grade Deployment:


- Translate `resources: {cpu: medium, memory: medium}` into specific requests and limits using the platform's t-shirt-size mappings.
- Apply the platform's standard security context (non-root, read-only root filesystem, dropped capabilities, seccomp profile).
- Apply topology spread constraints across hostnames and zones.
- Add the platform's standard environment variables (OTEL_SERVICE_NAME, OTEL_EXPORTER_OTLP_ENDPOINT, LOG_LEVEL, etc.).
- Configure the three probes (startup, readiness, liveness) using the spec's paths.
- Add the pre-stop sleep hook.


**3. Create the Service.** A ClusterIP Service pointing at the Deployment's Pods.


**4. Create the Ingress, if needed.** If `exposure: internet`, create an Ingress with the specified host, with TLS provisioned via cert-manager.


**5. Inject secrets from Vault.** For each `valueFromSecret` env var, create the External Secrets Operator's `ExternalSecret` resource that pulls from Vault and creates a Kubernetes Secret. Reference the Kubernetes Secret from the Deployment.


**6. Create the PodDisruptionBudget.** Set `minAvailable` based on the replica count (typically `replicas - 1` or `max(1, replicas * 0.6)`, depending on platform policy).


**7. Register with Backstage.** Call the Backstage API to register the service as a Component in the catalog, with the team as owner, with links back to the Kubernetes resources, with the SLO documented.


**8. Configure the SLO in the observability stack.** Create a `PrometheusRule` (or equivalent) that defines the SLO and the burn-rate alerts. Chapter 14 covers SLO engineering in depth.


**9. Update status.** Set `status.phase` to Ready once all resources are healthy. Surface conditions for each subsystem (Deployment, Ingress, Secrets, Backstage, SLO) so engineers can see exactly where the service stands.


The Operator's source code would be 2000-4000 lines of Go. The complexity is in the translation logic, the error handling for each external system, and the graceful handling of partial-success states (the Deployment created but the Ingress failing, for example).


The value to engineers: writing a `CurrentsService` resource is 20 lines. Writing the equivalent set of Kubernetes manifests by hand is 400-600 lines, plus the Backstage registration, plus the SLO configuration, plus the secrets wiring. The platform team has absorbed an order of magnitude of complexity.


The value to the platform team: every service in the cluster looks the same. There is no per-service Helm chart that drifts. The platform's defaults are enforced. The catalog is automatically populated. The SLOs are automatically wired. Changes to the platform's defaults (a new security context requirement, a new observability integration) can be rolled out by updating the Operator, not by chasing every team to update their manifests.


This is the platform-engineering payoff: an abstraction that simplifies the engineer's interface and centralizes the platform's discipline.


---


**Q2.** A team at Verdant operates a stateful service (a custom event store) that runs as 5 StatefulSet replicas across 3 zones. They report that during a recent rolling update, the application observed split-brain behavior where two replicas thought they were the leader. Walk through what could have caused this, and what mitigations the platform team should put in place.


Hint
StatefulSet rolling updates have specific semantics that can cause issues if not handled carefully.


**Answer:** The diagnostic walk-through:


**Step 1: Understand the StatefulSet update behavior.** StatefulSets, by default, use `OrderedReady` Pod management: Pods are created, deleted, and updated one at a time in order (`db-0` before `db-1` before `db-2`). During a rolling update, the Pod with the highest ordinal is updated first, then it must reach Ready before the next one. The intent is to give the user a controlled, slow rollout.


A `partition` field in the update strategy can stage rollouts more precisely. `updateStrategy.rollingUpdate.partition: 2` means only Pods with ordinal ≥ 2 are updated; the rest stay at the old revision.


**Step 2: Identify how split-brain occurred.** Several possible causes:


- **Leader election timeout misconfiguration.** The application's leader election timeout was shorter than the time a Pod could be unreachable during a rolling update. When `db-2` was being updated, the cluster's leader election decided `db-2` had failed, elected a new leader, and started serving. When `db-2` came back online with the new image, it may not have re-joined the cluster correctly and thought it was still leader.


- **Network policy or service mesh interaction.** During the Pod restart, the new Pod may have had a different IP. If the application's peer discovery cached the old IP, the new Pod was unreachable from peers and was treated as failed. The new Pod, not seeing peer acknowledgment, may have promoted itself to leader.


- **Persistent volume re-attachment.** StatefulSet Pods have stable volumes, but the re-attachment after a Pod restart takes some time. If the application starts before the volume is fully mounted or before the data is fully replayed, it may behave incorrectly.


- **Application-level state machine bug.** The application's leader election logic may have a bug that surfaces only during specific timing patterns. The rolling update created the timing pattern.


**Step 3: Mitigations the platform team should put in place:**


- **Require a PodDisruptionBudget on stateful workloads with strong consistency requirements.** Set `maxUnavailable: 1` so that voluntary disruptions never take more than one Pod out simultaneously. This is the workload owner's responsibility but the platform team should enforce via policy.


- **Configure `terminationGracePeriodSeconds` appropriately.** Stateful workloads need time to gracefully hand off leadership, finish in-flight transactions, and notify peers. The default of 30 seconds is often too short. The workload's PDB and the StatefulSet's grace period should both reflect the application's actual graceful-shutdown time.


- **Use readiness probes that reflect leader state.** The readiness probe for a leader-elected service should return ready only when the Pod is in a stable state. If the Pod is in the middle of leader handoff, it should be unready and not receive traffic.


- **Add `preStop` lifecycle hooks for graceful handoff.** The pre-stop hook can signal the application to start the leader handoff, wait for the new leader to be elected, and only then exit. This gives the cluster's coordination layer time to stabilize before the Pod terminates.


- **Tune leader election timeouts to match the cluster's network and rolling-update characteristics.** The leader election heartbeat timeout should be significantly longer than the maximum Pod restart time. If a Pod restart takes 30 seconds and the leader election timeout is 10 seconds, leadership will flap during every rolling update.


- **Test rolling updates in non-production with chaos testing.** Verdant should have a test suite that simulates rolling updates under load and verifies no split-brain occurs. The discovery in production indicates this testing was insufficient.


- **Consider using a managed leader election service or substrate that handles this correctly.** If the application's leader election is bespoke, it is a frequent source of bugs. Using etcd, Consul, or Zookeeper for coordination, with battle-tested client libraries, is usually better than rolling your own.


**Step 4: Platform-team-level response.** Beyond the workload-specific fixes, the platform team at Verdant should:


- Document the operational considerations for stateful workloads (PDB requirements, graceful shutdown patterns, leader election timing) so other teams don't make the same mistake.
- Add the patterns to the paved-road StatefulSet template.
- Consider whether the workload should be on a managed equivalent (a managed event store like Pulsar or Kafka via a cloud provider) rather than self-operated on Kubernetes. The split-brain incident is partly a consequence of running a stateful system without the operational maturity it requires. Sometimes the platform-team's right answer is "we should not be running this; let's use a managed service."


The incident becomes a learning artifact for the platform team. The mitigations are technical; the deeper question is whether the workload belongs on the platform at all in its current form, or whether the platform's role should be to recommend and integrate a managed alternative.


---


**Q3.** Sam Reyes at Currents is asked to add a new platform feature: per-tenant ephemeral environments. A stream-aligned team wants to be able to create a Kubernetes namespace with their service deployed (using the `CurrentsService` CRD from Q1), with seeded test data, with a temporary DNS name, that automatically tears down after 24 hours. Design the CRD and outline the Operator behavior.


Hint
This is a composite resource that owns other resources, with a TTL.


**Answer:** The CRD:


```
apiVersion: apiextensions.k8s.io/v1
kind: CustomResourceDefinition
metadata:
  name: ephemeralenvironments.platform.currents.internal
spec:
  group: platform.currents.internal
  versions:
    - name: v1
      served: true
      storage: true
      schema:
        openAPIV3Schema:
          type: object
          required: ["spec"]
          properties:
            spec:
              type: object
              required: ["team", "services"]
              properties:
                team:
                  type: string
                  description: "Owning team; cost is attributed here"
                ttl:
                  type: string
                  default: "24h"
                  description: "Time-to-live; environment is deleted after this duration"
                services:
                  type: array
                  items:
                    type: object
                    required: ["name", "image"]
                    properties:
                      name:
                        type: string
                      image:
                        type: string
                      exposure:
                        type: string
                        enum: ["internal", "ephemeral-internet"]
                        default: "internal"
                seedData:
                  type: object
                  properties:
                    databaseFixtures:
                      type: array
                      items:
                        type: string
                    s3Fixtures:
                      type: array
                      items:
                        type: string
                hostnamePrefix:
                  type: string
                  description: "Generated DNS name will be {prefix}-{random}.ephemeral.currents.app"
            status:
              type: object
              properties:
                phase:
                  type: string
                  enum: ["Provisioning", "Ready", "Expiring", "Error"]
                namespaceName:
                  type: string
                expiresAt:
                  type: string
                  format: date-time
                accessURL:
                  type: string
                serviceStatuses:
                  type: array
                  items:
                    type: object
                    properties:
                      name:
                        type: string
                      ready:
                        type: boolean
  scope: Cluster
  names:
    plural: ephemeralenvironments
    singular: ephemeralenvironment
    kind: EphemeralEnvironment
    shortNames: ["ephem"]
```


Note: `scope: Cluster` because an EphemeralEnvironment creates and owns a Kubernetes namespace, so it cannot live inside one.


A typical engineer-facing instance:


```
apiVersion: platform.currents.internal/v1
kind: EphemeralEnvironment
metadata:
  name: pr-1234-orders-test
spec:
  team: orders-team
  ttl: 8h
  hostnamePrefix: pr-1234-orders
  services:
    - name: orders-api
      image: registry.currents.internal/orders-api:pr-1234
      exposure: ephemeral-internet
    - name: payments-api
      image: registry.currents.internal/payments-api:main
  seedData:
    databaseFixtures: ["fixtures/orders-test-set-1.sql"]
```


What the Operator does:


**1. Create the namespace.** Generate a random suffix: `pr-1234-orders-test-x7q3p`. Create a namespace with that name, with labels indicating the owning team, the parent EphemeralEnvironment, and the expiration time.


**2. Set the expiration.** Compute `expiresAt = now() + ttl`. Store it in the namespace's annotations and in the EphemeralEnvironment's status.


**3. Provision the services.** For each service in the spec, create a `CurrentsService` resource in the new namespace (the CRD from Q1). The CurrentsService Operator from Q1 then provisions the underlying resources.


**4. Provision the database with seed data.** Create a `Database` resource (a separate CRD) for the environment, run the seed scripts against the fresh database. The seed-data step is asynchronous; status reflects whether it has completed.


**5. Provision the DNS name and ingress.** Create a `DnsRecord` resource for the hostname (using the CRD from §6.3). Create an Ingress in the namespace that routes the hostname to the appropriate service. Provision TLS via cert-manager. Use a wildcard certificate `*.ephemeral.currents.app` to avoid having to issue per-environment certificates.


**6. Update status with the access URL.** Once all the services are ready, the seed data is loaded, and the ingress is reachable, set `status.phase: Ready` and `status.accessURL: https://pr-1234-orders-x7q3p.ephemeral.currents.app`. The team's stream-aligned engineer can now use the environment.


**7. Maintain.** Periodically re-reconcile to ensure the underlying resources are healthy. Re-create them if they drift.


**8. Expire and tear down.** A separate periodic reconciliation (or a sidecar timer goroutine in the Operator) checks all EphemeralEnvironments. For each one past its `expiresAt`:


- Set `status.phase: Expiring`.
- Delete the namespace (which cascades to deleting the `CurrentsService` resources, the Deployments, the Services, the Ingress, the Database). Use finalizers on Database to ensure the data is properly cleaned up before the resource is removed.
- Delete the `DnsRecord` resources (the EphemeralEnvironment Operator owns them; deleting the EphemeralEnvironment cascades to deleting them).
- Delete the EphemeralEnvironment resource itself (or keep it as a tombstone for audit purposes, depending on policy).


**9. Cost attribution.** The namespace is labeled with the team identifier; the cluster's FinOps integration (Chapter 24) attributes the cost to that team's budget for the duration of the environment.


The engineer experience: write a 15-line EphemeralEnvironment resource, get a working PR-specific environment with the service, seed data, DNS, and TLS, automatically torn down after the TTL. The platform team has absorbed an enormous amount of operational complexity behind a simple abstraction.


The platform's payoff: this feature enables a development workflow (per-PR ephemeral environments) that would otherwise require teams to wire up themselves. The platform's investment is amortized across every team that uses it. Engineering velocity for the whole organization improves because the friction of creating a real, network-reachable, data-loaded environment for a feature branch drops from "a quarter-long project" to "10 lines of YAML."


### Think Deeper


**Q1.** Operators are sometimes called "Kubernetes-native automation." What would the equivalent be in a non-Kubernetes world? Why has the Operator pattern emerged so strongly in Kubernetes specifically?


**Discussion:** In a non-Kubernetes world, the closest equivalents are:


- **Configuration-management systems with continuous-state enforcement.** Puppet, Chef, and Ansible (in pull-mode) all have the concept of "desired state declared in code; agent on each host enforces it." The reconciliation pattern is present.
- **Provisioning controllers in cloud APIs.** AWS Auto Scaling Groups, GCP Managed Instance Groups: declare a desired group size, the cloud's controller reconciles by adding or removing instances.
- **Custom scripts running on cron.** A 200-line bash script that runs every 5 minutes, checks current state against desired state, and takes action, is a primitive Operator without the framework support.


So the pattern is not unique to Kubernetes. What is unique to Kubernetes is the *infrastructure* that makes the pattern easy to apply:


**1. A unified API.** Kubernetes provides a single API server, a single authentication model, a single resource scheme. The Operator interacts with one set of APIs. In a non-Kubernetes world, an Operator-like tool would have to integrate with multiple disparate APIs (each cloud's API, each service's REST endpoint, each system's CLI). The integration cost is the dominant friction; Kubernetes amortizes it.


**2. Watch primitives.** Kubernetes' API server supports the watch protocol: clients receive a stream of changes to resources. The Operator can react incrementally. In a non-Kubernetes world, the analog is polling, which is harder to do efficiently and reliably.


**3. The CRD mechanism.** Kubernetes makes adding new resource types a structured operation. In a non-Kubernetes world, you would have to invent your own storage, your own API, your own validation, your own client tooling. The CRD mechanism standardizes all of this.


**4. The reconciliation libraries.** controller-runtime, kubebuilder, and the Operator SDK provide reusable infrastructure for writing reconciliation loops: queue management, leader election, rate limiting, status updates, finalizer handling. In a non-Kubernetes world, every Operator-like project would build this from scratch.


The Operator pattern emerged so strongly in Kubernetes because Kubernetes provided the infrastructure that made the pattern cheap. The pattern itself is not new; the implementation cost dropped by 10x or more in the Kubernetes context, which made it economically viable for ordinary teams to write Operators for ordinary domains.


Zooming out: Kubernetes is a platform for building automation. The API surface, the watch protocol, the reconciliation libraries, the CRD mechanism are tools for someone writing automation. Kubernetes does not just run containers; it provides infrastructure for the next layer of automation that sits above containers. This is what makes "Kubernetes as a platform for building platforms" more than a slogan.


The future implication: as AI agents (Chapter 23) increasingly write operational automation, the Operator pattern is the substrate they will produce. An AI agent writing infrastructure automation for a 2030 organization will produce Kubernetes Operators, not bash scripts on cron. The pattern's ergonomics for the agent are the same as for the human; the substrate is suited to automation.


---


**Q2.** What is the strongest argument that CRDs and Operators have made Kubernetes more complex than it needed to be?


**Discussion:** The strongest version:


CRDs and Operators have turned Kubernetes from a workload orchestrator into a general-purpose control plane for everything. This sounds powerful but is also a source of fragmentation. Each team builds its own Operator for its own abstraction. Each Operator has its own reconciliation logic, its own status fields, its own error-handling semantics. The Kubernetes API surface in a mature deployment becomes a patchwork of dozens or hundreds of custom resources, each with its own quirks.


The complexity has consequences:


- **Operational burden grows.** Each Operator is a service that has to be installed, configured, upgraded, monitored, and debugged. A platform with 30 Operators is operating 30 small services on top of the cluster.
- **Failure modes multiply.** An Operator can crash, run out of memory, get throttled, get stuck on a bad input. The cluster's apparent behavior depends on the health of all the controllers. Debugging "why is my custom resource stuck" requires understanding which controller owns it, why the controller is not reconciling, and what state the world is in.
- **Conceptual surface area grows.** A new engineer joining a Kubernetes-mature organization has to learn not just Kubernetes' built-in resources but also the platform's custom resources, the third-party Operators' resources, the cloud provider's CRDs (when running on managed Kubernetes). The vocabulary is large.
- **Coupling becomes implicit.** Operators interact with each other through Kubernetes resources. A change in one Operator's behavior can affect resources another Operator depends on. The coupling is real but not always visible in any single Operator's code.


The argument's force: Kubernetes' original promise was simplicity through standardization. CRDs and Operators reintroduce the diversity that standardization was supposed to eliminate. Every organization ends up with its own bespoke API surface that does not transfer between organizations.


The counter-argument:


The bespoke API surface is the point. Different organizations have different operational concerns, and CRDs let those concerns be encoded explicitly rather than left as tacit knowledge. The alternative (every organization using only built-in resources) would force operational concerns into ad-hoc scripts, README files, and tribal knowledge, which is worse than encoded as Operators.


The complexity is real but it is the complexity of running real systems. The pre-CRD world had the same complexity hidden in operational practices; CRDs make it visible. Visibility is good even when it reveals complexity.


The honest synthesis:


CRDs and Operators are a net positive when used disciplined. The discipline includes:


- Use upstream Operators where they exist; do not build your own.
- Limit custom CRDs to organization-specific abstractions that warrant their own resource type.
- Keep Operators well-maintained; they are services with operational burden.
- Document the CRDs as part of the platform's product documentation.


Used without discipline, CRDs and Operators are how a platform team builds an unmaintainable mess of bespoke automation that future engineers cannot understand. The pattern is powerful and dangerous; the platform team's job is to use the power without falling into the danger.


---


**Q3.** Predict the trajectory of "the Kubernetes alternative" market by 2030. Does it grow? Shrink? Stabilize?


**Discussion:** The most likely trajectory is "stabilization with niche growth."


**Kubernetes' dominance for general-purpose orchestration is likely to persist.** The ecosystem advantage compounds; the engineer pool grows; the cloud-native standards continue to converge on Kubernetes. New general-purpose orchestrators have a hard time gaining ground because the switching cost from Kubernetes is high and the alternatives have to offer compelling value.


**Niche alternatives will grow in their specific niches.**


- **Edge / IoT.** K3s and similar lightweight alternatives are growing as edge deployments become more common. The edge market may be larger by decade's end than today's data-center Kubernetes market, with K3s-style distributions dominant at the edge.
- **Confidential computing.** Specialized runtimes (Kata Containers, Confidential Containers) integrate with Kubernetes but represent a different approach to isolation. They will grow as regulatory and competitive pressures push toward stronger isolation.
- **AI / GPU workloads.** Specialized orchestration for AI workloads (Volcano, Kueue, NVIDIA's GPU Operator stack) is growing. These are not Kubernetes alternatives; they are Kubernetes specializations.
- **Wasm-first runtimes.** For workloads that fit Wasm's model, Wasm-first runtimes (Spin, wasmCloud, possibly future alternatives) may grow as a distinct category. They overlap with serverless more than with general orchestration.


**Nomad's trajectory is uncertain.** The HashiCorp license situation in 2023-2024 created adoption friction. As of 2026, Nomad is healthy but not growing fast. It may stabilize as a strong choice in HashiCorp-aligned organizations without growing significantly beyond that. The forked-Terraform-becomes-OpenTofu pattern has not happened to Nomad, which is somewhat surprising; if it does happen, Nomad's trajectory could change.


**Cloud-managed alternatives (ECS, Cloud Run, App Service, Container Apps) will continue.** They serve organizations that want simplicity over portability. As serverless container offerings mature, the boundary between "managed container service" and "serverless function platform" blurs. Organizations that don't need Kubernetes will increasingly land on managed serverless containers rather than ECS-style services; ECS itself may become a legacy AWS offering, with Fargate-direct services replacing it.


**A new category may emerge: "agent-managed Kubernetes."** AI agents that handle Kubernetes operations (Chapter 23) may produce a class of "managed Kubernetes" that requires far less operational engagement than current managed Kubernetes (EKS, GKE, AKS). Operating Kubernetes may come to feel more like operating ECS, because most decisions are made by an agent that operates the cluster on the customer's behalf. This is not a Kubernetes alternative; it is Kubernetes with the operational burden largely absorbed.


The broader trend: the operational complexity Kubernetes imposes is being attacked from multiple angles — managed services that hide it, lightweight distributions that reduce it, agentic management that automates it. The "Kubernetes complexity" objection will weaken because the complexity will increasingly be someone else's problem, making Kubernetes' dominance more secure rather than less.


A platform engineer late in the decade will still know Kubernetes deeply but will spend less time hand-operating it. The time goes to higher-leverage work: extending the platform with CRDs, governing the AI agents that operate the cluster, deciding what to absorb and what to refuse to own. The practice continues; the artifact's operational character changes.


## Chapter Summary


This chapter extended Kubernetes from "an orchestrator of built-in resources" to "a platform substrate for building platforms." Custom Resource Definitions add new resource types; Operators provide the controllers that make those resources mean something. The composition turns the Kubernetes API into the platform team's product surface.


Workflow #3 traced a custom Operator that manages DNS records via Cloudflare. The pattern generalizes: any external resource (cloud databases, S3 buckets, monitoring dashboards, billing systems) can be exposed through a CRD and managed by an Operator. Chapter 10 returns to this with Crossplane, which generalizes the pattern.


We engaged the Kubernetes alternatives honestly. Nomad is a serious choice for organizations with heterogeneous workloads and HashiCorp alignment. K3s and K0s are the right answer for edge and resource-constrained environments. AWS ECS and the cloud-managed container services are the right answer for organizations fully committed to one cloud who value simplicity over portability.


The Kelsey Hightower critique deserves engagement, not dismissal. Kubernetes is over-applied below a certain organizational scale; appropriate above it. The platform engineer's job is to identify which side of the threshold their organization is on and to recommend accordingly.


The Platform Discipline Check for Part II closed the discussion: the platform team owns the runtime substrate, exposes a paved-road deployment surface, and refuses to own per-service business logic or per-team customization.


Part III begins next. Chapter 7 turns to service mesh architecture, the next layer of complexity above Kubernetes. We will distinguish architecture from product, examine the sidecar versus sidecar-less debate honestly, and identify the three decision criteria for when a mesh adds value. Chapter 8 follows with Cilium and eBPF as the modern networking platform, and Chapter 9 looks at edge compute platforms from the platform-engineering view. The container-and-Kubernetes foundation from Part II is now in place; Part III layers networking on top.

© Socratopia — socratopia.app← PreviousKubernetes as Operating SystemNext →Service Mesh Architecture•*Now that Part II closes with the discipline check, want to walk through your own cluster together and ask the honest question: is Kubernetes really the right substrate here, or did it just become the default?

Download FreeSocratopia · No reading required · No language barrier