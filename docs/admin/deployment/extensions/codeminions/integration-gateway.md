---
id: integration-gateway
sidebar_label: Integration Gateway
sidebar_position: 7
title: Step 7 - Integration Gateway
description: Integration gateway certificates, the agentgateway proxy and the CodeMinions routes
pagination_prev: admin/deployment/extensions/codeminions/worker-pool
pagination_next: admin/deployment/extensions/codeminions/codemie-api
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Step 7: Integration Gateway

The sandboxes reach the integrations and the model through the agentgateway proxy. For each request, the proxy asks
the internal listener of the CodeMie backend whether the sandbox may make it. This step creates the proxy, its routes
and the certificates of the proxy and the listener.

## What Is Deployed

<div className="table-nowrap-1">

| Part                             | Contents                                                                                                                                                                                                                 |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Integration gateway certificates | <ul><li>Secret `codemie-integration-gateway-listener` in namespace `codemie`</li><li>Secret `codemie-integration-gateway-client` in namespace `agentgateway-system`</li></ul>                                            |
| Release `agentgateway-cr`        | <ul><li>Gateway `agentgateway-proxy` with listeners `a-int` (`/i/`, integrations and npm) and `a-llm` (`/llm/`, the model)</li><li>CodeMinions routes and policies</li><li>ConfigMap `substrate-servicedns-ca`</li></ul> |

</div>

![CodeMinions deployment progress after Step 7](./images/codeminions-progress-step-7.drawio.png)

### Certificates

The internal listener hands out integration credentials, so the proxy and the listener authenticate each other with
certificates (mTLS).

<div className="table-nowrap-2">

| Secret                                 | Namespace             | Keys                                                                                                                                          |
| -------------------------------------- | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `codemie-integration-gateway-listener` | `codemie`             | <ul><li>`bundle.pem`: server certificate and key of the listener</li><li>`client-ca.crt`: CA of the agentgateway client certificate</li></ul> |
| `codemie-integration-gateway-client`   | `agentgateway-system` | <ul><li>`tls.crt`, `tls.key`: client certificate and key of agentgateway</li><li>`ca.crt`: CA of the listener certificate</li></ul>           |

</div>

- One CA of its own signs both certificates. It must not be an Agent Substrate CA: the backend refuses a client CA
  that is also used in a `CODEMINIONS_*_CA_PATH` file.
- The server certificate is issued for `codemie-integration-gateway.<namespace>.svc` and
  `codemie-integration-gateway.<namespace>.svc.cluster.local`, the client certificate for `CN=agentgateway`.
- EC P-256 keys, valid for 10 years. The CA key is not kept.

The `agentgateway-cr` chart copies the current Agent Substrate CA of the services into ConfigMap
`substrate-servicedns-ca` at every deploy. After the CA is replaced, deploy the chart again.

## Values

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

