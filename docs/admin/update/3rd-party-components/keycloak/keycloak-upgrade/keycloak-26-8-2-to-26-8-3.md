---
id: keycloak-26-8-2-to-26-8-3
sidebar_position: 5
title: Keycloak Upgrade 26.8.2 → 26.8.3
description: Upgrade Keycloak from 26.8.2 to 26.8.3
pagination_prev: admin/update/3rd-party-components/keycloak/keycloak-upgrade/keycloak-upgrade
pagination_next: null
---

# Upgrade Keycloak from 26.8.2 to 26.8.3

Keycloak 26.8.3 is a patch release with security fixes. For details, see the [Keycloak 26.8.3 release ↗](https://github.com/keycloak/keycloak/releases/tag/26.8.3).

Before the upgrade, complete the [Pre-Upgrade Requirements](./index.md#pre-upgrade-requirements), then apply the changes below with the [Upgrade Procedure](./index.md#upgrade-procedure).

:::warning IMPORTANT
Review the Keycloak upgrading guide [Migrating to 26.8.3](https://www.keycloak.org/docs/latest/upgrading/index.html#migrating-to-26-8-3) before the upgrade.

This page covers only the CodeMie Helm chart and cannot account for custom Keycloak settings.
:::

## Changes for `keycloak-helm/Chart.yaml`

| Parameter  | Current Value | New Value |
| ---------- | ------------- | --------- |
| appVersion | 26.8.2        | 26.8.3    |

## Changes for `keycloak-helm/values-<cloud_name>.yaml`

| Parameter           | Current Value | New Value |
| ------------------- | ------------- | --------- |
| keycloakx.image.tag | `26.8.2`      | `26.8.3`  |

```yaml
keycloakx:
  image:
    tag: 26.8.3
```

## Verification

```sql
SELECT version FROM migration_model ORDER BY update_time DESC LIMIT 1;   -- 26.8.3
```
