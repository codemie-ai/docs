---
id: codemie-api
sidebar_label: CodeMie API
sidebar_position: 8
title: Step 8 - CodeMie API
description: CodeMinions settings and deploy of the CodeMie backend
pagination_prev: admin/deployment/extensions/codeminions/integration-gateway
pagination_next: admin/deployment/extensions/codeminions/enable-and-verify
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Step 8: CodeMie API

This step connects the CodeMie backend to Agent Substrate and agentgateway. CodeMinions stay switched off until
[Step 9: Enable and Verify](./enable-and-verify.md).

## What Is Deployed

<div className="table-nowrap-1">

| Part                  | Contents                                                                                                                                           |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Release `codemie-api` | <ul><li>The backend with the CodeMinions settings</li><li>Its internal listener on port `8443` and Service `codemie-integration-gateway`</li></ul> |

</div>

![CodeMinions deployment progress after Step 8](./images/codeminions-progress-step-8.drawio.png)

CodeMinions call the model through LiteLLM: it must be installed, for example with `--optional litellm` of the
deployment script.

## Values

`codemie-api/values-aws.yaml` holds the CodeMinions settings of the backend:

- in `extraEnv`: the `CODEMINIONS_*` and `INTEGRATION_GATEWAY_*` variables;
- in `extraVolumeMounts` and `extraVolumes`: `substrate-podidentity`, `substrate-servicedns` and
  `integration-gateway-listener`.

The blocks are described below.

### LiteLLM

The `/llm/` route of the backend exists only with `LLM_PROXY_ENABLED`, and without the spend uploader the chat shows
no turn cost.

```yaml title="codemie-api/values-aws.yaml"
extraEnv:
  # ...
  # highlight-start
  - name: LLM_PROXY_ENABLED
    value: "true"
  # highlight-end
  # ...
  # highlight-start
  - name: LITELLM_SPEND_UPLOADER_ENABLED
    value: "true"
  # highlight-end
  # ...
```

<div className="table-nowrap-1">

| Variable                         | Default | Value  |
| -------------------------------- | ------- | ------ |
| `LLM_PROXY_ENABLED`              | `false` | `true` |
| `LITELLM_SPEND_UPLOADER_ENABLED` | `false` | `true` |

</div>

### Agent Substrate Connection

The backend reaches the Agent Substrate API and `atenet-router` over mTLS, with the certificates from the projected
volumes.

```yaml title="codemie-api/values-aws.yaml"
extraEnv:
  # ...
  # highlight-start
  - name: CODEMINIONS_SANDBOX_PROVIDER
    value: "substrate"
  - name: CODEMINIONS_SUBSTRATE_ENDPOINT
    value: "api.ate-system.svc:443"
  - name: CODEMINIONS_SUBSTRATE_CA_PATH
    value: "/run/substrate/servicedns/ca.crt"
  - name: CODEMINIONS_SUBSTRATE_BUNDLE_PATH
    value: "/run/substrate/podidentity/credential-bundle.pem"
  - name: CODEMINIONS_SUBSTRATE_ATESPACE
    value: "codemie"
  - name: CODEMINIONS_SUBSTRATE_TEMPLATE
    value: "session-host"
  - name: CODEMINIONS_SUBSTRATE_VERSION
    value: "v1.0.1"
  - name: CODEMINIONS_ROUTER_BASE_URL
    value: "https://atenet-router.ate-system.svc:443"
  - name: CODEMINIONS_ROUTER_TLS_SERVER_NAME
    value: "atenet-router.ate-system.svc"
  - name: CODEMINIONS_ROUTER_CA_PATH
    value: "/run/substrate/servicedns/ca.crt"
  - name: CODEMINIONS_ROUTER_BUNDLE_PATH
    value: "/run/substrate/podidentity/credential-bundle.pem"
  # highlight-end
  # ...
```

<div className="table-nowrap-1">

