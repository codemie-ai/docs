---
id: certificates
sidebar_label: Certificates and Keys
sidebar_position: 3
title: Step 3 - Certificates and Keys
description: Agent Substrate key pools, RDS CA bundle and integration gateway certificates
pagination_prev: admin/deployment/extensions/codeminions/cloud-resources
pagination_next: admin/deployment/extensions/codeminions/configure-values
---

# Step 3: Certificates and Keys

CodeMinions need three sets of keys and certificates. All of them are Kubernetes Secrets: the Helm charts mount them,
but do not create them.

| Set                              | Secrets                                                                      | Created with  |
| -------------------------------- | ---------------------------------------------------------------------------- | ------------- |
| Agent Substrate key pools        | 7 Secrets in `ate-system` and `podcertificate-controller-system`             | `kubectl-ate` |
| RDS CA bundle                    | `ate-system/postgres-server-ca`                                              | `curl`        |
| Integration gateway certificates | `codemie-integration-gateway-listener`, `codemie-integration-gateway-client` | `openssl`     |

:::info Automated and manual deployment

**Automated deployment:** nothing to run on this step. The deployment script creates every missing Secret in
[Step 5: Deployment](./deployment/index.md) and keeps the existing ones, so a repeated run does not replace the keys.
Read this page to know what the Secrets hold and what to back up.

**Manual deployment:** create the Secrets with the commands below before you install the Helm charts.

:::

## Agent Substrate Key Pools

Agent Substrate issues certificates and tokens from its own certificate authorities (CAs). Their keys are kept in seven
Secrets:

<div className="table-nowrap-3">

| Secret                 | Namespace                          | Key type        | Used for                                                                                                                                                                                            |
| ---------------------- | ---------------------------------- | --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `service-dns-ca-pool`  | `podcertificate-controller-system` | CA, ED25519     | <ul><li>Server certificates of `ate-api-server`, `atenet-router` and `ate-idp-server`</li><li>Its CA certificate is published as a `ClusterTrustBundle` for the clients of these services</li></ul> |
| `pod-identity-ca-pool` | `podcertificate-controller-system` | CA, ED25519     | <ul><li>SPIFFE identities of pods</li><li>Client certificate of the CodeMie backend</li></ul>                                                                                                       |
| `postgres-ca-pool`     | `podcertificate-controller-system` | CA, ED25519     | <ul><li>PostgreSQL client certificates of `ate-system`</li></ul>                                                                                                                                    |
| `actor-id-ca-pool`     | `ate-system`                       | CA, ECDSA P-256 | <ul><li>Certificates of the sandboxes</li><li>Its root certificate is copied to `actor-id-ca-certs`</li></ul>                                                                                       |
| `egress-mitm-ca-pool`  | `ate-system`                       | CA, ECDSA P-256 | <ul><li>TLS interception of the sandbox outbound traffic</li><li>Used by `atenet-egress` and `ate-controller`</li></ul>                                                                             |
| `actor-id-jwt-pool`    | `ate-system`                       | JWT key, ES256  | <ul><li>Sandbox tokens (JWT)</li><li>`ate-api-server` signs them</li><li>`ate-idp-server` publishes the public keys</li></ul>                                                                       |
| `actor-id-ca-certs`    | `ate-system`                       | Certificate     | <ul><li>Root certificate of `actor-id-ca-pool`, without its key</li><li>Used by `atenet-egress`</li></ul>                                                                                           |

</div>

