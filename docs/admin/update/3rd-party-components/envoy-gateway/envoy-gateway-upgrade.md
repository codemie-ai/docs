---
id: envoy-gateway-upgrade
sidebar_position: 2
title: Envoy Gateway Upgrade
sidebar_label: Upgrade Envoy Gateway
description: Envoy Gateway upgrade guide
pagination_next: null
pagination_prev: admin/update/3rd-party-components/envoy-gateway/envoy-gateway
---

# Envoy Gateway Upgrade

## Pre-Upgrade Requirements

**Before proceeding with any upgrade, ensure the following:**

- Potential downtime is planned. The Envoy proxy pods are restarted during the upgrade and active connections to the platform can be interrupted.
- The upgrade process is tested in a non-production environment.

## Upgrade Procedure

- Delete the file `envoy-gateway/Chart.lock` if present and the directory `envoy-gateway/charts/` recursively.
- Make changes in the `envoy-gateway/Chart.yaml` file accordingly to the desired version.
- Apply changes by running the `helm-charts.sh` script or manually using the following command:

```shell
helm upgrade --install envoy-gateway envoy-gateway/. \
  --namespace envoy-gateway-system \
  --values envoy-gateway/values-<CLOUD_NAME>.yaml \
  --wait \
  --timeout 900s \
  --dependency-update
```

:::warning
Do not interrupt the process.
:::

## Verify the Upgrade

```bash
# Controller pod is running
kubectl get pods -n envoy-gateway-system

# Controller image version
kubectl get deployment envoy-gateway -n envoy-gateway-system \
  -o jsonpath='{.spec.template.spec.containers[*].image}{"\n"}'

# GatewayClass is accepted
kubectl get gatewayclass envoy

# Gateway is programmed
kubectl get gateway codemie -n envoy-gateway-system
```

Expected output:

- The controller pod is in the `Running` state
- The controller image tag matches the target version, for example `v1.10.1`
- `GatewayClass` `envoy` has `ACCEPTED` set to `True`
- `Gateway` `codemie` has `PROGRAMMED` set to `True`

## Upgrade from 1.10.0 to 1.10.1

Update the `gateway-helm` dependency version in `envoy-gateway/Chart.yaml`:

```yaml
version: 1.10.1

dependencies:
- name: gateway-helm
  version: 1.10.1
```

The other fields of the file remain unchanged.