| Variable                             | Default | Value                                              |
| ------------------------------------ | ------- | -------------------------------------------------- |
| `CODEMINIONS_SANDBOX_PROVIDER`       | `""`    | `substrate`                                        |
| `CODEMINIONS_SUBSTRATE_ENDPOINT`     | `""`    | `api.ate-system.svc:443`                           |
| `CODEMINIONS_SUBSTRATE_CA_PATH`      | `""`    | `/run/substrate/servicedns/ca.crt`                 |
| `CODEMINIONS_SUBSTRATE_BUNDLE_PATH`  | `""`    | `/run/substrate/podidentity/credential-bundle.pem` |
| `CODEMINIONS_SUBSTRATE_ATESPACE`     | `""`    | `codemie`                                          |
| `CODEMINIONS_SUBSTRATE_TEMPLATE`     | `""`    | `session-host`                                     |
| `CODEMINIONS_SUBSTRATE_VERSION`      | `""`    | `v1.0.1`                                           |
| `CODEMINIONS_ROUTER_BASE_URL`        | `""`    | `https://atenet-router.ate-system.svc:443`         |
| `CODEMINIONS_ROUTER_TLS_SERVER_NAME` | `""`    | `atenet-router.ate-system.svc`                     |
| `CODEMINIONS_ROUTER_CA_PATH`         | `""`    | `/run/substrate/servicedns/ca.crt`                 |
| `CODEMINIONS_ROUTER_BUNDLE_PATH`     | `""`    | `/run/substrate/podidentity/credential-bundle.pem` |

</div>

