---
id: automated-deployment
sidebar_label: Automated Deployment
sidebar_position: 1
title: Automated Deployment (Recommended)
description: Deploy CodeMinions automatically using the deployment script
pagination_prev: admin/deployment/extensions/codeminions/deployment/deployment-overview
pagination_next: admin/deployment/extensions/codeminions/deployment/manual-deployment
---

# Automated Deployment (Recommended)

The deployment script automates:

- Key pools, RDS CA bundle and integration gateway certificates
- Database roles and schema of Agent Substrate
- Helm charts of agentgateway and Agent Substrate
- Atespace, worker pool and session template of the CodeMie backend

The trust bundle of the backend is built by hand between two runs of the script, see
[Build the Trust Bundle](#build-the-trust-bundle).

## Pre-Deployment Checklist

Before running the script, ensure you have completed the following steps:

1. **Clone the Repository:** Clone the [codemie-helm-charts](https://gitbud.epam.com/epm-cdme/codemie-helm-charts)
   repository and navigate to its root directory.
2. **Database Connection:** `deployment_outputs.env` is in the root of the repository, see
   [Step 2: Cloud Resources](../cloud-resources.md#collect-the-outputs).
3. **kubectl-ate:** `kubectl-ate` v1.0.1 is in `PATH`, see
   [Install kubectl-ate](../cluster-requirements.md#install-kubectl-ate).
4. **Values:** the values files are configured and the sandbox image is in ECR, see
   [Step 4: Configure Values](../configure-values.md).

:::warning

Completing all steps of the checklist is **mandatory** for a successful installation.

:::

## First Run

The trust bundle is built from the running backend and the Agent Substrate CA, which appears during this run. Until it
exists, the backend pod cannot mount it and does not start.

1. In `codemie-api/values-aws.yaml`, comment out the trust bundle settings:
   - `SSL_CERT_FILE` and `REQUESTS_CA_BUNDLE` in `extraEnv`
   - the `codemie-trust-bundle` mount in `extraVolumeMounts`
   - the `codemie-trust-bundle` volume in `extraVolumes`

2. Run the deployment script from the root of the repository:

   ```bash
   bash helm-charts.sh --cloud aws --version x.y.z --mode all --optional litellm,agentgateway,agent-substrate
   ```

   The script waits for the golden snapshot of the session template up to 15 minutes. It stops on the first error.
   After the fix, run it again: it keeps the existing Secrets and the database setup.

## Build the Trust Bundle

The trust bundle joins the public roots of the backend (`certifi`) and the Agent Substrate CA of the service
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

## Second Run

1. In `codemie-api/values-aws.yaml`, uncomment the trust bundle settings.

2. Deploy the CodeMie components again:

   ```bash
   bash helm-charts.sh --cloud aws --version x.y.z --mode update
   ```

3. Check that the backend started:

   ```bash
   kubectl -n codemie rollout status deployment/codemie
   ```

:::info Rebuild the trust bundle

Build the trust bundle again after the Agent Substrate CA is replaced and after a backend upgrade that changes
`certifi`. Replace the ConfigMap and restart the backend:

```bash
kubectl -n codemie create configmap codemie-trust-bundle --from-file=ca-bundle.pem \
  --dry-run=client -o yaml | kubectl apply -f -
kubectl -n codemie rollout restart deployment/codemie
```

:::

## Next Steps

Continue with [Step 6: Enable and Verify](../enable-and-verify.md).
