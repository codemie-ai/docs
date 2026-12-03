---
id: agent-substrate
sidebar_label: Agent Substrate
sidebar_position: 4
title: Step 4 - Agent Substrate
description: Key pools, RDS CA bundle, database, CRDs and the control plane of Agent Substrate
pagination_prev: admin/deployment/extensions/codeminions/agentgateway
pagination_next: admin/deployment/extensions/codeminions/codemie-access
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Step 4: Agent Substrate

Agent Substrate runs the sandboxes of the CodeMinions sessions. This step installs its control plane with the keys,
the database and the CRDs it needs. The worker pods of the sessions come later, in
[Step 6: Worker Pool and Session](./worker-pool.md).

## What Is Deployed

<div className="table-nowrap-1">

| Part                             | Contents                                                                                                                                                                                                                      |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Key pools                        | <ul><li>7 Secrets with the keys of the Agent Substrate certificate authorities (CAs), see [Key Pools](#key-pools)</li></ul>                                                                                                   |
| RDS CA bundle                    | <ul><li>Secret `ate-system/postgres-server-ca`: `ate-api-server` checks the RDS server certificate against it</li></ul>                                                                                                       |
| Database `substrate`             | <ul><li>Created on the CodeMie RDS instance, with its roles and schema</li><li>Secret `ate-system/ate-api-server-secret-envvars` with the connection strings</li></ul>                                                        |
| Release `agent-substrate-crds`   | <ul><li>`WorkerPool`, `SandboxConfig`, `CSIDriverConfig`</li></ul>                                                                                                                                                            |
| Release `agent-substrate` v1.0.1 | <ul><li>`ate-api-server`, `ate-controller`, `ate-idp-server`, `atenet-router`, `atenet-egress` and the `atelet` DaemonSet in `ate-system`</li><li>`podcertificate-controller` in `podcertificate-controller-system`</li></ul> |

</div>

![CodeMinions deployment progress after Step 4](./images/codeminions-progress-step-4.drawio.png)

### Key Pools

Agent Substrate issues certificates and tokens from its own CAs. Their keys are kept in seven Secrets. The Helm chart
mounts them, but does not create them.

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

Each CA pool holds one root with ID `1`, valid for 10 years. Rotation of the roots is not automated: plan it before
they expire.

:::warning Do not recreate the key pools

A new pool is a new root: every certificate and sandbox token issued from the old one stops being trusted. Never delete
the pool Secrets of a working installation, and back them up after the deployment, see
[Back Up the Key Pools](#back-up-the-key-pools).

:::

After the deployment, `podcertificate-controller` issues the pod certificates from these pools and publishes the CA
certificates as `ClusterTrustBundle` objects. Pods receive both through the `podCertificate` and `clusterTrustBundle`
volume projections, see [Check Cluster Capabilities](./cluster-requirements.md#check-cluster-capabilities).

### RDS CA Bundle

`ate-api-server` connects to PostgreSQL with `sslmode=verify-full` and checks the server certificate against the RDS CA
bundle of the region. The regional bundle holds every RDS CA of the region. If the RDS instance moves to a CA that the
stored bundle lacks, delete Secret `postgres-server-ca`, create it again and restart `ate-api-server`.

## Values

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

The Terraform outputs are collected in [Step 2: Cloud Resources](./cloud-resources.md#collect-the-outputs). The issuer
of the cluster:

```bash
aws eks describe-cluster --name <cluster-name> --query cluster.identity.oidc.issuer --output text
```

The other settings fit CodeMinions as they are:

- `router.ingressAllowedSpiffeIds` holds the SPIFFE ID of the CodeMie backend,
  `spiffe://cluster.local/ns/codemie/sa/codemie`. Without it, `atenet-router` refuses the backend.
- `apiServer.bootstrapOwners` does not hold the backend, and must not: the backend gets rights in its atespace
  `codemie` only, in [Step 5: CodeMie Access](./codemie-access.md).
- `atelet.imageCredentialProvider.enabled: true` lets `atelet` pull the sandbox image from the private ECR, see
  [Step 6: Worker Pool and Session](./worker-pool.md).

:::info CodeMie namespace

The values assume that the CodeMie backend runs in namespace `codemie` with ServiceAccount `codemie`. If the namespace
differs, change it in `router.ingressAllowedSpiffeIds`, in `codeminions.backend.host` of `agentgateway-cr/values.yaml`
and in `CODEMIE_NAMESPACE` at the top of `helm-charts.sh`.

:::

## Deploy

Run the commands from the root of the `codemie-helm-charts` repository, with `deployment_outputs.env` of
[Step 2](./cloud-resources.md#collect-the-outputs) in it.

<Tabs>
<TabItem value="script" label="Script" default>

The deployment script installs Steps 4 to 7 in one run: it cannot run them one by one. Before the run, configure the
values of all four steps:

- this page;
- the worker pool, the session template and the sandbox image in ECR, see
  [Step 6: Worker Pool and Session](./worker-pool.md#values);
- the agentgateway routes, see [Step 7: Integration Gateway](./integration-gateway.md#values).

Then run:

```bash
bash helm-charts.sh --cloud aws --version x.y.z --mode all --optional agentgateway,agent-substrate
```

The script keeps the existing key pools, Secrets and database setup, so a repeated run does not replace them. It stops
on the first error: after the fix, run it again. It waits for the golden snapshot of the session template up to 15
minutes.

After the run, check each step: this page, then [Step 5](./codemie-access.md#check),
[Step 6](./worker-pool.md#check) and [Step 7](./integration-gateway.md#check).

:::warning CodeMie API in the same run

`--mode all` ends with the deploy of `codemie-api`. Until [Step 8: CodeMie API](./codemie-api.md), keep its
CodeMinions settings commented out, otherwise the backend pod does not start and the run fails there. See
[Step 8: Values](./codemie-api.md#values).

:::

</TabItem>
<TabItem value="manual" label="Manual">

The key pools and the database setup need `kubectl-ate` v1.0.1 and `openssl`, see
[Install kubectl-ate](./cluster-requirements.md#install-kubectl-ate).

1. Create the namespaces:

   ```bash
   kubectl create namespace ate-system
   kubectl create namespace podcertificate-controller-system
   ```

2. Create the key pools:

   ```bash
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

   To restore the pools from a backup instead, see [Back Up the Key Pools](#back-up-the-key-pools).

3. Create the RDS CA bundle of the region:

   ```bash
   set -a; source deployment_outputs.env; set +a
   curl -fsSL -o server-ca.pem \
     "https://truststore.pki.rds.amazonaws.com/${AWS_DEFAULT_REGION}/${AWS_DEFAULT_REGION}-bundle.pem"
   kubectl -n ate-system create secret generic postgres-server-ca --from-file=server-ca.pem
   ```

4. Create the database `substrate` with its roles and schema. The commands run `agent-substrate/setup.sql` as the RDS
   master user in a temporary `psql` pod, then save the connection strings in a Secret:

   ```bash
   set -a; source deployment_outputs.env; set +a
   OWNER_PASSWORD=$(openssl rand -hex 24)
   READWRITE_PASSWORD=$(openssl rand -hex 24)

   {
     cat <<'SQL'
   SELECT format('CREATE DATABASE %I', :'substrate_database')
    WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = :'substrate_database') \gexec
   REVOKE ALL ON DATABASE :"substrate_database" FROM PUBLIC;
   \connect :"substrate_database"
   BEGIN;
   DO $do$ BEGIN IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'substrate_owner') THEN CREATE ROLE substrate_owner NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION; END IF; END $do$;
   GRANT substrate_owner TO CURRENT_USER WITH INHERIT TRUE, SET TRUE;
   SQL
     cat agent-substrate/setup.sql
     cat <<'SQL'
   GRANT CONNECT, TEMPORARY ON DATABASE :"substrate_database" TO :"substrate_owner_user", :"substrate_readwrite_user";
   COMMIT;
   SQL
   } | kubectl -n ate-system run substrate-db-setup --rm -i --quiet --restart=Never \
     --pod-running-timeout=5m --image=alpine/psql:18.3 \
     --env="PGPASSWORD=$CODEMIE_POSTGRES_DATABASE_PASSWORD" --env="PGSSLMODE=require" -- \
     -h "$CODEMIE_POSTGRES_DATABASE_HOST" -p "$CODEMIE_POSTGRES_DATABASE_PORT" \
     -U "$CODEMIE_POSTGRES_DATABASE_USER" -d "$CODEMIE_POSTGRES_DATABASE_NAME" \
     --set=ON_ERROR_STOP=1 --set=substrate_database=substrate --set=substrate_schema=substrate \
     --set=substrate_owner_role=substrate_owner --set=substrate_owner_user=substrate_owner_user \
     --set=substrate_owner_password="$OWNER_PASSWORD" \
     --set=substrate_readwrite_role=substrate_readwrite --set=substrate_readwrite_user=substrate_readwrite_user \
     --set=substrate_readwrite_password="$READWRITE_PASSWORD" \
     -f -

   OPTS="sslmode=verify-full&sslrootcert=/run/postgres-server-ca/server-ca.pem"
   ADDRESS="${CODEMIE_POSTGRES_DATABASE_HOST}:${CODEMIE_POSTGRES_DATABASE_PORT}/substrate"
   kubectl -n ate-system create secret generic ate-api-server-secret-envvars \
     --from-literal=ATE_API_POSTGRES_READ_WRITE_CONNECTION_STRING="postgresql://substrate_readwrite_user:${READWRITE_PASSWORD}@${ADDRESS}?${OPTS}" \
     --from-literal=ATE_API_POSTGRES_OWNER_CONNECTION_STRING="postgresql://substrate_owner_user:${OWNER_PASSWORD}@${ADDRESS}?${OPTS}" \
     --from-literal=ATE_API_POSTGRES_SCHEMA=substrate
   ```

   The CodeMie database stays untouched. The Secret holds the only copy of the two passwords: running the commands
   again sets new passwords, so create the Secret again with them.

5. Install the CRDs:

   ```bash
   helm upgrade --install agent-substrate-crds agent-substrate-crds/. \
     --namespace ate-system \
     --values agent-substrate-crds/values.yaml \
     --wait --timeout 900s
   ```

6. Install Agent Substrate:

   ```bash
   helm upgrade --install agent-substrate agent-substrate/. \
     --namespace ate-system \
     --values agent-substrate/values.yaml \
     --wait --timeout 900s
   ```

</TabItem>
</Tabs>

## Check

1. The Secrets exist:

   ```bash
   kubectl -n podcertificate-controller-system get secret service-dns-ca-pool pod-identity-ca-pool postgres-ca-pool
   kubectl -n ate-system get secret actor-id-ca-pool egress-mitm-ca-pool actor-id-jwt-pool actor-id-ca-certs \
     postgres-server-ca ate-api-server-secret-envvars
   ```

   Every Secret must be listed, with no `NotFound` errors.

2. The pods are running:

   ```bash
   kubectl -n ate-system get pods
   kubectl -n podcertificate-controller-system get pods
   ```

   Example output:

   ```text
   NAME                             READY   STATUS    RESTARTS   AGE
   ate-api-server-65dcd854c-jfgg4   2/2     Running   0          5m
   ate-api-server-65dcd854c-s9hrs   2/2     Running   0          5m
   ate-controller-664cb9d8b-sqqlx   1/1     Running   0          5m
   ate-idp-server-89b74f6b8-8wxj6   1/1     Running   0          5m
   ate-idp-server-89b74f6b8-9wtvp   1/1     Running   0          5m
   atelet-bvhzc                     2/2     Running   0          5m
   atelet-lg46s                     2/2     Running   0          5m
   atelet-nlw6r                     2/2     Running   0          5m
   atenet-egress-6f7d49769f-zdgdq   3/3     Running   0          5m
   atenet-router-854f9d54c7-7p4g2   2/2     Running   0          5m

   NAME                                        READY   STATUS    RESTARTS   AGE
   podcertificate-controller-d9b579fb4-vft8d   1/1     Running   0          5m
   ```

   Every pod must be `Running` and ready. `atelet` runs one pod on each node.

3. The CA certificates are published:

   ```bash
   kubectl get clustertrustbundles
   ```

   Example output:

   ```text
   NAME                                                  SIGNERNAME
   egress-mitm.ate.dev:mitm:primary-bundle               egress-mitm.ate.dev/mitm
   podidentity.podcert.ate.dev:identity:primary-bundle   podidentity.podcert.ate.dev/identity
   postgres.podcert.ate.dev:identity:primary-bundle      postgres.podcert.ate.dev/identity
   servicedns.podcert.ate.dev:identity:primary-bundle    servicedns.podcert.ate.dev/identity
   ```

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

To restore, create both namespaces and apply the files before the deployment:

```bash
kubectl apply -f substrate-pools-backup/
```

To check when a root expires:

```bash
kubectl -n ate-system get secret actor-id-ca-pool -o jsonpath='{.data.tls\.crt}' \
  | base64 --decode | openssl x509 -noout -enddate
```

## Next Steps

Continue with [Step 5: CodeMie Access](./codemie-access.md).
