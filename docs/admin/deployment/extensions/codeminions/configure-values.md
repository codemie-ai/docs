---
id: configure-values
sidebar_label: Configure Values
sidebar_position: 4
title: Step 4 - Configure Values
description: Configure values.yaml files for Agent Substrate, agentgateway and CodeMie API
pagination_prev: admin/deployment/extensions/codeminions/certificates
pagination_next: admin/deployment/extensions/codeminions/deployment/deployment-overview
---

# Step 4: Configure Values

CodeMinions are configured in the following files of the `codemie-helm-charts` repository:

<div className="table-nowrap-1">

| File                                     | Configures                                                        |
| ---------------------------------------- | ----------------------------------------------------------------- |
| `agent-substrate/values.yaml`            | Agent Substrate: snapshot bucket, IAM role, router access         |
| `agent-substrate-cr/values.yaml`         | WorkerPool `codeminions`: the worker pods of the sessions         |
| `agent-substrate-cr/actor-template.yaml` | ActorTemplate `session-host`: the sandbox image and its resources |
| `agentgateway-cr/values.yaml`            | agentgateway listeners and the CodeMinions routes                 |
| `codemie-api/values-aws.yaml`            | CodeMie backend: connection to Agent Substrate and agentgateway   |

</div>

`agentgateway/values.yaml` installs the upstream agentgateway chart with its defaults: nothing to change there.

:::info CodeMie namespace

The values assume that the CodeMie backend runs in namespace `codemie` with ServiceAccount `codemie`. If the namespace
differs, change it in `router.ingressAllowedSpiffeIds` of Agent Substrate, in `codeminions.backend.host` of
agentgateway and in `CODEMIE_NAMESPACE` at the top of `helm-charts.sh`.

:::

## Agent Substrate

In `agent-substrate/values.yaml`, replace the placeholders. The chart does not render while a placeholder is left.

<div className="table-nowrap-1">

| Placeholder                              | Value                                                                                   |
| ---------------------------------------- | --------------------------------------------------------------------------------------- |
| `%%SUBSTRATE_SNAPSHOTS_S3_BUCKET_NAME%%` | Snapshot bucket, Terraform output `substrate_snapshots_s3_bucket_name`                  |
| `%%AWS_DEFAULT_REGION%%`                 | Region of the bucket, `AWS_DEFAULT_REGION` in `deployment_outputs.env`                  |
| `%%SUBSTRATE_AWS_ROLE_ARN%%`             | IAM role of `ate-api-server` and `atelet`, Terraform output `substrate_aws_role_arn`    |
| `%%SERVICE_ACCOUNT_ISSUER%%`             | Issuer of the cluster ServiceAccount tokens: `ate-api-server` accepts tokens of it only |

</div>

```yaml title="agent-substrate/values.yaml"
snapshots:
  backend: s3
  s3:
    bucket: '%%SUBSTRATE_SNAPSHOTS_S3_BUCKET_NAME%%'
    region: '%%AWS_DEFAULT_REGION%%'
    roleArn: '%%SUBSTRATE_AWS_ROLE_ARN%%'

apiServer:
  serviceAccountIssuer: '%%SERVICE_ACCOUNT_ISSUER%%'
```

To get the values, run in the `platform` directory of `codemie-terraform-aws-platform`:

```bash
terraform output substrate_snapshots_s3_bucket_name
terraform output substrate_aws_role_arn
aws eks describe-cluster --name <cluster-name> --query cluster.identity.oidc.issuer --output text
```

The other settings fit CodeMinions as they are:

- `router.ingressAllowedSpiffeIds` holds the SPIFFE ID of the CodeMie backend,
  `spiffe://cluster.local/ns/codemie/sa/codemie`. Without it, `atenet-router` refuses the backend.
- `apiServer.bootstrapOwners` does not hold the backend, and must not: the backend gets rights in its atespace
  `codemie` only, the deployment script grants them.