Each CA pool holds one root with ID `1`, valid for 10 years. The pools are created with `kubectl-ate` v1.0.1, see
[Install kubectl-ate](./cluster-requirements.md#install-kubectl-ate). When all seven Secrets exist, `kubectl-ate` is not
needed for them.

:::warning Do not recreate the key pools

A new pool is a new root: every certificate and sandbox token issued from the old one stops being trusted. Never delete
the pool Secrets of a working installation, and back them up after the deployment, see
[Back Up the Key Pools](#back-up-the-key-pools).

:::

Manual deployment: create the namespaces and the pools.

```bash
kubectl create namespace ate-system
kubectl create namespace podcertificate-controller-system

for pool in \
  podcertificate-controller-system/service-dns-ca-pool/ED25519 \
  podcertificate-controller-system/pod-identity-ca-pool/ED25519 \
  podcertificate-controller-system/postgres-ca-pool/ED25519 \
  ate-system/actor-id-ca-pool/ECDSAP256 \
  ate-system/egress-mitm-ca-pool/ECDSAP256; do
  IFS=/ read -r namespace name key_type <<< "$pool"
  kubectl ate admin make-ca-pool --ca-id=1 --key-type="$key_type" --validity=87600h \
    --name="$name" --secret-namespace="$namespace"
done

kubectl ate admin make-jwt-pool --name=actor-id-jwt-pool --secret-namespace=ate-system

kubectl -n ate-system create secret generic actor-id-ca-certs \
  --from-literal=ca.crt="$(kubectl -n ate-system get secret actor-id-ca-pool -o jsonpath='{.data.tls\.crt}' | base64 --decode)"
```

To check when a root expires:

```bash
kubectl -n ate-system get secret actor-id-ca-pool -o jsonpath='{.data.tls\.crt}' \
  | base64 --decode | openssl x509 -noout -enddate
```

:::info Root rotation

Rotation of the CA roots is not automated: plan it before the roots expire.

:::

## RDS CA Bundle

`ate-api-server` connects to PostgreSQL with `sslmode=verify-full` and checks the server certificate against the RDS CA
bundle of the region. The bundle is kept in Secret `ate-system/postgres-server-ca`, key `server-ca.pem`. Without it,
`ate-api-server` cannot connect to the database.

The deployment script downloads the bundle for `AWS_DEFAULT_REGION` from `deployment_outputs.env`
(see [Step 2: Cloud Resources](./cloud-resources.md#collect-the-outputs)). It runs on AWS only.

Manual deployment:

```bash
AWS_DEFAULT_REGION=<region>
curl -fsSL -o server-ca.pem \
  "https://truststore.pki.rds.amazonaws.com/${AWS_DEFAULT_REGION}/${AWS_DEFAULT_REGION}-bundle.pem"
kubectl -n ate-system create secret generic postgres-server-ca --from-file=server-ca.pem
```

The regional bundle holds every RDS CA of the region. If the RDS instance moves to a CA that the stored bundle lacks,
delete the Secret, create it again and restart `ate-api-server`.

## Integration Gateway Certificates

agentgateway calls the internal listener of the CodeMie backend in two cases: to check each sandbox request to an
integration (`/i/`) and to pass the model calls (`/llm/`). The listener hands out integration credentials, so both
sides authenticate with certificates (mTLS).

<div className="table-nowrap-2">

| Secret                                 | Namespace                     | Keys                                                                                                                                          |
| -------------------------------------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `codemie-integration-gateway-listener` | CodeMie namespace (`codemie`) | <ul><li>`bundle.pem`: server certificate and key of the listener</li><li>`client-ca.crt`: CA of the agentgateway client certificate</li></ul> |
| `codemie-integration-gateway-client`   | `agentgateway-system`         | <ul><li>`tls.crt`, `tls.key`: client certificate and key of agentgateway</li><li>`ca.crt`: CA of the listener certificate</li></ul>           |

</div>

- One CA of its own signs both certificates. It must not be an Agent Substrate CA: the backend refuses a client CA
  that is also used in a `CODEMINIONS_*_CA_PATH` file.
- The server certificate is issued for `codemie-integration-gateway.<namespace>.svc` and
  `codemie-integration-gateway.<namespace>.svc.cluster.local`, the client certificate for `CN=agentgateway`.
- EC P-256 keys, valid for 10 years. The CA key is not kept.
- The script creates both Secrets together, only when both are missing. When only one of them exists, it stops: delete
  that one and run the script again.

To replace the certificates, delete both Secrets, run the script again and restart the CodeMie backend: it reads the
certificates at start.

```bash
kubectl -n codemie rollout restart deployment/codemie
```

Manual deployment:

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

kubectl create namespace agentgateway-system --dry-run=client -o yaml | kubectl apply -f -
kubectl -n "$CODEMIE_NAMESPACE" create secret generic codemie-integration-gateway-listener \
  --from-file=bundle.pem --from-file=client-ca.crt=ca.crt
kubectl -n agentgateway-system create secret generic codemie-integration-gateway-client --type=kubernetes.io/tls \
  --from-file=tls.crt=client.crt --from-file=tls.key=client.key --from-file=ca.crt

cd .. && rm -rf gateway-certs
```

## Certificates Issued in the Cluster

The certificates of the pods are not created by hand. After the deployment, `podcertificate-controller` issues them from
the key pools and publishes the CA certificates as `ClusterTrustBundle` objects. Pods receive both through the
`podCertificate` and `clusterTrustBundle` volume projections, see
[Check Cluster Capabilities](./cluster-requirements.md#check-cluster-capabilities). This way the CodeMie backend gets
its SPIFFE identity `spiffe://cluster.local/ns/codemie/sa/codemie` and the CA of the Agent Substrate services.

The `agentgateway-cr` chart copies the current `servicedns` CA into ConfigMap `agentgateway-system/substrate-servicedns-ca`
at every deploy. After the CA is replaced, deploy the chart again.

## Check the Secrets

```bash
kubectl -n podcertificate-controller-system get secret service-dns-ca-pool pod-identity-ca-pool postgres-ca-pool
kubectl -n ate-system get secret actor-id-ca-pool egress-mitm-ca-pool actor-id-jwt-pool actor-id-ca-certs \
  postgres-server-ca
kubectl -n codemie get secret codemie-integration-gateway-listener
kubectl -n agentgateway-system get secret codemie-integration-gateway-client
```

Every Secret must be listed, with no `NotFound` errors.

## Back Up the Key Pools

After the deployment, save the seven pool Secrets outside the cluster, for example in a secret manager. Do not commit
them to Git: they hold CA private keys. The commands below save each Secret as a clean manifest, without `uid`,
`resourceVersion` and `managedFields`, so it can be applied on this or a new cluster. They need `jq`.

```bash
umask 077
mkdir substrate-pools-backup
for s in \
  podcertificate-controller-system/service-dns-ca-pool \
  podcertificate-controller-system/pod-identity-ca-pool \
  podcertificate-controller-system/postgres-ca-pool \
  ate-system/actor-id-ca-pool \
  ate-system/egress-mitm-ca-pool \
  ate-system/actor-id-jwt-pool \
  ate-system/actor-id-ca-certs; do
  kubectl -n "${s%/*}" get secret "${s#*/}" -o json \
    | jq '{apiVersion, kind, metadata: {name: .metadata.name, namespace: .metadata.namespace}, type, data}' \
    > "substrate-pools-backup/${s%/*}.${s#*/}.json"
done
```

To restore, create both namespaces and apply the files before [Step 5: Deployment](./deployment/index.md):

```bash
kubectl apply -f substrate-pools-backup/
```

The integration gateway certificates and the RDS CA bundle need no backup: they can be created again as described
above.

## Next Steps

Continue with [Step 4: Configure Values](./configure-values.md).