- `CODEMINIONS_SUBSTRATE_ATESPACE` and `CODEMINIONS_SUBSTRATE_TEMPLATE` must match `metadata` of `actor-template.yaml`,
  see [Step 6](./worker-pool.md#session-template).
- `CODEMINIONS_SUBSTRATE_VERSION`: the installed Agent Substrate release. The backend accepts v1.0.x only.

### Gateway Entries

The addresses of the gateway listeners as the sandbox sees them. Without them a session does not start.

```yaml title="codemie-api/values-aws.yaml"
extraEnv:
  # ...
  # highlight-start
  - name: CODEMINIONS_GATEWAY_BASE_URL
    value: "http://agentgateway-proxy.agentgateway-system.svc.cluster.local:8080"
  - name: CODEMINIONS_LLM_BASE_URL
    value: "http://agentgateway-proxy.agentgateway-system.svc.cluster.local:8081/llm"
  - name: CODEMINIONS_ALLOW_HTTP_EGRESS
    value: "true"
  # highlight-end
  # ...
```

<div className="table-nowrap-1">

| Variable                        | Default | Value                                                                      |
| ------------------------------- | ------- | -------------------------------------------------------------------------- |
| `CODEMINIONS_GATEWAY_BASE_URL`  | `""`    | `http://agentgateway-proxy.agentgateway-system.svc.cluster.local:8080`     |
| `CODEMINIONS_LLM_BASE_URL`      | `""`    | `http://agentgateway-proxy.agentgateway-system.svc.cluster.local:8081/llm` |
| `CODEMINIONS_ALLOW_HTTP_EGRESS` | `false` | `true`                                                                     |

</div>

- The ports must match the listeners of [Step 7](./integration-gateway.md#values).
- The listeners use `http` inside the cluster, so `CODEMINIONS_ALLOW_HTTP_EGRESS` must be `true`.
- A suspended session keeps these addresses. After they change, the suspended sessions cannot be resumed: start them
  anew.

### Session Housekeeping

Cleanup of orphan sandboxes and the shutdown wait of the backend.

```yaml title="codemie-api/values-aws.yaml"
extraEnv:
  # ...
  # highlight-start
  - name: CODEMINIONS_ORPHAN_DELETE
    value: "true"
  - name: CODEMINIONS_SHUTDOWN_DRAIN_S
    value: "15"
  # highlight-end
  # ...
```

<div className="table-nowrap-1">

| Variable                       | Default | Value  |
| ------------------------------ | ------- | ------ |
| `CODEMINIONS_ORPHAN_DELETE`    | `false` | `true` |
| `CODEMINIONS_SHUTDOWN_DRAIN_S` | `20`    | `15`   |

</div>

- `CODEMINIONS_ORPHAN_DELETE`: the backend deletes Agent Substrate actors that have no session record. With `false` it
  only reports them. Safe while one CodeMie database uses the atespace: the actors of a second installation look like
  orphans to it.
- `CODEMINIONS_SHUTDOWN_DRAIN_S`: seconds the shutdown waits for snapshot steps. The whole stop must fit the 30 s grace
  period of the pod.

### Internal Listener

agentgateway calls the backend on its internal listener, port `8443`, over mTLS.

```yaml title="codemie-api/values-aws.yaml"
extraEnv:
  # ...
  # highlight-start
  - name: INTEGRATION_GATEWAY_LISTENER_HOST
    value: "0.0.0.0"
  - name: INTEGRATION_GATEWAY_LISTENER_PORT
    value: "8443"
  - name: INTEGRATION_GATEWAY_TLS_BUNDLE_PATH
    value: "/run/integration-gateway/bundle.pem"
  - name: INTEGRATION_GATEWAY_CLIENT_CA_PATH
    value: "/run/integration-gateway/client-ca.crt"
  - name: INTEGRATION_GATEWAY_CALLER_ISSUERS
    value: '[{"kind":"sandbox","issuer":"https://idp.ate-system.svc","jwks_uri":"https://idp.ate-system.svc/openid/v1/jwks"}]'
  - name: INTEGRATION_GATEWAY_CALLER_CA_PATH
    value: "/run/substrate/servicedns/ca.crt"
  # highlight-end
  # ...
```

<div className="table-nowrap-1">

| Variable                              | Default | Value                                               |
| ------------------------------------- | ------- | --------------------------------------------------- |
| `INTEGRATION_GATEWAY_LISTENER_HOST`   | `""`    | `0.0.0.0`                                           |
| `INTEGRATION_GATEWAY_LISTENER_PORT`   | `0`     | `8443`                                              |
| `INTEGRATION_GATEWAY_TLS_BUNDLE_PATH` | `""`    | `/run/integration-gateway/bundle.pem`               |
| `INTEGRATION_GATEWAY_CLIENT_CA_PATH`  | `""`    | `/run/integration-gateway/client-ca.crt`            |
| `INTEGRATION_GATEWAY_CALLER_ISSUERS`  | `""`    | Issuer `https://idp.ate-system.svc`, kind `sandbox` |
| `INTEGRATION_GATEWAY_CALLER_CA_PATH`  | `""`    | `/run/substrate/servicedns/ca.crt`                  |

</div>

- Set all `INTEGRATION_GATEWAY_*` variables together: the listener does not start with a part of them.
- `INTEGRATION_GATEWAY_CALLER_ISSUERS`: the issuer of the sandbox tokens, `ate-idp-server`. It must not overlap
  `JWKS_TRUSTED_ISSUERS`.
- `INTEGRATION_GATEWAY_CALLER_CA_PATH`: the CA the backend trusts when it downloads the public keys of the sandbox
  tokens from `https://idp.ate-system.svc`. Its certificate is signed by the Agent Substrate CA, the same file as
  `CODEMINIONS_SUBSTRATE_CA_PATH`. The CA replaces the public roots for these downloads only; other outbound HTTPS
  calls of the backend keep the public roots. The backend reads the file once at start: a missing or invalid file
  keeps the listener stopped.

The Service of the listener is in `extraObjects`. Its name and port must match `codeminions.backend` of
[Step 7](./integration-gateway.md#values).

```yaml title="codemie-api/values-aws.yaml"
extraObjects:
  # ...
  # highlight-start
  - apiVersion: v1
    kind: Service
    metadata:
      name: codemie-integration-gateway
    spec:
      type: ClusterIP
      selector:
        app.kubernetes.io/name: codemie
        app.kubernetes.io/instance: codemie-api
      ports:
        - name: https
          port: 8443
          targetPort: 8443
          protocol: TCP
  # highlight-end
  # ...
```

### Volumes

<div className="table-nowrap-2">

| Volume                         | Mount path                   | Contents                                                                                                        |
| ------------------------------ | ---------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `substrate-podidentity`        | `/run/substrate/podidentity` | <ul><li>Client certificate of the backend pod, issued by Agent Substrate</li></ul>                              |
| `substrate-servicedns`         | `/run/substrate/servicedns`  | <ul><li>CA of the `ate-api-server`, `atenet-router` and `ate-idp-server` certificates</li></ul>                 |
| `integration-gateway-listener` | `/run/integration-gateway`   | <ul><li>Server certificate of the internal listener</li><li>CA of the agentgateway client certificate</li></ul> |

</div>

The first two are projected volumes: kubelet writes the certificates there and renews them. The backend pod does not
start while a volume source is missing.

```yaml title="codemie-api/values-aws.yaml"
extraVolumeMounts: |
  - name: codemie-custom-customer-config
    mountPath: /app/config/customer
  # highlight-start
  - name: substrate-podidentity
    mountPath: /run/substrate/podidentity
    readOnly: true
  - name: substrate-servicedns
    mountPath: /run/substrate/servicedns
    readOnly: true
  - name: integration-gateway-listener
    mountPath: /run/integration-gateway
    readOnly: true
  # highlight-end

extraVolumes: |
  - name: codemie-custom-customer-config
    configMap:
      name: codemie-custom-customer-config
  # highlight-start
  - name: substrate-podidentity
    projected:
      sources:
        - podCertificate:
            signerName: podidentity.podcert.ate.dev/identity
            keyType: ECDSAP256
            credentialBundlePath: credential-bundle.pem
  - name: substrate-servicedns
    projected:
      sources:
        - clusterTrustBundle:
            signerName: servicedns.podcert.ate.dev/identity
            labelSelector:
              matchLabels:
                podcert.ate.dev/canarying: live
            path: ca.crt
  - name: integration-gateway-listener
    secret:
      secretName: codemie-integration-gateway-listener
  # highlight-end
```

## Deploy

Deploy the backend from the root of the `codemie-helm-charts` repository:

<Tabs>
<TabItem value="script" label="Script" default>

```bash
bash helm-charts.sh --cloud aws --version x.y.z --mode update
```

</TabItem>
<TabItem value="manual" label="Manual">

```bash
set -a; source deployment_outputs.env; set +a
HELM_CHART_REGISTRY=$(sed -n 's/^HELM_CHART_REGISTRY="\(.*\)"$/\1/p' helm-charts.sh)

helm upgrade --install codemie-api "$HELM_CHART_REGISTRY/codemie" \
  --version x.y.z \
  --namespace codemie \
  --values codemie-api/values-aws.yaml \
  --set "serviceAccount.annotations.eks\.amazonaws\.com/role-arn=${EKS_AWS_ROLE_ARN}" \
  --wait --timeout 600s
```

</TabItem>
</Tabs>

:::info Agent Substrate CA replaced

The backend reads `INTEGRATION_GATEWAY_CALLER_CA_PATH` once at start. After the Agent Substrate CA is replaced,
restart the backend:

```bash
kubectl -n codemie rollout restart deployment/codemie
```

:::

## Check

1. The backend is running:

   ```bash
   kubectl -n codemie rollout status deployment/codemie
   ```

   Example output:

   ```text
   deployment "codemie" successfully rolled out
   ```

2. The internal listener started, and CodeMinions are still switched off:

   ```bash
   kubectl -n codemie logs deployment/codemie | grep -E 'Integration gateway listener|CodeMinions feature'
   ```

   Example output:

   ```text
   Integration gateway listener started on port 8443
   CodeMinions feature is off; the owner is not started and nothing is claimed, renewed or polled
   ```

## Next Steps

Continue with [Step 9: Enable and Verify](./enable-and-verify.md).
