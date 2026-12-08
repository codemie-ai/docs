---
id: codemie-platform-config
sidebar_position: 1
title: Update AI/Run CodeMie Platform Configuration
sidebar_label: Update Platform Configuration
description: Update the codemie-platform-config Helm chart and migrate existing AI/Run CodeMie installations to it
pagination_prev: admin/update/codemie-platform/codemie-platform
pagination_next: admin/update/codemie-platform/codemie-platform-config/codemie-platform-config-1.0.0
---

# Update AI/Run CodeMie Platform Configuration

Platform configuration is released as the separate `codemie-platform-config` Helm chart. The chart manages the resources that configure the platform, such as the Keycloak realm and client.

Existing installations that do not have the chart yet follow the [v1.0.0 Initial Setup](./codemie-platform-config-1.0.0) guide first.

## Update Procedure

A regular update consists of reviewing the values file and upgrading the Helm chart:

```shell
helm upgrade --install codemie-platform-config codemie-platform-config/. \
  --namespace codemie \
  --values codemie-platform-config/values-<cloud-provider>.yaml \
  --wait \
  --timeout=300s
```

:::note
Enabling or disabling a sub-component can require additional steps. Disabling a sub-component removes all resources it created.
:::
