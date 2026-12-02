---
id: manual-deployment
sidebar_label: Manual Deployment
sidebar_position: 2
title: Manual Deployment
description: Deploy CodeMinions manually chart by chart
pagination_prev: admin/deployment/extensions/codeminions/deployment/automated-deployment
pagination_next: admin/deployment/extensions/codeminions/enable-and-verify
---

# Manual Deployment

This page deploys CodeMinions component by component, in the order of
[What Is Deployed](./index.md#what-is-deployed). Run all commands from the root of the
[codemie-helm-charts](https://gitbud.epam.com/epm-cdme/codemie-helm-charts) repository.

## Prerequisites

- The Secrets of [Step 3: Certificates and Keys](../certificates.md) are created: key pools, RDS CA bundle and
  integration gateway certificates.
- The values files are configured and the sandbox image is in ECR, see [Step 4: Configure Values](../configure-values.md).
- `kubectl-ate` v1.0.1 is in `PATH`, see [Install kubectl-ate](../cluster-requirements.md#install-kubectl-ate).
- `deployment_outputs.env` is in the root of the repository, see
  [Step 2: Cloud Resources](../cloud-resources.md#collect-the-outputs).

## Deploy agentgateway

1. Install the Gateway API CRDs. Skip this step if they are already installed:
   `kubectl get crd gateways.gateway.networking.k8s.io` finds them.

   ```bash
   kubectl apply --server-side \
     -f https://github.com/kubernetes-sigs/gateway-api/releases/download/v1.6.3/standard-install.yaml
   ```

2. Install the agentgateway CRDs and controller:

   ```bash
   helm upgrade --install agentgateway-crds agentgateway-crds/. \
     --namespace agentgateway-system --create-namespace \
     --values agentgateway-crds/values.yaml \
     --dependency-update --wait --timeout 900s

   helm upgrade --install agentgateway agentgateway/. \
     --namespace agentgateway-system \
     --values agentgateway/values.yaml \
     --dependency-update --wait --timeout 900s
   ```

## Deploy Agent Substrate

1. Install the CRDs:

   ```bash
   helm upgrade --install agent-substrate-crds agent-substrate-crds/. \
     --namespace ate-system \
     --values agent-substrate-crds/values.yaml \
     --wait --timeout 900s
   ```

2. Create the roles and the schema in the database, and the Secret with the connection strings. The commands run
   `agent-substrate/setup.sql` as the RDS master user in a temporary `psql` pod:

   ```bash
   set -a; source deployment_outputs.env; set +a
   OWNER_PASSWORD=$(openssl rand -hex 24)
   READWRITE_PASSWORD=$(openssl rand -hex 24)

   kubectl -n ate-system run substrate-db-setup --rm -i --quiet --restart=Never \
     --pod-running-timeout=5m --image=alpine/psql:18.3 \
     --env="PGPASSWORD=$SUBSTRATE_POSTGRES_DATABASE_PASSWORD" --env="PGSSLMODE=require" -- \
     -h "$SUBSTRATE_POSTGRES_DATABASE_HOST" -p "$SUBSTRATE_POSTGRES_DATABASE_PORT" \
     -U "$SUBSTRATE_POSTGRES_DATABASE_USER" -d "$SUBSTRATE_POSTGRES_DATABASE_NAME" \
     --single-transaction --set=ON_ERROR_STOP=1 \
     -c 'DO $do$ BEGIN IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = $n$substrate_owner$n$) THEN CREATE ROLE substrate_owner NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION; END IF; END $do$' \
     -c 'GRANT substrate_owner TO CURRENT_USER WITH INHERIT TRUE, SET TRUE' \
     --set=substrate_schema=substrate \
     --set=substrate_owner_role=substrate_owner --set=substrate_owner_user=substrate_owner_user \
     --set=substrate_owner_password="$OWNER_PASSWORD" \
     --set=substrate_readwrite_role=substrate_readwrite --set=substrate_readwrite_user=substrate_readwrite_user \
     --set=substrate_readwrite_password="$READWRITE_PASSWORD" \
     -f - < agent-substrate/setup.sql

   OPTS="sslmode=verify-full&sslrootcert=/run/postgres-server-ca/server-ca.pem"
   ADDRESS="${SUBSTRATE_POSTGRES_DATABASE_HOST}:${SUBSTRATE_POSTGRES_DATABASE_PORT}/${SUBSTRATE_POSTGRES_DATABASE_NAME}"
   kubectl -n ate-system create secret generic ate-api-server-secret-envvars \
     --from-literal=ATE_API_POSTGRES_READ_WRITE_CONNECTION_STRING="postgresql://substrate_readwrite_user:${READWRITE_PASSWORD}@${ADDRESS}?${OPTS}" \
     --from-literal=ATE_API_POSTGRES_OWNER_CONNECTION_STRING="postgresql://substrate_owner_user:${OWNER_PASSWORD}@${ADDRESS}?${OPTS}" \
     --from-literal=ATE_API_POSTGRES_SCHEMA=substrate
   ```

   :::warning

   The Secret holds the only copy of the two passwords. Running `setup.sql` again sets new passwords: create the Secret
   again with them.

   :::

3. Install Agent Substrate:

   ```bash
   helm upgrade --install agent-substrate agent-substrate/. \
     --namespace ate-system \
     --values agent-substrate/values.yaml \
     --wait --timeout 900s
   ```

## Give the Backend Access to Agent Substrate

1. Let the pods of the CodeMie namespace reach the Substrate API:

   ```bash
   kubectl label namespace codemie ate.dev/api-access=true --overwrite
   ```

2. Create the atespace `codemie` and give the backend the `editor` role in it:

   ```bash
   kubectl ate create atespace codemie
   printf 'bindings:\n- role: editor\n  members:\n  - user:spiffe://cluster.local/ns/codemie/sa/codemie\n' \
     | kubectl ate create access-policy -a codemie -f -
   ```

## Deploy the Worker Pool and the Session Template

1. Install the worker pool:

   ```bash
   helm upgrade --install agent-substrate-cr agent-substrate-cr/. \
     --namespace codemie-actors --create-namespace \
     --values agent-substrate-cr/values.yaml \
     --wait --timeout 900s

   kubectl -n codemie-actors get workerpool codeminions \
     -o jsonpath='{.spec.replicas} {.status.readyReplicas}{"\n"}'
   ```

   Wait until both numbers are equal.

2. Create the session template:

   ```bash
   kubectl ate create actor-template -f agent-substrate-cr/actor-template.yaml
   ```

3. Wait for its golden snapshot. Agent Substrate pulls the sandbox image and builds the snapshot, which takes a few
   minutes. Repeat the command until the output contains `goldenTag`:

   ```bash
   kubectl ate get actor-template session-host -a codemie -o yaml | grep -E 'goldenTag|errorMessage'
   ```

   `errorMessage` means that the build failed: the message gives the reason.

## Deploy the agentgateway Routes

```bash
helm upgrade --install agentgateway-cr agentgateway-cr/. \
  --namespace agentgateway-system \
  --values agentgateway-cr/values.yaml \
  --wait --timeout 900s

kubectl -n agentgateway-system wait gateway --all --for=condition=Programmed --timeout=300s
```

## Build the Trust Bundle

The trust bundle joins the public roots of the running backend (`certifi`) and the Agent Substrate CA of the service
certificates.

```bash
{
  kubectl -n codemie exec deployment/codemie -- \
    sh -c 'cat "$(poetry run python -c "import certifi; print(certifi.where())")"'
  echo
  kubectl get clustertrustbundles -l podcert.ate.dev/canarying=live \
    -o jsonpath='{range .items[?(@.spec.signerName=="servicedns.podcert.ate.dev/identity")]}{.spec.trustBundle}{"\n"}{end}'
} > ca-bundle.pem

grep -c 'BEGIN CERTIFICATE' ca-bundle.pem
kubectl -n codemie create configmap codemie-trust-bundle --from-file=ca-bundle.pem
```

The count must be well above 100: the public roots plus the Agent Substrate CA. A file without the public roots breaks
every outbound HTTPS call of the backend.

## Deploy the CodeMie Backend

Deploy `codemie-api` with the CodeMinions settings, for example with the deployment script:

```bash
bash helm-charts.sh --cloud aws --version x.y.z --mode update
```

Check that the backend started:

```bash
kubectl -n codemie rollout status deployment/codemie
```

## Next Steps

Continue with [Step 6: Enable and Verify](../enable-and-verify.md).