- `gateway.listeners`: their ports must match `CODEMINIONS_GATEWAY_BASE_URL` and `CODEMINIONS_LLM_BASE_URL` of the
  backend, see [Step 8](./codemie-api.md#values). The listeners are not published through the ingress: the Service
  stays `ClusterIP`.
- `codeminions.backend`: the internal listener of the CodeMie backend and the Secret of the client certificate.
- `codeminions.upstreams`: the hosts a sandbox may reach through `/i/`, as `host:port`. Add the hosts of the
  integrations here, for example GitLab or GitHub Enterprise.

:::warning Add a host before it is used

The backend does not read the host list. A request to a missing host is approved by the backend and then refused by
the gateway with `404`. Add a new host and deploy the chart again before the sessions use it.

:::

## Deploy

<Tabs>
<TabItem value="script" label="Script" default>

The deployment script installs Steps 4 to 7 in one run. Before it, configure the values of
[Step 4](./agent-substrate.md#values), [Step 6](./worker-pool.md#values) and [this page](#values).

Run it from the root of the `codemie-helm-charts` repository, with `deployment_outputs.env` of
[Step 2](./cloud-resources.md#collect-the-outputs) in it:

```bash
bash helm-charts.sh --cloud aws --version x.y.z --mode all --optional agentgateway,agent-substrate
```

The script keeps the existing key pools, Secrets and database setup, so a repeated run does not replace them. It stops
on the first error: after the fix, run it again. It waits for the golden snapshot of the session template up to 15
minutes.

The script creates both Secrets together, only when both are missing. When only one of them exists, it stops: delete
that one and run the script again.

After the run, check each step: [Step 4](./agent-substrate.md#check), [Step 5](./codemie-access.md#check),
[Step 6](./worker-pool.md#check) and [this page](#check).

</TabItem>
<TabItem value="manual" label="Manual">

1. Create the certificates and their Secrets:

   ```bash
   CODEMIE_NAMESPACE=codemie
   SERVICE=codemie-integration-gateway
   DAYS=3650

   mkdir gateway-certs && cd gateway-certs
   umask 077

   for key in ca server client; do
     openssl ecparam -name prime256v1 -genkey -noout | openssl pkcs8 -topk8 -nocrypt -out "$key.key"
   done
   printf 'basicConstraints=critical,CA:TRUE\nkeyUsage=critical,keyCertSign,cRLSign\n' > ca.ext
   printf 'basicConstraints=CA:FALSE\nkeyUsage=critical,digitalSignature\nextendedKeyUsage=serverAuth\nsubjectAltName=DNS:%s.%s.svc,DNS:%s.%s.svc.cluster.local\n' \
     "$SERVICE" "$CODEMIE_NAMESPACE" "$SERVICE" "$CODEMIE_NAMESPACE" > server.ext
   printf 'basicConstraints=CA:FALSE\nkeyUsage=critical,digitalSignature\nextendedKeyUsage=clientAuth\n' > client.ext

   openssl req -new -key ca.key -subj "/CN=codemie-integration-gateway-ca" \
     | openssl x509 -req -signkey ca.key -days "$DAYS" -extfile ca.ext -out ca.crt
   openssl req -new -key server.key -subj "/CN=$SERVICE.$CODEMIE_NAMESPACE.svc" \
     | openssl x509 -req -CA ca.crt -CAkey ca.key -set_serial "0x$(openssl rand -hex 16)" -days "$DAYS" \
         -extfile server.ext -out server.crt
   openssl req -new -key client.key -subj "/CN=agentgateway" \
     | openssl x509 -req -CA ca.crt -CAkey ca.key -set_serial "0x$(openssl rand -hex 16)" -days "$DAYS" \
         -extfile client.ext -out client.crt
   cat server.crt server.key > bundle.pem

   kubectl -n "$CODEMIE_NAMESPACE" create secret generic codemie-integration-gateway-listener \
     --from-file=bundle.pem --from-file=client-ca.crt=ca.crt
   kubectl -n agentgateway-system create secret generic codemie-integration-gateway-client --type=kubernetes.io/tls \
     --from-file=tls.crt=client.crt --from-file=tls.key=client.key --from-file=ca.crt

   cd .. && rm -rf gateway-certs
   ```

2. Install the proxy and the routes:

   ```bash
   helm upgrade --install agentgateway-cr agentgateway-cr/. \
     --namespace agentgateway-system \
     --values agentgateway-cr/values.yaml \
     --wait --timeout 900s
   ```

3. Wait for the Gateway. Helm does not wait for it: the controller creates the proxy from the Gateway.

   ```bash
   kubectl -n agentgateway-system wait gateway --all --for=condition=Programmed --timeout=300s
   ```

</TabItem>
</Tabs>

## Check

1. The Secrets exist:

   ```bash
   kubectl -n codemie get secret codemie-integration-gateway-listener
   kubectl -n agentgateway-system get secret codemie-integration-gateway-client
   ```

   Both Secrets must be listed, with no `NotFound` errors.

2. The Gateway is programmed:

   ```bash
   kubectl -n agentgateway-system get gateway agentgateway-proxy
   ```

   Example output:

   ```text
   NAME                 CLASS          ADDRESS         PROGRAMMED   AGE
   agentgateway-proxy   agentgateway   172.20.123.76   True         5m
   ```

3. The routes are accepted:

   ```bash
   kubectl -n agentgateway-system get httproute codeminions-i codeminions-llm \
     -o jsonpath='{range .items[*]}{.metadata.name}{" "}{.status.parents[0].conditions[?(@.type=="Accepted")].status}{"\n"}{end}'
   ```

   Example output:

   ```text
   codeminions-i True
   codeminions-llm True
   ```

## Replace the Certificates

Delete both Secrets, create them again with the script or the commands above, and restart the CodeMie backend: it
reads the certificates at start.

```bash
kubectl -n codemie delete secret codemie-integration-gateway-listener
kubectl -n agentgateway-system delete secret codemie-integration-gateway-client
# create both Secrets again, then:
kubectl -n codemie rollout restart deployment/codemie
```

## Next Steps

Continue with [Step 8: CodeMie API](./codemie-api.md).
