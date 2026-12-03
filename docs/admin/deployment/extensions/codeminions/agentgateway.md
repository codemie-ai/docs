---
id: agentgateway
sidebar_label: Agentgateway
sidebar_position: 3
title: Step 3 - Agentgateway
description: Gateway API CRDs, agentgateway CRDs and the agentgateway controller for CodeMinions
pagination_prev: admin/deployment/extensions/codeminions/cloud-resources
pagination_next: admin/deployment/extensions/codeminions/agent-substrate
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Step 3: Agentgateway

The sandboxes reach the integrations and the LLM through agentgateway. This step installs its controller. The gateway
itself and the CodeMinions routes come later, in [Step 7: Integration Gateway](./integration-gateway.md):
they need Agent Substrate.

## What Is Deployed

<div className="table-nowrap-1">

| Part                          | Contents                                                                                                                                  |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Gateway API CRDs v1.6.3       | <ul><li>`GatewayClass`, `Gateway`, `HTTPRoute`, `GRPCRoute`, `ReferenceGrant`</li><li>Cluster-wide, installed only when missing</li></ul> |
| Release `agentgateway-crds`   | <ul><li>`AgentgatewayBackend`, `AgentgatewayPolicy`, `AgentgatewayParameters`, `AgentgatewayModel`</li></ul>                              |
| Release `agentgateway` v1.7.0 | <ul><li>The agentgateway controller</li><li>On start, it creates `GatewayClass agentgateway`</li></ul>                                    |

</div>

Both releases go to the namespace `agentgateway-system`.

![CodeMinions deployment progress after Step 3](./images/codeminions-progress-step-3.drawio.png)

:::info Gateway API CRDs

Every Gateway API controller of the cluster shares these CRDs. If they are already installed, the existing version
stays.

:::

## Values

No changes are needed: `agentgateway/values.yaml` keeps the upstream defaults. Upstream settings go under the
`agentgateway` key. To list them:

```bash
helm show values oci://cr.agentgateway.dev/charts/agentgateway --version v1.7.0
```

## Deploy

Run the commands from the root of the `codemie-helm-charts` repository.

<Tabs>
<TabItem value="script" label="Script" default>

Install this step with the deployment script:

```bash
bash helm-charts.sh --cloud aws --version x.y.z --mode all --optional agentgateway
```

With `agentgateway` alone in `--optional`, the script installs only the CRDs and the controller. The gateway and the
CodeMinions routes come in [Step 7: Integration Gateway](./integration-gateway.md).

:::warning CodeMie API in the same run

`--mode all` ends with the deploy of `codemie-api`. Until [Step 8: CodeMie API](./codemie-api.md), keep its
CodeMinions settings commented out, otherwise the backend pod does not start and the run fails there. See
[Step 8: Values](./codemie-api.md#values).

:::

</TabItem>
<TabItem value="manual" label="Manual">

1. Check whether the Gateway API CRDs are already installed:

   ```bash
   kubectl get crd gateways.gateway.networking.k8s.io
   ```

   If they are, the output lists the CRD. Skip the next step:

   ```text
   NAME                                 SCOPE        VERSIONS              CREATED AT
   gateways.gateway.networking.k8s.io   Namespaced   v1(storage),v1beta1   2026-11-25T15:43:21Z
   ```

   If they are not, the output is `Error from server (NotFound)`.

2. Install the Gateway API CRDs, only if the previous check returned `NotFound`:

   ```bash
   kubectl apply --server-side \
     -f https://github.com/kubernetes-sigs/gateway-api/releases/download/v1.6.3/standard-install.yaml
   ```

3. Install the agentgateway CRDs:

   ```bash
   helm upgrade --install agentgateway-crds agentgateway-crds/. \
     --namespace agentgateway-system --create-namespace \
     --values agentgateway-crds/values.yaml \
     --dependency-update --wait --timeout 900s
   ```

4. Install the agentgateway controller:

   ```bash
   helm upgrade --install agentgateway agentgateway/. \
     --namespace agentgateway-system \
     --values agentgateway/values.yaml \
     --dependency-update --wait --timeout 900s
   ```

</TabItem>
</Tabs>

## Check

1. The controller is running:

   ```bash
   kubectl -n agentgateway-system get deployment agentgateway
   ```

   Example output:

   ```text
   NAME           READY   UP-TO-DATE   AVAILABLE   AGE
   agentgateway   1/1     1            1           2m
   ```

2. The controller has accepted its `GatewayClass`:

   ```bash
   kubectl get gatewayclass agentgateway
   ```

   Example output:

   ```text
   NAME           CONTROLLER                      ACCEPTED   AGE
   agentgateway   agentgateway.dev/agentgateway   True       2m
   ```

   `ACCEPTED` must be `True`.

## Next Steps

Continue with [Step 4: Agent Substrate](./agent-substrate.md).