- `atelet.imageCredentialProvider.enabled: true` lets `atelet` pull the sandbox image from the private ECR, see
  [Sandbox Image and Resources](#sandbox-image-and-resources).

## Worker Pool

`agent-substrate-cr/values.yaml` describes the WorkerPool `codeminions`. Each worker pod runs one session at a time.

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

- `replicas`: one worker for each session that runs at the same time, plus one for the golden snapshot build of the
  template. Suspended sessions hold no worker. Example: 10 concurrent sessions need 11 workers.
- `template.resources`: the memory limit is the capacity of a worker: 3 GiB of the session plus the gVisor overhead and
  a reserve. Memory cannot be compressed, so the request equals the limit. Change it together with the resources of the
  template.
- `labels`: the ActorTemplate selects the pool by them. Keep them equal to `workerSelector` in `actor-template.yaml`.
- `workerImage`: keep its tag equal to the Agent Substrate version.

## Sandbox Image and Resources

`agent-substrate-cr/actor-template.yaml` describes the ActorTemplate `session-host`, the template of every session. It
is not a Kubernetes object: the deployment script creates it through the Agent Substrate API.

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

The sandbox image must meet two conditions:

- **Pinned by digest.** Agent Substrate refuses a tag.
- **Stored in the ECR of the cluster account.** `atelet` pulls the images of the sandboxes itself, not kubelet, so
  `imagePullSecrets` do not apply. Private images come only from ECR, with the IAM role of Agent Substrate.

Copy the sandbox image into ECR, for example with `crane`, and take its digest:

```bash
REGISTRY=<account-id>.dkr.ecr.<region>.amazonaws.com
aws ecr create-repository --repository-name codeminions-runtime-sandbox
aws ecr get-login-password | crane auth login "$REGISTRY" -u AWS --password-stdin
crane copy <source-image>:<tag> "$REGISTRY/codeminions-runtime-sandbox:<tag>"
crane digest "$REGISTRY/codeminions-runtime-sandbox:<tag>"
```

`resources.limits` of the template must fit into the memory limit of a worker, see [Worker Pool](#worker-pool).

:::warning The template cannot be changed

An ActorTemplate is immutable. To change any field, a new image included, delete the sessions of the template and the
template, then run the deployment script again:

```bash
kubectl ate delete actor-template session-host -a codemie
```

:::

## agentgateway

In `agentgateway-cr/values.yaml`:

```yaml title="agentgateway-cr/values.yaml"
gateway:
  serviceType: ClusterIP
  listeners:
    - name: a-int
      protocol: HTTP
      port: 8080
    - name: a-llm
      protocol: HTTP
      port: 8081

codeminions:
  enabled: true
  backend:
    host: codemie-integration-gateway.codemie.svc
    port: 8443
    clientSecret: codemie-integration-gateway-client
  upstreams:
    - github.com:443
    - api.github.com:443
    - registry.npmjs.org:443
```

- `gateway.listeners`: `a-int` serves the integrations and npm (`/i/`), `a-llm` serves the model (`/llm/`). Their ports
  must match `CODEMINIONS_GATEWAY_BASE_URL` and `CODEMINIONS_LLM_BASE_URL` of the backend. The listeners are not
  published through the ingress: the Service stays `ClusterIP`.
- `codeminions.backend`: the internal listener of the CodeMie backend and the Secret of the gateway client certificate,
  see [Integration Gateway Certificates](./certificates.md#integration-gateway-certificates).
- `codeminions.upstreams`: the hosts a sandbox may reach through `/i/`, as `host:port`. Add the hosts of your
  integrations here, for example GitLab or GitHub Enterprise.

:::warning Add a host before it is used

The backend does not read the host list. A request to a missing host is approved by the backend and then refused by
the gateway with `404`. Add a new host and deploy the chart again before the sessions use it.

:::

## CodeMie API

`codemie-api/values-aws.yaml` holds the CodeMinions settings of the backend. Check the following blocks.

### LiteLLM

CodeMinions call the model through LiteLLM. The `/llm/` route of the backend exists only with `LLM_PROXY_ENABLED`, and
without the spend uploader the chat shows no turn cost.

```yaml title="codemie-api/values-aws.yaml, extraEnv"
- name: LLM_PROXY_ENABLED
  value: 'true'
- name: LITELLM_SPEND_UPLOADER_ENABLED
  value: 'true'
```

### Agent Substrate Connection

The backend reaches the Substrate API and `atenet-router` over mTLS, with the certificates from the projected volumes.

```yaml title="codemie-api/values-aws.yaml, extraEnv"
- name: CODEMINIONS_SANDBOX_PROVIDER
  value: 'substrate'
- name: CODEMINIONS_SUBSTRATE_ENDPOINT
  value: 'api.ate-system.svc:443'
- name: CODEMINIONS_SUBSTRATE_CA_PATH
  value: '/run/substrate/servicedns/ca.crt'
- name: CODEMINIONS_SUBSTRATE_BUNDLE_PATH
  value: '/run/substrate/podidentity/credential-bundle.pem'
- name: CODEMINIONS_SUBSTRATE_ATESPACE
  value: 'codemie'
- name: CODEMINIONS_SUBSTRATE_TEMPLATE
  value: 'session-host'
- name: CODEMINIONS_SUBSTRATE_VERSION
  value: 'v1.0.1'
- name: CODEMINIONS_ROUTER_BASE_URL
  value: 'https://atenet-router.ate-system.svc:443'
- name: CODEMINIONS_ROUTER_TLS_SERVER_NAME
  value: 'atenet-router.ate-system.svc'
- name: CODEMINIONS_ROUTER_CA_PATH
  value: '/run/substrate/servicedns/ca.crt'
- name: CODEMINIONS_ROUTER_BUNDLE_PATH
  value: '/run/substrate/podidentity/credential-bundle.pem'
```

- `CODEMINIONS_SUBSTRATE_ATESPACE` and `CODEMINIONS_SUBSTRATE_TEMPLATE` must match `metadata` of `actor-template.yaml`.
- `CODEMINIONS_SUBSTRATE_VERSION`: the installed Agent Substrate release. The backend accepts v1.0.x only.

### Gateway Entries

The addresses of the gateway listeners as the sandbox sees them. Without them a session does not start.

```yaml title="codemie-api/values-aws.yaml, extraEnv"
- name: CODEMINIONS_GATEWAY_BASE_URL
  value: 'http://agentgateway-proxy.agentgateway-system.svc.cluster.local:8080'
- name: CODEMINIONS_LLM_BASE_URL
  value: 'http://agentgateway-proxy.agentgateway-system.svc.cluster.local:8081/llm'
- name: CODEMINIONS_ALLOW_HTTP_EGRESS
  value: 'true'
```

- The listeners use `http` inside the cluster, so `CODEMINIONS_ALLOW_HTTP_EGRESS` must be `true`.
- A suspended session keeps these addresses. After they change, the suspended sessions cannot be resumed: start them
  anew.

### Internal Listener

agentgateway calls the backend on its internal listener, port `8443`, over mTLS.

```yaml title="codemie-api/values-aws.yaml, extraEnv"
- name: INTEGRATION_GATEWAY_LISTENER_HOST
  value: '0.0.0.0'
- name: INTEGRATION_GATEWAY_LISTENER_PORT
  value: '8443'
- name: INTEGRATION_GATEWAY_TLS_BUNDLE_PATH
  value: '/run/integration-gateway/bundle.pem'
- name: INTEGRATION_GATEWAY_CLIENT_CA_PATH
  value: '/run/integration-gateway/client-ca.crt'
- name: INTEGRATION_GATEWAY_CALLER_ISSUERS
  value: '[{"kind":"sandbox","issuer":"https://idp.ate-system.svc","jwks_uri":"https://idp.ate-system.svc/openid/v1/jwks"}]'
```

- Set all `INTEGRATION_GATEWAY_*` variables together: the listener does not start with a part of them.
- `INTEGRATION_GATEWAY_CALLER_ISSUERS`: the issuer of the sandbox tokens, `ate-idp-server`. It must not overlap
  `JWKS_TRUSTED_ISSUERS`.

The Service of the listener is in `extraObjects`. Its name and port must match `codeminions.backend` of agentgateway.

```yaml title="codemie-api/values-aws.yaml, extraObjects"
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
```

### Trust Bundle

The backend downloads the public keys of the sandbox tokens from `https://idp.ate-system.svc`. Its certificate is
signed by the Agent Substrate CA, so the backend trusts a joined file: the public roots plus that CA, from ConfigMap
`codemie-trust-bundle`.

```yaml title="codemie-api/values-aws.yaml, extraEnv"
- name: SSL_CERT_FILE
  value: '/run/trust/ca-bundle.pem'
- name: REQUESTS_CA_BUNDLE
  value: '/run/trust/ca-bundle.pem'
```

The file replaces the trust of every outbound HTTPS call of the backend. The ConfigMap must exist before the backend is
deployed, otherwise the pod does not start, see [Step 5: Deployment](./deployment/index.md).

### Volumes

<div className="table-nowrap-2">

| Volume                         | Mount path                   | Contents                                                                                                        |
| ------------------------------ | ---------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `substrate-podidentity`        | `/run/substrate/podidentity` | <ul><li>Client certificate of the backend pod, issued by Agent Substrate</li></ul>                              |
| `substrate-servicedns`         | `/run/substrate/servicedns`  | <ul><li>CA of the `ate-api-server`, `atenet-router` and `ate-idp-server` certificates</li></ul>                 |
| `integration-gateway-listener` | `/run/integration-gateway`   | <ul><li>Server certificate of the internal listener</li><li>CA of the agentgateway client certificate</li></ul> |
| `codemie-trust-bundle`         | `/run/trust`                 | <ul><li>Public roots plus the Agent Substrate CA</li></ul>                                                      |

</div>

The first two are projected volumes: kubelet writes the certificates there and renews them.

```yaml title="codemie-api/values-aws.yaml, extraVolumes"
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
- name: codemie-trust-bundle
  configMap:
    name: codemie-trust-bundle
```

### Feature Switch

The settings above do nothing until CodeMinions are switched on in the customer config (`features:codeminions`). This
is done in [Step 6: Enable and Verify](./enable-and-verify.md).

## Next Steps

Continue with [Step 5: Deployment](./deployment/index.md).
