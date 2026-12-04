---
id: worker-pool
sidebar_label: Worker Pool and Session
sidebar_position: 6
title: Step 6 - Worker Pool and Session
description: WorkerPool, sandbox image, session template and its golden snapshot for CodeMinions
pagination_prev: admin/deployment/extensions/codeminions/codemie-access
pagination_next: admin/deployment/extensions/codeminions/integration-gateway
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Step 6: Worker Pool and Session

Each CodeMinions session runs in a sandbox on a worker pod. This step creates the worker pods and the session template
that every session starts from.

## What Is Deployed

<div className="table-nowrap-1">

| Part                              | Contents                                                                                                                                         |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Release `agent-substrate-cr`      | <ul><li>WorkerPool `codeminions` in namespace `codemie-actors`: the worker pods of the sessions</li></ul>                                        |
| ActorTemplate `session-host`      | <ul><li>The template of every session: sandbox image and resources</li><li>Kept in the Agent Substrate database, in atespace `codemie`</li></ul> |
| Golden snapshot of `session-host` | <ul><li>Built from the sandbox image when the template is created</li><li>Kept in the snapshot bucket: each session starts from it</li></ul>     |

</div>

![CodeMinions deployment progress after Step 6](./images/codeminions-progress-step-6.drawio.png)

:::info Workers and sessions

One worker holds one running session. N concurrent sessions need N workers, plus one more while the golden snapshot is
built. Suspended sessions hold no worker: their state is kept in the snapshot bucket.

:::

## Values

### Worker Pool

`agent-substrate-cr/values.yaml` describes the WorkerPool `codeminions`.

```yaml title="agent-substrate-cr/values.yaml"
workerPool:
  name: codeminions
  labels:
    workload: codeminions
  replicas: 1
  workerImage: ghcr.io/agent-substrate/substrate/ateworker-gvisor:v1.0.1
  template:
    resources:
      limits:
        cpu: '2'
        memory: 3584Mi
      requests:
        cpu: 250m
        memory: 3584Mi
```

- `replicas`: one worker for each session that runs at the same time, plus one for the golden snapshot build. Example:
  10 concurrent sessions need 11 workers.
- `template.resources`: the memory limit is the capacity of a worker: 3 GiB of the session plus the gVisor overhead and
  a reserve. Memory cannot be compressed, so the request equals the limit. Change it together with the resources of the
  template.
- `labels`: the ActorTemplate selects the pool by them. Keep them equal to `workerSelector` in `actor-template.yaml`.
- `workerImage`: keep its tag equal to the Agent Substrate version.

### Sandbox Image

`atelet` pulls the images of the sandboxes itself, not kubelet, so `imagePullSecrets` do not apply. A private sandbox
image must be in the ECR of the cluster account: `atelet` pulls it with the IAM role of Agent Substrate.

Copy the sandbox image into ECR, for example with `crane`, and take its digest:

```bash
REGISTRY=<account-id>.dkr.ecr.<region>.amazonaws.com
aws ecr create-repository --repository-name codeminions-runtime-sandbox
aws ecr get-login-password | crane auth login "$REGISTRY" -u AWS --password-stdin
crane copy <source-image>:<tag> "$REGISTRY/codeminions-runtime-sandbox:<tag>"
crane digest "$REGISTRY/codeminions-runtime-sandbox:<tag>"
```

### Session Template

`agent-substrate-cr/actor-template.yaml` describes the ActorTemplate `session-host`. Set the sandbox image there,
pinned by digest: Agent Substrate refuses a tag.

```yaml title="agent-substrate-cr/actor-template.yaml"
metadata:
  atespace: codemie
  name: session-host
workerSelector:
  matchLabels:
    workload: codeminions
containers:
  - name: session-host
    image: <account-id>.dkr.ecr.<region>.amazonaws.com/codeminions-runtime-sandbox@sha256:<digest>
resources:
  limits:
    cpuMillicores: 2000
    memoryBytes: 3221225472
```

`resources.limits` must fit into the memory limit of a worker, see [Worker Pool](#worker-pool).

:::warning The template cannot be changed

An ActorTemplate is immutable. To change any field, a new image included, delete the sessions of the template and the
template, then create it again:

```bash
kubectl ate delete actor-template session-host -a codemie
```

The deployment script keeps an existing template and only reports a different image.

:::

## Deploy

<Tabs>
<TabItem value="script" label="Script" default>

Nothing to run here: the deployment script installs this step in the run of [Step 7](./integration-gateway.md#deploy).
Configure the [values](#values) of this page and continue with [Step 7](./integration-gateway.md).

</TabItem>
<TabItem value="manual" label="Manual">

1. Install the worker pool:

   ```bash
   helm upgrade --install agent-substrate-cr agent-substrate-cr/. \
     --namespace codemie-actors --create-namespace \
     --values agent-substrate-cr/values.yaml \
     --wait --timeout 900s
   ```

2. Wait until the workers are ready, see [Check](#check), step 1.

3. Create the session template:

   ```bash
   kubectl ate create actor-template -f agent-substrate-cr/actor-template.yaml
   ```

4. Wait for its golden snapshot, see [Check](#check), step 2. Agent Substrate pulls the sandbox image and builds the
   snapshot, which takes a few minutes.

</TabItem>
</Tabs>

## Check

1. The workers are ready:

   ```bash
   kubectl -n codemie-actors get workerpool codeminions
   ```

   Example output:

   ```text
   NAME          DESIRED   REPLICAS   READY   SANDBOXCONFIG    RESOLVED   AGE
   codeminions   1         1          1       gvisor-default   True       5m
   ```

   `READY` must equal `DESIRED`.

2. The golden snapshot is built. Repeat the command until the output contains `goldenTag`:

   ```bash
   kubectl ate get actor-template session-host -a codemie -o yaml | grep -E 'goldenTag|errorMessage'
   ```

   `errorMessage` means that the build failed: the message gives the reason. To see the build on the worker:

   ```bash
   kubectl -n codemie-actors logs -l ate.dev/worker-pool=codeminions
   ```

## Next Steps

Continue with [Step 7: Integration Gateway](./integration-gateway.md).
