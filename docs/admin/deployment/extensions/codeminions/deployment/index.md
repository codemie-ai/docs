---
id: deployment-overview
sidebar_label: Deployment
sidebar_position: 5
title: Step 5 - Deployment
description: Deploy CodeMinions using automated or manual methods
pagination_prev: admin/deployment/extensions/codeminions/configure-values
pagination_next: admin/deployment/extensions/codeminions/deployment/automated-deployment
---

# Step 5: Deployment

Choose one of the following methods to deploy CodeMinions. **Automated Deployment** is recommended: the deployment
script creates the Secrets and the database roles, deploys the components in the right order and waits for each of
them.

## What Is Deployed

CodeMinions are deployed in the following order. Each component depends on the ones before it.

<div className="table-nowrap-2">

| Component                         | Namespace                                            | What it includes                                                                                                                                                      |
| --------------------------------- | ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LiteLLM                           | `litellm`                                            | <ul><li>Model calls of the sessions, if LiteLLM is not installed yet</li></ul>                                                                                        |
| agentgateway                      | `agentgateway-system`                                | <ul><li>Gateway API and agentgateway CRDs</li><li>agentgateway controller</li></ul>                                                                                   |
| Agent Substrate                   | `ate-system`<br />`podcertificate-controller-system` | <ul><li>Key pools and the RDS CA bundle, see [Step 3](../certificates.md)</li><li>CRDs</li><li>Database roles and schema</li><li>Agent Substrate components</li></ul> |
| Backend access to Agent Substrate | `codemie`                                            | <ul><li>Label `ate.dev/api-access=true` on the CodeMie namespace</li><li>Atespace `codemie` and its access policy</li></ul>                                           |
| Worker pool                       | `codemie-actors`                                     | <ul><li>WorkerPool `codeminions`</li></ul>                                                                                                                            |
| Session template                  | Agent Substrate API                                  | <ul><li>ActorTemplate `session-host`</li><li>Its golden snapshot, built from the sandbox image</li></ul>                                                              |
| Integration gateway certificates  | `codemie`<br />`agentgateway-system`                 | <ul><li>Server certificate of the backend listener</li><li>Client certificate of agentgateway</li></ul>                                                               |
| agentgateway routes               | `agentgateway-system`                                | <ul><li>Gateway with listeners `a-int` and `a-llm`</li><li>CodeMinions routes and policies</li></ul>                                                                  |
| Trust bundle                      | `codemie`                                            | <ul><li>ConfigMap `codemie-trust-bundle`: public roots plus the Agent Substrate CA</li></ul>                                                                          |
| CodeMie backend                   | `codemie`                                            | <ul><li>`codemie-api` with the CodeMinions settings</li></ul>                                                                                                         |

</div>

:::info Order of the components

- The agentgateway routes are deployed after Agent Substrate: they need its CA and the client certificate of the
  gateway.
- The CodeMie backend is deployed last: its pod does not start without the listener certificate and the trust bundle.
- The golden snapshot is built from the sandbox image when the template is created. The script waits for it up to 15
  minutes.

:::

## Deployment Options

### Option A: Automated Deployment (Recommended)

The deployment script `helm-charts.sh` of the `codemie-helm-charts` repository handles the deployment, including:

- Key pools, RDS CA bundle and integration gateway certificates
- Database roles and schema of Agent Substrate
- Helm charts of Agent Substrate and agentgateway
- Atespace, worker pool and session template of the CodeMie backend

For detailed instructions, see [Automated Deployment](./automated-deployment.md).

### Option B: Manual Deployment

Manual deployment gives you control over each step and is recommended if you need to integrate it into custom
automation pipelines.

For step-by-step instructions, see [Manual Deployment](./manual-deployment.md).

## Next Steps

Continue with [Automated Deployment](./automated-deployment.md) or [Manual Deployment](./manual-deployment.md), then
with [Step 6: Enable and Verify](../enable-and-verify.md).
