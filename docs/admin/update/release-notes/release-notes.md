---
id: release-notes
title: Release Notes
sidebar_label: Release Notes
sidebar_position: 1
pagination_prev: admin/update/update-overview
pagination_next: null
---

# Release Notes

This page lists third-party component updates and configuration changes introduced in each CodeMie release. Releases are grouped by month, newest first. Click a release to expand its details. Releases older than two months are collapsed under [Older Releases](#older-releases).

Badges show what each release requires from administrators:

- <span className="badge badge--secondary">Hotfixes</span> — Hotfix releases were published on top of this version
- <span className="badge badge--danger">Breaking</span> — Configuration changes that break existing setups if not applied
- <span className="badge badge--warning">Config changes</span> — Configuration updates to review before upgrading
- <span className="badge badge--info">Component updates</span> — Third-party components were updated and upgrading them is recommended as part of this release

:::tip Upgrade regularly
Keeping CodeMie up to date is highly recommended. Regular upgrades deliver the latest security fixes and keep each upgrade small, with fewer configuration changes to review at once.

Review every release between the current and target version that has a **Breaking**, **Config changes**, or **Component updates** badge. Releases marked **No admin action required** can be skipped.
:::

:::warning Use the verified LiteLLM version
While regular CodeMie upgrades are recommended, keep LiteLLM at the version that has been tested and verified with the deployed CodeMie release.
The currently tested and verified LiteLLM version is **1.113.7**.

Do not upgrade LiteLLM beyond this version until it has been verified with CodeMie. Newer LiteLLM releases are not validated against CodeMie and may be incompatible with it or introduce unexpected bugs that affect platform stability.
:::

## December 2026 {#2026-12}

<details className="release" id="v2-79-0">
<summary><span className="release__version">CodeMie 2.79.0</span><span className="release__date">Dec 29, 2026</span><span className="badge badge--info">Component updates</span></summary>

**Release Date:** December 29, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.79.0)

<h3>Third-Party Component Updates</h3>

<h4>LiteLLM 1.113.7</h4>

Updated from 1.113.6. For details, see the [LiteLLM 1.113.7 Release Notes ↗](https://github.com/BerriAI/litellm/releases/tag/v1.113.7).

<h4>Envoy Gateway 1.10.1</h4>

- **Envoy Gateway:** 1.10.0 → 1.10.1

**Upgrade instructions:** [Envoy Gateway Upgrade](../3rd-party-components/envoy-gateway/envoy-gateway-upgrade.md)

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

<details className="release" id="v2-78-0">
<summary><span className="release__version">CodeMie 2.78.0</span><span className="release__date">Dec 22, 2026</span><span className="badge badge--danger">Breaking</span><span className="badge badge--warning">Config changes</span><span className="badge badge--info">Component updates</span></summary>

**Release Date:** December 22, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.78.0)

<h3>Third-Party Component Updates</h3>

<h4>LiteLLM 1.113.6</h4>

Updated from 1.112.0. For details, see the [LiteLLM 1.113.6 Release Notes ↗](https://github.com/BerriAI/litellm/releases/tag/v1.113.6).

The `litellm` chart now depends on the `litellm-helm` chart 1.110.4, updated from 1.101.6.

<h3>Configuration Changes</h3>

<h4>LiteLLM Spend Logs</h4>

1. **[BREAKING] `disable_spend_logs: false` added**: the setting is added to `general_settings` in `litellm/config/litellm-<cloud>-config.yaml`. Without it, LiteLLM 1.113.6 applies the value stored in the LiteLLM database. A stored `true` turns spend logs off, and CodeMie spend, budget, and limit figures are then missing.

**Actions required**

- Only if LiteLLM Proxy is deployed: make sure `disable_spend_logs: false` is explicitly set under `general_settings` in `litellm/config/litellm-<cloud>-config.yaml` before upgrading LiteLLM.

<h4>LiteLLM Spend Logs Ledger</h4>

1. **`use_spend_logs_ledger: true` added**: the setting is added to `general_settings` in `litellm/config/litellm-<cloud>-config.yaml`. With it, LiteLLM accounts the spend of every request through its spend logs ledger. This is the configuration tested and verified with CodeMie. Without the setting, LiteLLM 1.113.6 uses its spend update queues for regular requests, and spend still pending in the ledger from LiteLLM 1.112.0 may not be added to key, team, and user totals.

   The setting is read when the proxy starts, so a change takes effect after the LiteLLM proxy pods restart.

**Actions required**

- Only if LiteLLM Proxy is deployed: make sure `use_spend_logs_ledger: true` is explicitly set under `general_settings` in `litellm/config/litellm-<cloud>-config.yaml` before upgrading LiteLLM.

</details>

<details className="release" id="v2-77-0">
<summary><span className="release__version">CodeMie 2.77.0</span><span className="release__date">Dec 17, 2026</span><span className="badge badge--secondary">1 hotfix</span></summary>

**Release Date:** December 17, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.77.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

<h3>Hotfixes</h3>

- **2.77.1** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.77.1) – December 17, 2026

</details>

<details className="release" id="v2-76-0">
<summary><span className="release__version">CodeMie 2.76.0</span><span className="release__date">Dec 14, 2026</span><span className="badge badge--info">Component updates</span></summary>

**Release Date:** December 14, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.76.0)

<h3>Third-Party Component Updates</h3>

<h4>CodeMie Keycloak Theme 2.75.1</h4>

- **CodeMie Keycloak Theme:** 2.71.0 → 2.75.1

The image adds the neutral parent theme `codemie-base`. The themes `codemie` and `codemie-base` now have the types `login` and `email`. Keycloak child themes for [white-label theming](../../configuration/codemie/white-label/index.md) extend `codemie-base`. The `codemie` login page does not change.

**Upgrade instructions:** [Keycloak Theme Setup](../3rd-party-components/keycloak/keycloak-theme-setup.md)

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

<details className="release" id="v2-75-0">
<summary><span className="release__version">CodeMie 2.75.0</span><span className="release__date">Dec 10, 2026</span><span className="badge badge--warning">Config changes</span><span className="badge badge--info">Component updates</span><span className="badge badge--secondary">1 hotfix</span></summary>

**Release Date:** December 10, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.75.0)

<h3>Third-Party Component Updates</h3>

<h4>LiteLLM 1.112.0</h4>

Updated from 1.101.6. For details, see the [LiteLLM 1.112.0 Release Notes ↗](https://github.com/BerriAI/litellm/releases/tag/v1.112.0).

<h4>Envoy Gateway</h4>

Gateway API support is available for AWS deployments. Envoy Gateway is an optional component that can replace `ingress-nginx`. Gateway API support is enabled individually for each platform component in the Helm values.

**Upgrade instructions:** [Migrate from ingress-nginx to Envoy Gateway](../3rd-party-components/envoy-gateway/ingress-nginx-to-envoy-gateway-migration.md)

<h3>Configuration Changes</h3>

<h4>Code Executor</h4>

1. **`sandbox-shared` mode removed** — the Code Executor now runs only in `sandbox-jobs` mode, which has been the default since [2.55.0](#v2-55-0). A leftover `CODE_EXECUTOR_SANDBOX_MODE=sandbox-shared` is treated as `sandbox-jobs` and logs a warning; remove it from the configuration.

   :::warning Verify the Jobs requirements before upgrading
   If the Code Executor is enabled, the executor needs RBAC permissions for Jobs and, when `CODE_EXECUTOR_RUNTIME_CLASS_NAME` is set (default `gvisor`), that RuntimeClass must exist in the cluster. Otherwise executions fail.
   :::

2. **Settings removed** — `CODE_EXECUTOR_SESSION_TIMEOUT`, `CODE_EXECUTOR_KEEP_TEMPLATE`, and `CODE_EXECUTOR_SKIP_ENVIRONMENT_SETUP` no longer have any effect.

See [Code Executor Configuration](../../configuration/codemie/code-executor-configuration.md#sandbox-mode) for details.

<h4>White-Label Theming</h4>

**New feature** — a deployment can present AI/Run CodeMie under a customer brand: product name, colors, logos, favicons, help links, platform emails, and the Keycloak login page and emails. The brand is described in theme packages and deployed with `helm-charts.sh --brand`, without a fork or an image build. For details, see [White-Label Theming](../../configuration/codemie/white-label/index.md).

The Keycloak child theme extends the parent theme `codemie-base`, which is part of CodeMie Keycloak Theme 2.75.1 and later. The 2.75.0 charts still pin theme 2.71.0, so the Keycloak part of the brand needs the theme update from [2.76.0](#v2-76-0).

Since 2.73.0, the `codemie-ui` chart mounts three brand ConfigMaps itself: `codemie-brand-css`, `codemie-brand-config` and `codemie-brand-assets`. The assets ConfigMap is mounted at `/usr/share/nginx/html/brand`, and the `brand-init` init container reads the CSS and config ConfigMaps. The API values mount the ConfigMap `codemie-brand-email`.

:::warning Installations with existing UI customizations
A custom volume that is mounted at `/usr/share/nginx/html/brand`, for example in a fork of the chart that serves custom logos, conflicts with the chart mount. A pod accepts only one volume at a given path. Use one of these options:

1. **Keep the customization on its own path.** Change the `mountPath` of the custom volume to another folder under the web root, for example `/usr/share/nginx/html/custom-brand`, and change the logo references from `/brand/<file>` to `/custom-brand/<file>`. The two flows then run side by side, and the chart stays unchanged.
2. **Move to white-label theming.** Put the logos and favicons in the theme package and deploy with `helm-charts.sh --brand`. Then remove the custom mount. The package covers the two logos, the two favicons and the web app manifest. Logos that are built into the UI source or the image are not affected.

Logos and other assets that are compiled into a custom UI image keep working without any change.
:::

:::warning Pass `--brand` on every run
The brand is applied only when `--brand` is passed to `helm-charts.sh`. A run without it restores the default brand.
:::

<h3>Hotfixes</h3>

- **2.75.1** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.75.1) – December 10, 2026

</details>

<details className="release" id="v2-74-0">
<summary><span className="release__version">CodeMie 2.74.0</span><span className="release__date">Dec 7, 2026</span><span className="release__no-action">No admin action required</span></summary>

**Release Date:** December 7, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.74.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

<details className="release" id="v2-73-0">
<summary><span className="release__version">CodeMie 2.73.0</span><span className="release__date">Dec 3, 2026</span><span className="badge badge--danger">Breaking</span><span className="badge badge--warning">Config changes</span></summary>

**Release Date:** December 3, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.73.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

<h4>CodeMie Platform Config</h4>

1. **New `codemie-platform-config` Helm chart** — manages platform-specific configuration. The chart configures Keycloak through Keycloak Operator resources, which were previously part of the `oauth2-proxy` chart.

   The `oauth2-proxy` component is planned for deprecation and removal from the default platform installation, so all CodeMie-specific resources are moved out of it.

   :::warning Keycloak configuration enabled by default
   Installations that do not use Keycloak or Keycloak Operator must disable the `keycloak-config` sub-component in `codemie-platform-config/values-<cloud-provider>.yaml`.
   :::

   :::warning Manual deployments require migration
   The Keycloak Operator resources move to the `security` namespace, and Keycloak Operator must be upgraded to 1.36.0. Follow the [Initial Setup guide](../codemie-platform/codemie-platform-config/codemie-platform-config-1.0.0) for existing installations.
   :::

</details>

## November 2026 {#2026-11}

<details className="release" id="v2-72-0">
<summary><span className="release__version">CodeMie 2.72.0</span><span className="release__date">Nov 30, 2026</span><span className="badge badge--warning">Config changes</span><span className="badge badge--info">Component updates</span></summary>

**Release Date:** November 30, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.72.0)

<h3>Third-Party Component Updates</h3>

<h4>LiteLLM 1.101.6</h4>

Updated from 1.99.4. For details, see the [LiteLLM 1.101.6 Release Notes ↗](https://github.com/BerriAI/litellm/releases/tag/v1.101.6).

<h3>Configuration Changes</h3>

<h4>LiteLLM Spend Logs</h4>

1. **LiteLLM spend logs enabled by default** — the `disable_spend_logs: true` setting has been removed from the LiteLLM proxy configuration (`litellm/config/litellm-*-config.yaml`). The CodeMie spend ledger is filled from LiteLLM spend logs, so spend, budget, and limit figures require them.

   If the LiteLLM configuration still contains `disable_spend_logs: true`, remove it (or set it to `false`) and restart the LiteLLM proxy pods.

   :::warning Database growth
   Spend logs increase the write load and the size of the LiteLLM database. The default LiteLLM configuration keeps spend logs for 30 days (`maximum_spend_logs_retention_period: "30d"`) and deletes older rows daily at 02:00 (`maximum_spend_logs_cleanup_cron: "0 2 * * *"`). Without a retention period, LiteLLM keeps spend logs indefinitely. Keep both settings configured, and make sure the retention period is long enough for the spend uploader to copy rows before they are deleted. See [Spend Logs Retention](../../configuration/extensions/litellm-proxy/spend-logs-retention.md).
   :::

</details>

<details className="release" id="v2-71-0">
<summary><span className="release__version">CodeMie 2.71.0</span><span className="release__date">Nov 26, 2026</span><span className="badge badge--warning">Config changes</span><span className="badge badge--info">Component updates</span></summary>

**Release Date:** November 26, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.71.0)

<h3>Third-Party Component Updates</h3>

<h4>Elasticsearch and Kibana 8.19.26</h4>

Elasticsearch and Kibana updated to 8.19.26. Follow the [Elasticsearch and Kibana Upgrade](../3rd-party-components/elasticsearch/elasticsearch-kibana-upgrade.md) guide to upgrade existing deployments.

<h4>Fluent Bit 5.2.0</h4>

- **Fluent Bit:** 5.0.7 → 5.2.0
- **`fluent-bit` Helm chart:** 0.57.7 → 0.58.3

For details, see the [Fluent Bit 5.2.0 Release Notes](https://github.com/fluent/fluent-bit/releases/tag/v5.2.0).

**Upgrade instructions:** [Fluent Bit Upgrade](../3rd-party-components/fluent-bit/fluent-bit-upgrade.md)

<h4>CodeMie Keycloak Theme 2.71.0</h4>

- **CodeMie Keycloak Theme:** 2.62.0 → 2.71.0

The 2.62.0 image was published in a manifest format that Docker and containerd cannot unpack. The 2.71.0 image is published in OCI format and pulls correctly.

<h3>Configuration Changes</h3>

<h4>Azure Deployment Scripts</h4>

1. **`AZURE_CLIENT_ID` renamed to `CODEMIE_AZURE_CLIENT_ID`** — the Azure deployment scripts no longer export `AZURE_CLIENT_ID`, which conflicts with Azure CLI and kubelogin authentication.

   If `deployment_outputs.env` was generated by an earlier script version, rename `AZURE_CLIENT_ID` to `CODEMIE_AZURE_CLIENT_ID`. The old name still works but logs a deprecation warning.

</details>

<details className="release" id="v2-70-0">
<summary><span className="release__version">CodeMie 2.70.0</span><span className="release__date">Nov 23, 2026</span><span className="release__no-action">No admin action required</span></summary>

**Release Date:** November 23, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.70.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

<details className="release" id="v2-69-0">
<summary><span className="release__version">CodeMie 2.69.0</span><span className="release__date">Nov 19, 2026</span><span className="badge badge--info">Component updates</span></summary>

**Release Date:** November 19, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.69.0)

<h3>Third-Party Component Updates</h3>

<h4>Keycloak Operator 1.36.0</h4>

Updated Keycloak Operator to 1.36.0.

**Upgrade instructions:** [Keycloak Operator Upgrade 1.35.0 → 1.36.0](../3rd-party-components/keycloak/operator-upgrade.md#upgrade-keycloak-operator-from-1350-to-1360)

<h4>Keycloak</h4>

This release contains two Keycloak updates. They are independent and can be applied separately.

1. **Keycloak image 26.8.2**

   Updated Keycloak to 26.8.2.

   **Upgrade instructions**, in this order:
   1. [Keycloak Upgrade 26.5.7 → 26.6.4](../3rd-party-components/keycloak/keycloak-upgrade/keycloak-26-5-to-26-6.md)
   2. [Keycloak Upgrade 26.6.4 → 26.7.5](../3rd-party-components/keycloak/keycloak-upgrade/keycloak-26-6-to-26-7.md)
   3. [Keycloak Upgrade 26.7.5 → 26.8.2](../3rd-party-components/keycloak/keycloak-upgrade/keycloak-26-7-to-26-8.md)

2. **Keycloak Helm chart 7.4.0**

   Updated the `keycloakx` Helm chart from 7.1.9 to 7.4.0 to prepare for the Envoy Gateway migration.
   - Keycloak keeps the version pinned in `keycloakx.image.tag` in the custom values.
   - The `dbchecker` init container image changed from `docker.io/busybox:1.32` to `docker.io/busybox:1.37`.

   **Upgrade instructions:** [Keycloak Upgrade](../3rd-party-components/keycloak/keycloak-upgrade/index.md)

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

<details className="release" id="v2-68-0">
<summary><span className="release__version">CodeMie 2.68.0</span><span className="release__date">Nov 16, 2026</span><span className="badge badge--info">Component updates</span></summary>

**Release Date:** November 16, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.68.0)

<h3>Third-Party Component Updates</h3>

<h4>Keycloak 26.5.7</h4>

Updated Keycloak to 26.5.7.

**Upgrade instructions:** [Keycloak Upgrade 26.4.5 → 26.5.7](../3rd-party-components/keycloak/keycloak-upgrade/keycloak-26-4-to-26-5.md)

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

<details className="release" id="v2-67-0">
<summary><span className="release__version">CodeMie 2.67.0</span><span className="release__date">Nov 12, 2026</span><span className="badge badge--warning">Config changes</span><span className="badge badge--info">Component updates</span></summary>

**Release Date:** November 12, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.67.0)

<h3>Third-Party Component Updates</h3>

<h4>oauth2-proxy 7.15.6</h4>

Updated from 7.15.3 (Helm chart 10.7.4, previously 10.6.1). The update addresses multiple security vulnerabilities, including two critical authentication bypass advisories. For details, see the release notes for [7.15.4 ↗](https://github.com/oauth2-proxy/oauth2-proxy/releases/tag/v7.15.4), [7.15.5 ↗](https://github.com/oauth2-proxy/oauth2-proxy/releases/tag/v7.15.5), and [7.15.6 ↗](https://github.com/oauth2-proxy/oauth2-proxy/releases/tag/v7.15.6).

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

<h4>AI Katas</h4>

1. **AI Katas are no longer enabled by default** — the UI hides the Katas navigation, pages, floating kata window, and kata leaderboard metrics unless the `features:katas` component is enabled. If users work with [AI Katas](../../../user-guide/ai-katas/katas-overview.md), administrators must enable the feature explicitly by adding the following component to the customer feature configuration. See [Customer Feature Configuration](../../configuration/codemie/customer-feature-configuration.md) for details.

   ```yaml
   components:
     - id: "features:katas"
       settings:
         enabled: true
         name: "AI Katas"
         description: "Show AI Katas navigation, pages, floating kata window and kata metrics in the leaderboard"
   ```

   :::warning AI Katas are unavailable after the upgrade unless enabled
   Deployments that relied on the previous default lose access to AI Katas after upgrading to this release. Add the component above before upgrading to keep the feature available.
   :::

<h4>oauth2-proxy Behavior Changes</h4>

The oauth2-proxy security fixes tighten request handling. The default CodeMie configuration is not affected. Administrators who customized oauth2-proxy should review the [oauth2-proxy changelog ↗](https://github.com/oauth2-proxy/oauth2-proxy/blob/master/CHANGELOG.md) for the 7.15.4, 7.15.5, and 7.15.6 releases.

</details>

<details className="release" id="v2-66-0">
<summary><span className="release__version">CodeMie 2.66.0</span><span className="release__date">Nov 10, 2026</span><span className="badge badge--warning">Config changes</span><span className="badge badge--secondary">1 hotfix</span></summary>

**Release Date:** November 10, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.66.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

<h4>PostgreSQL Database Names</h4>

1. **LiteLLM and Langfuse default database names changed** — the Helm defaults changed from `postgres_litellm` to `litellm` and from `postgres_langfuse` to `langfuse`, matching the databases Terraform creates for dedicated instances (`TF_VAR_litellm_db_config`, `TF_VAR_langfuse_db_config`).

   :::warning Shared database upgrades
   If LiteLLM or Langfuse already runs on the shared CodeMie PostgreSQL instance under the old name, set `db.database` (LiteLLM) and `langfuse.postgresql.database` (Langfuse) to the old name in the values files. Otherwise the services connect to a new, empty database.
   :::

<h3>Hotfixes</h3>

- **2.66.1** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.66.1) – November 10, 2026

</details>

<details className="release" id="v2-65-0">
<summary><span className="release__version">CodeMie 2.65.0</span><span className="release__date">Nov 6, 2026</span><span className="badge badge--danger">Breaking</span><span className="badge badge--warning">Config changes</span><span className="badge badge--secondary">3 hotfixes</span><span className="badge badge--info">Component updates</span></summary>

**Release Date:** November 6, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.65.0)

<h3>Third-Party Component Updates</h3>

<h4>NATS 2.15.2</h4>

NATS upgraded from 2.11.0

<h3>Configuration Changes</h3>

<h4>LiteLLM Spend Ledger</h4>

1. **[BREAKING] LiteLLM spend collector and related variables removed** — spend, budget, limit, and analytics figures are now served from a single spend ledger (`litellm_spend_logs`) that is filled by the spend uploader. The following variables are no longer read and must be removed from `extraEnv` if present.

   | Removed variable                                                                                                       | Replaced by                                                                                                                                             |
   | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | `LITELLM_SPEND_COLLECTOR_ENABLED`, `LITELLM_SPEND_COLLECTOR_SCHEDULE`                                                  | `LITELLM_SPEND_UPLOADER_ENABLED`, `LITELLM_SPEND_UPLOADER_SCHEDULE` (see the next item)                                                                 |
   | `LITELLM_BUDGET_RESET_TRACKER_ENABLED`, `LITELLM_BUDGET_RESET_TRACKER_SCHEDULE`, `LITELLM_BUDGET_RESET_WINDOW_MINUTES` | No replacement; budget periods are calculated from the ledger. Daily reset reconciliation remains available via `LITELLM_BUDGET_RESET_RECONCILIATION_*` |
   | `BUDGET_USAGE_STALENESS_THRESHOLD_MS`, `BUDGET_MEMBER_SPEND_STALENESS_THRESHOLD_MS`                                    | No replacement; figures are calculated from the ledger on read                                                                                          |
   | `CLI_METRICS_CUTOFF_DATE`                                                                                              | No replacement                                                                                                                                          |

   :::warning Spend figures depend on the spend uploader
   Deployments that relied on the spend collector must enable the spend uploader, otherwise spend and budget consumption figures are missing or incomplete.
   :::

2. **Enable the spend uploader and activate the ledger** — required for deployments that route requests through LiteLLM.

   :::warning LiteLLM spend logs must be enabled
   The spend ledger is filled from the LiteLLM `LiteLLM_SpendLogs` table. If LiteLLM spend logs are disabled (`disable_spend_logs: true` in `general_settings`), the table stays empty and spend, budget, and limit figures are missing. Remove `disable_spend_logs: true` from the LiteLLM configuration (or set it to `false`) and restart the LiteLLM proxy pods before enabling the spend uploader. See [Spend Logs Retention](../../configuration/extensions/litellm-proxy/spend-logs-retention.md#enabling-spend-logs).
   :::
   1. Set `LITELLM_SPEND_UPLOADER_ENABLED: "true"` and configure the LiteLLM database connection (`LITELLM_SPEND_UPLOADER_LITELLM_DB_URL`, or `LITELLM_SPEND_UPLOADER_LITELLM_DB_HOST` and `LITELLM_SPEND_UPLOADER_LITELLM_DB_USER` with the related variables).
   2. Wait for the first run to finish loading the historical spend logs.
   3. Set `SPEND_LEDGER_COVERAGE_FLOOR` to the timestamp of the earliest request in the completed load and restart the API pods.

   The LiteLLM database connection supports IAM token authentication: with `PG_IAM_AUTH_PROVIDER` set, leave the password empty (or omit it from the URL) and a short-lived token is used.

   :::warning API validates the LiteLLM database connection at startup
   When `LITELLM_SPEND_UPLOADER_ENABLED` is `true` and the LiteLLM database is configured, the API connects to the LiteLLM database at startup and does not start if the credentials are rejected or the database is unreachable. Verify the connection settings before upgrading.
   :::

   See [Project Budget Management](../../configuration/codemie/project-budget-management.md#spend-tracking) for details.

3. **New optional variables** — `SPEND_LEDGER_*` settings for coverage, projection, and read isolation, and `EVENT_LOOP_LAG_*` settings for event loop monitoring. All have defaults. See [API Configuration](../../configuration/codemie/api-configuration.md#litellm-spend-ledger).

<h4>Model Retirements</h4>

The following models are retired on **November 19, 2026** according to the [Azure OpenAI model retirement schedule ↗](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirement-schedule) and the [Gemini 3.6 Flash model page ↗](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/3-6-flash). After this date, requests to these models fail. Their configuration examples have been removed from [LiteLLM Model Configuration](../../configuration/extensions/litellm-proxy/model-configuration.md).

| Retired model        | Provider     | Retirement date | Recommended replacement |
| -------------------- | ------------ | --------------- | ----------------------- |
| `o1`                 | Azure OpenAI | Nov 19, 2026    | `gpt-5.6-sol`           |
| `o3-2025-04-16`      | Azure OpenAI | Nov 19, 2026    | `gpt-5.6-sol`           |
| `o3-mini`            | Azure OpenAI | Nov 19, 2026    | `gpt-5.6-terra`         |
| `o4-mini-2025-04-16` | Azure OpenAI | Nov 19, 2026    | `gpt-5.6-terra`         |
| `gemini-3.6-flash`   | Vertex AI    | Nov 19, 2026    | `gemini-3.8-flash`      |

:::warning Update model references before November 19, 2026
Remove the retired models from the LiteLLM configuration and replace them with the recommended models. Also update any assistants, workflows, and premium model lists that still reference them.
:::

<h4>NATS Configuration</h4>

**[BREAKING] NATS configuration values moved to `nats` root section** - NATS is now dependency of `codemie-nats` helm chart.

<h3>Hotfixes</h3>

- **2.65.1** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.65.1) – November 6, 2026
- **2.65.2** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.65.2) – November 6, 2026
- **2.65.3** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.65.3) – November 6, 2026

</details>

<details className="release" id="v2-64-0">
<summary><span className="release__version">CodeMie 2.64.0</span><span className="release__date">Nov 3, 2026</span><span className="release__no-action">No admin action required</span></summary>

**Release Date:** November 3, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.64.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

## Older Releases {#older-releases}

Releases from previous months, grouped by year and month. Expand a month to see its releases.

### 2026 {#older-2026}

<details className="release-archive" id="2026-10">
<summary><span className="release-archive__month">October</span><span className="release-archive__count">9 releases</span><span className="release-archive__range">2.55.0 – 2.63.0</span></summary>

<details className="release" id="v2-63-0">
<summary><span className="release__version">CodeMie 2.63.0</span><span className="release__date">Oct 30, 2026</span><span className="badge badge--info">Component updates</span></summary>

**Release Date:** October 30, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.63.0)

<h3>Third-Party Component Updates</h3>

<h4>LiteLLM 1.99.4</h4>

Updated from 1.99.2. For details, see the [LiteLLM 1.99.4 Release Notes ↗](https://github.com/BerriAI/litellm/releases/tag/v1.99.4).

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

<details className="release" id="v2-62-0">
<summary><span className="release__version">CodeMie 2.62.0</span><span className="release__date">Oct 26, 2026</span><span className="badge badge--warning">Config changes</span></summary>

**Release Date:** October 26, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.62.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

<h4>CodeMie Keycloak Theme</h4>

Updated from 2.50.0 to 2.62.0. This update upgrades the base build container image to Node.js 24 (`dhi.io/node:24-alpine3.23-dev`).

</details>

<details className="release" id="v2-61-0">
<summary><span className="release__version">CodeMie 2.61.0</span><span className="release__date">Oct 22, 2026</span><span className="badge badge--warning">Config changes</span></summary>

**Release Date:** October 22, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.61.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

<h4>LiteLLM graceful drain</h4>

LiteLLM pods now drain in-flight requests through the `/health/drain` endpoint before they stop. This was added so that rollouts and scale-down no longer drop requests that are still being served. The drain call is authorized with a token stored in the new `litellm-drain-token` secret. The `general_settings.enable_drain_endpoint: true` setting and the `preStop` hook are already included in the updated `litellm/config/litellm-<cloud>-config.yaml` and `litellm/values-<cloud>.yaml` files.

**Actions required**

- Only if LiteLLM Proxy is deployed:
  - Automated deployment: no action required, `helm-charts.sh` creates the `litellm-drain-token` secret.
  - Manual deployment: create the secret before upgrading, see [Manual Deployment](../../deployment/extensions/litellm-proxy/deployment/manual-deployment.md).
  - Custom LiteLLM `values.yaml` or config files: copy the `extraEnvVars`, `lifecycle.preStop` and `enable_drain_endpoint` settings from the updated files.

</details>

<details className="release" id="v2-60-0">
<summary><span className="release__version">CodeMie 2.60.0</span><span className="release__date">Oct 19, 2026</span><span className="badge badge--info">Component updates</span></summary>

**Release Date:** October 19, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.60.0)

<h3>Third-Party Component Updates</h3>

<h4>Keycloak Operator 1.35.0</h4>

Existing deployments need [CRDs update](../3rd-party-components/keycloak/operator-upgrade.md).

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

<details className="release" id="v2-59-0">
<summary><span className="release__version">CodeMie 2.59.0</span><span className="release__date">Oct 16, 2026</span><span className="release__no-action">No admin action required</span></summary>

**Release Date:** October 16, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.59.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

<details className="release" id="v2-58-0">
<summary><span className="release__version">CodeMie 2.58.0</span><span className="release__date">Oct 12, 2026</span><span className="badge badge--warning">Config changes</span></summary>

**Release Date:** October 12, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.58.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

<h4>Code Executor</h4>

These applicable only if the Code Executor tool is enabled:

- The meaning of `CODE_EXECUTOR_SECURITY_THRESHOLD` values is corrected. Previously the values were inverted: `LOW` enforced the strictest policy and `HIGH` the most permissive. They now match the parameter name: `LOW` is permissive and `HIGH` is the most restrictive. The default value changed from `LOW` to `HIGH`, which enforces the same policy the old default did.
- CodeExecutor Docker image name has changed from `codemie-python` to `codemie-code-executor`. `codemie-python` image is available but no longer supported in favor to `codemie-code-executor` image.

**Actions required**

- Only if `CODE_EXECUTOR_SECURITY_THRESHOLD` is set explicitly:
  - Previously set to `LOW`: change it to `HIGH` to keep the same enforcement level.
  - Previously set to `HIGH`: change it to `LOW` to keep the same enforcement level.
  - Not set, or the Code Executor tool is disabled: no action required.
- Only if `CODE_EXECUTOR_DOCKER_IMAGE` is set explicitly:
  - Update docker image name from `codemie-python` to `codemie-code-executor`. Ensure image tag is set to `2.58.0` or newer.
  - Not set, or the Code Executor tool is disabled: no action required.

</details>

<details className="release" id="v2-57-0">
<summary><span className="release__version">CodeMie 2.57.0</span><span className="release__date">Oct 9, 2026</span><span className="badge badge--info">Component updates</span><span className="badge badge--warning">Config changes</span><span className="badge badge--secondary">2 hotfixes</span></summary>

:::danger Upgrade not recommended
Versions **2.57.0** and **2.57.1** contain known issues and are not recommended for upgrade. Environments already running either version should move to the latest hotfix release, **2.57.2**.
:::

**Release Date:** October 9, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.57.0)

<h3>Third-Party Component Updates</h3>

<h4>CodeMie Code CLI 0.15.8</h4>

The recommended CLI version is updated to [v0.15.8](https://github.com/codemie-ai/codemie-code/releases/tag/v0.15.8).

<h3>Configuration Changes</h3>

<h4>CodeMie Code CLI</h4>

1. **Minimum CodeMie Code CLI version**: the backend environment variable `CODEMIE_MIN_CLI_VERSION` enforces a minimum CLI version of `0.15.6`. Upgrading to `0.15.8` is recommended.

<h3>Hotfixes</h3>

- **2.57.1** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.57.1) – October 9, 2026
- **2.57.2** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.57.2) – October 9, 2026

</details>

<details className="release" id="v2-56-0">
<summary><span className="release__version">CodeMie 2.56.0</span><span className="release__date">Oct 5, 2026</span><span className="badge badge--warning">Config changes</span></summary>

**Release Date:** October 5, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.56.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

1. **LiteLLM Bedrock route for Claude Haiku 4.5**: updated `litellm_params.model` from `bedrock/converse/<model_id>` to `bedrock/<model_id>`. When LiteLLM WebSearch interception is configured, searches on Haiku 4.5 executed successfully under both routes, but the Converse adapter did not return the native Anthropic search metadata blocks expected by Claude Code (`codemie-code`), displaying `WebSearch 0`. Switching to native `bedrock/` delivers the proper `server_tool_use` and `web_search_tool_result` structures, so search events are accurately reflected. CodeMie UI and workflows remain unaffected.

   :::note
   LiteLLM WebSearch interception is an optional proxy feature that requires [separate setup](https://docs.litellm.ai/docs/integrations/websearch_interception).
   :::

   See [LiteLLM Model Configuration](../../configuration/extensions/litellm-proxy/model-configuration.md#claude-haiku-45) for details.

</details>

<details className="release" id="v2-55-0">
<summary><span className="release__version">CodeMie 2.55.0</span><span className="release__date">Oct 1, 2026</span><span className="badge badge--warning">Config changes</span></summary>

**Release Date:** October 1, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.55.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

1. **Code Executor** — changes in `codemie-api` — only applies if Code Executor tool is enabled:
   - `CODE_EXECUTOR_SANDBOX_MODE` env var now defaults to `sandbox-jobs` — `sandbox-shared` will be removed in next releases.
   - `CODE_EXECUTOR_NAMESPACE` env var default value changed to `codemie-code-executor` (previously `codemie-runtime`).

   :::warning
   If the Code Executor already uses a custom namespace, keep `CODE_EXECUTOR_NAMESPACE` and `features.tools.code_executor.namespace.name` set to that namespace and ensure RBAC stays enabled in codemie-api helm chart — otherwise the executor now defaults to the `codemie-code-executor` namespace.

   The old `rbac.namespace` key is removed; migrate to `namespace.name`:

   ```yaml
   features:
     tools:
       code_executor:
         namespace:
           name: "<namespace>"
   ```

   :::

   See [Code Executor Configuration](../../configuration/codemie/code-executor-configuration.md#namespace-configuration) for details.

</details>

</details>

<details className="release-archive" id="2026-09">
<summary><span className="release-archive__month">September</span><span className="release-archive__count">9 releases</span><span className="release-archive__range">2.46.0 – 2.54.0</span></summary>

<details className="release" id="v2-54-0">
<summary><span className="release__version">CodeMie 2.54.0</span><span className="release__date">Sep 29, 2026</span><span className="badge badge--info">Component updates</span></summary>

**Release Date:** September 29, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.54.0)

<h3>Third-Party Component Updates</h3>

<h4>LiteLLM 1.99.2</h4>

Updated from 1.96.2 (Helm chart 1.96.2 to 1.99.0). For details, see the [LiteLLM 1.99.2 Release Notes ↗](https://github.com/BerriAI/litellm/releases/tag/v1.99.2).

:::note Container-only release
LiteLLM 1.99.2 is a container-only release and is not published to PyPI.
:::

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

<details className="release" id="v2-53-0">
<summary><span className="release__version">CodeMie 2.53.0</span><span className="release__date">Sep 24, 2026</span><span className="badge badge--secondary">1 hotfix</span></summary>

**Release Date:** September 24, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.53.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

<h3>Hotfixes</h3>

- **2.53.1** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.53.1) – September 25, 2026

</details>

<details className="release" id="v2-52-0">
<summary><span className="release__version">CodeMie 2.52.0</span><span className="release__date">Sep 21, 2026</span><span className="release__no-action">No admin action required</span></summary>

**Release Date:** September 21, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.52.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

<details className="release" id="v2-51-0">
<summary><span className="release__version">CodeMie 2.51.0</span><span className="release__date">Sep 17, 2026</span><span className="badge badge--secondary">1 hotfix</span></summary>

**Release Date:** September 17, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.51.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

<h3>Hotfixes</h3>

- **2.51.1** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.51.1) – September 18, 2026

</details>

<details className="release" id="v2-50-0">
<summary><span className="release__version">CodeMie 2.50.0</span><span className="release__date">Sep 14, 2026</span><span className="badge badge--info">Component updates</span><span className="badge badge--warning">Config changes</span></summary>

**Release Date:** September 14, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.50.0)

<h3>Third-Party Component Updates</h3>

<h4>LiteLLM 1.96.2</h4>

Updated from 1.93.0. For details, see the [LiteLLM 1.96.2 Release Notes ↗](https://github.com/BerriAI/litellm/releases/tag/v1.96.2).

<h3>Configuration Changes</h3>

<h4>CodeMie Keycloak Theme</h4>

Updated from 2.15.2 to 2.50.0. This update addresses security vulnerabilities in the base Alpine Linux image.

</details>

<details className="release" id="v2-49-0">
<summary><span className="release__version">CodeMie 2.49.0</span><span className="release__date">Sep 10, 2026</span><span className="release__no-action">No admin action required</span></summary>

**Release Date:** September 10, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.49.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

<details className="release" id="v2-48-0">
<summary><span className="release__version">CodeMie 2.48.0</span><span className="release__date">Sep 8, 2026</span><span className="release__no-action">No admin action required</span></summary>

**Release Date:** September 8, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.48.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

<details className="release" id="v2-47-0">
<summary><span className="release__version">CodeMie 2.47.0</span><span className="release__date">Sep 7, 2026</span><span className="release__no-action">No admin action required</span></summary>

**Release Date:** September 7, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.47.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

<details className="release" id="v2-46-0">
<summary><span className="release__version">CodeMie 2.46.0</span><span className="release__date">Sep 1, 2026</span><span className="release__no-action">No admin action required</span></summary>

**Release Date:** September 1, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.46.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

</details>

<details className="release-archive" id="2026-08">
<summary><span className="release-archive__month">August</span><span className="release-archive__count">4 releases</span><span className="release-archive__range">2.42.0 – 2.45.0</span></summary>

<details className="release" id="v2-45-0">
<summary><span className="release__version">CodeMie 2.45.0</span><span className="release__date">Aug 28, 2026</span><span className="badge badge--info">Component updates</span><span className="badge badge--secondary">1 hotfix</span></summary>

**Release Date:** August 28, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.45.0)

<h3>Third-Party Component Updates</h3>

<h4>Langfuse 3.224.1</h4>

Updated from 3.129.0. For details, see the [Langfuse 3.224.1 Release Notes ↗](https://github.com/langfuse/langfuse/releases/tag/v3.224.1).

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

<h3>Hotfixes</h3>

- **2.45.1** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.45.1) – August 28, 2026

</details>

<details className="release" id="v2-44-0">
<summary><span className="release__version">CodeMie 2.44.0</span><span className="release__date">Aug 20, 2026</span><span className="badge badge--warning">Config changes</span><span className="badge badge--secondary">1 hotfix</span></summary>

**Release Date:** August 20, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.44.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

1. **AWS Terraform changes**
   - **S3 user data bucket encryption switched to SSE-KMS** — the user data S3 bucket is now encrypted with a dedicated customer-managed KMS key instead of SSE-S3 (`AES256`). This change only applies to objects uploaded after the update; existing objects keep their current encryption and remain fully readable. To re-encrypt existing files with the new key:
     1. Run:
        ```bash
        aws s3 cp s3://<AWS_S3_BUCKET_NAME>/ s3://<AWS_S3_BUCKET_NAME>/ --recursive
        ```
   - **Terraform state bucket encryption switched to SSE-KMS**, restricted to the deployer role. `aws-terraform.sh` migrates existing deployments automatically; for manual deployments, see [updated backend init commands](../../deployment/infrastructure-deployment/kubernetes.mdx#manual-deployment).
   - **RDS PostgreSQL now uses IAM database authentication** — `codemie-api` on AWS connects to the RDS PostgreSQL instance using short-lived IAM authentication tokens instead of a static password. Existing deployments must be migrated — see [Upgrading an Existing Deployment to IAM Authentication](../../deployment/platform-deployment/manual/kubernetes/data-layer.mdx#upgrading-an-existing-deployment-to-iam-authentication).

<h3>Hotfixes</h3>

- **2.44.1** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.44.1) – August 20, 2026

</details>

<details className="release" id="v2-43-0">
<summary><span className="release__version">CodeMie 2.43.0</span><span className="release__date">Aug 12, 2026</span><span className="badge badge--info">Component updates</span></summary>

**Release Date:** August 12, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.43.0)

<h3>Third-Party Component Updates</h3>

<h4>LiteLLM 1.93.0</h4>

Updated from 1.83.7. For details, see the [LiteLLM 1.93.0 Release Notes ↗](https://github.com/BerriAI/litellm/releases/tag/v1.93.0).

<h4>oauth2-proxy 7.15.3</h4>

Updated from 7.15.1. For details, see the [oauth2-proxy 7.15.3 Release Notes ↗](https://github.com/oauth2-proxy/oauth2-proxy/releases/tag/v7.15.3).

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

<details className="release" id="v2-42-0">
<summary><span className="release__version">CodeMie 2.42.0</span><span className="release__date">Aug 4, 2026</span><span className="badge badge--warning">Config changes</span></summary>

**Release Date:** August 4, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.42.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

1. **Container image registry path updated in `codemie-helm-charts` values files** — the default container image repository has changed from `prod` to `codemie-clients-releases` in the Helm chart values.

   Affected charts: `codemie`, `codemie-ui`, `codemie-nats-auth-callout`, `codemie-mcp-connect-service`, `mermaid-server`.

   :::warning
   All existing releases are available in both repositories, and future releases will continue to be published to both. Therefore, no immediate action is required. However, updating any custom `values.yaml` overrides that reference `prod` to use `codemie-clients-releases` is recommended.
   :::

</details>

</details>

<details className="release-archive" id="2026-07">
<summary><span className="release-archive__month">July</span><span className="release-archive__count">5 releases</span><span className="release-archive__range">2.37.0 – 2.41.0</span></summary>

<details className="release" id="v2-41-0">
<summary><span className="release__version">CodeMie 2.41.0</span><span className="release__date">Jul 27, 2026</span><span className="badge badge--danger">Breaking</span><span className="badge badge--warning">Config changes</span></summary>

**Release Date:** July 27, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.41.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

1. **[BREAKING] Frontend environment variables removed from `codemie-ui`** — the following variables have been removed from the `codemie-ui` Helm chart and runtime config and replaced by backend-side mechanisms.

   | Removed variable             | Default | Replaced by                                            |
   | ---------------------------- | ------- | ------------------------------------------------------ |
   | `viteEnableBudgetManagement` | `false` | `features:budgetManagement` in `customer-config.yaml`  |
   | `VITE_SHOW_ALL_PROJECTS`     | `false` | `features:showAllProjects` in `customer-config.yaml`   |
   | `viteEnableUserManagement`   | `false` | Computed from `ENABLE_USER_MANAGEMENT` backend env var |
   | `VITE_IS_ENTERPRISE_EDITION` | `false` | Computed from enterprise package auto-detection        |
   | `viteIdpProvider`            | —       | Computed from `IDP_PROVIDER` backend env var           |
   | `viteMcpAuthOrigin`          | —       | Computed from `CALLBACK_API_BASE_URL` backend env var  |
   | `viteBannerMessage`          | —       | `bannerMessage` entry in `customer-config.yaml`        |

   See [Customer Feature Configuration](../../configuration/codemie/customer-feature-configuration.md) for full deployment instructions.

2. **New YAML-configurable entries added to `customer-config.yaml`**:

   | New entry               | Description                                            |
   | ----------------------- | ------------------------------------------------------ |
   | `mcpAuthTimeoutSeconds` | MCP authentication timeout in seconds (default: `60`)  |
   | `bannerMessage`         | Text content of the banner message (default: disabled) |
   | `bannerLinkLabel`       | Label for the banner link (default: disabled)          |
   | `bannerLinkRoute`       | Route/URL for the banner link (default: disabled)      |

   See [Customer Feature Configuration](../../configuration/codemie/customer-feature-configuration.md) for configuration details.

</details>

<details className="release" id="v2-40-0">
<summary><span className="release__version">CodeMie 2.40.0</span><span className="release__date">Jul 20, 2026</span><span className="release__no-action">No admin action required</span></summary>

**Release Date:** July 20, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.40.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

<details className="release" id="v2-39-0">
<summary><span className="release__version">CodeMie 2.39.0</span><span className="release__date">Jul 14, 2026</span><span className="badge badge--secondary">1 hotfix</span></summary>

**Release Date:** July 14, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.39.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

<h3>Hotfixes</h3>

- **2.39.1** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.39.1) – July 2, 2026

</details>

<details className="release" id="v2-38-0">
<summary><span className="release__version">CodeMie 2.38.0</span><span className="release__date">Jul 9, 2026</span><span className="badge badge--warning">Config changes</span></summary>

**Release Date:** July 9, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.38.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

1. **Google OAuth credentials required for Google Docs datasources** — Google Docs indexing now authenticates via per-user Google OAuth instead of a shared service account. Three new environment variables must be set before Google Docs datasources can be created:

   | Variable                     | Description                                                                                                                                |
   | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
   | `GOOGLE_OAUTH_CLIENT_ID`     | OAuth 2.0 Client ID from Google Cloud Console                                                                                              |
   | `GOOGLE_OAUTH_CLIENT_SECRET` | OAuth 2.0 Client Secret from Google Cloud Console                                                                                          |
   | `CALLBACK_API_BASE_URL`      | Public HTTPS hostname of the deployment (defaults to `http://host.docker.internal:8080` — must be overridden in all non-local deployments) |

   See [Google OAuth](../../configuration/codemie/api-configuration.md#google-oauth) in the API Configuration guide for the full Google Cloud Console setup steps. See also [Add and Index Google Data Source](../../../user-guide/data-source/datasources-types/add-google-data-source.md) for datasource setup instructions.

   :::warning Action required
   Existing Google Docs datasources that relied on the service account sharing approach will need to be updated.
   :::

2. **Code Executor is disabled by default** — set `CODE_EXECUTOR_ENABLED=true` to opt in; while disabled, the tool is neither listed in the tools catalog nor executed.
3. **`AUTHORIZED_APPS_ALLOWED_KEY_DOMAINS` required for Authorized Applications** — set it to the list of domains allowed to host `public_key_url` keys before relying on the Authorized Applications configuration. Requests referencing a `public_key_url` on a domain not in the allowlist are rejected.

<h3>Other Improvements</h3>

This release also delivers a set of security and hardening improvements across the CodeMie platform.

- Removed the local mode of Code Executor; the sandboxed Code Executor tool is now disabled by default and must be explicitly enabled via `CODE_EXECUTOR_ENABLED`.
- Hardened Authorized Applications by validating `public_key_url` domains against an explicit allowlist (`AUTHORIZED_APPS_ALLOWED_KEY_DOMAINS`).

</details>

<details className="release" id="v2-37-0">
<summary><span className="release__version">CodeMie 2.37.0</span><span className="release__date">Jul 2, 2026</span><span className="badge badge--secondary">1 hotfix</span></summary>

**Release Date:** July 2, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.37.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

<h3>Other Improvements</h3>

This release also delivers a set of security and hardening improvements across the CodeMie platform, its infrastructure, and supporting services.

<h4>Code Execution &amp; Tooling Security</h4>

- Deprecated the legacy Python tool in favor of the sandboxed CodeExecutor tool.
- Hardened the Code Executor by closing security-policy and threshold bypass paths and strengthening execution isolation.
- Reduced arbitrary code-execution risk in MCP server configuration and added corresponding security validation.
- Mitigated remote code-execution risks in workspace script execution and MCP tools.
- Hardened the internal MCP-Connect service bridge.

<h4>Authentication, Authorization &amp; Access Control</h4>

- Revised legacy header-based authentication logic and removed an redundant authentication header.
- Reviewed AWS IAM trust policies for service accounts and hardened cloud IAM configurations, including role-chaining and access-scope reductions.

<h4>Platform &amp; Dependency Maintenance</h4>

- Upgraded multiple platform components and dependencies (logging, search, networking, storage drivers, and security sensors) to address known CVEs, including a kernel-level fix.
- Reviewed and reduced exposure of internal code-execution endpoints.

<h4>AWS Infrastructure</h4>

- Reviewed and tightened cluster API access, IMDS access, and authentication tokens.
- Improved project configuration security, enabled default fault-tolerance and monitoring for the managed database, and enabled versioning for user-data storage.
- Disabled EKS Auto Mode IAM policy for cluster role.
- Revised IAM policies permissions and improved observability and encryption for the EKS cluster.
- Enabled reuse of an existing VPC / subnets and enabled enforcement of network policies for the VPC CNI.
- Removed EKS SSH key pair creation and usage.

<h3>Hotfixes</h3>

- **2.37.1** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.37.1) – July 2, 2026

</details>

</details>

<details className="release-archive" id="2026-06">
<summary><span className="release-archive__month">June</span><span className="release-archive__count">6 releases</span><span className="release-archive__range">2.31.0 – 2.36.0</span></summary>

<details className="release" id="v2-36-0">
<summary><span className="release__version">CodeMie 2.36.0</span><span className="release__date">Jun 26, 2026</span><span className="badge badge--warning">Config changes</span><span className="badge badge--secondary">1 hotfix</span></summary>

**Release Date:** June 26, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.36.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

1. **AWS Terraform changes**
   - **IMDS hop limit reduced to 1** — prevents containers from accessing the instance metadata service.
   - **S3 user data bucket versioning enabled** — the user data S3 bucket now has versioning enabled, protecting against accidental deletion and overwrites. Noncurrent object versions are automatically expired after 365 days.
   - **`AmazonBedrockFullAccess` replaced with a custom IAM policy** — the broad AWS-managed policy is replaced with a least-privilege custom policy scoped to Anthropic, Amazon Titan, Qwen, and Moonshot AI models, including cross-region inference profiles for all supported prefixes (`us`, `eu`, `ap`, `global`, `jp`, `au`).

<h3>Hotfixes</h3>

- **2.36.1** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.36.1) – June 29, 2026

</details>

<details className="release" id="v2-35-0">
<summary><span className="release__version">CodeMie 2.35.0</span><span className="release__date">Jun 22, 2026</span><span className="badge badge--warning">Config changes</span></summary>

**Release Date:** June 22, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.35.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

1. **`security.processAuthSecret` removed from AI/Run CodeMie Backend Helm chart** — the static shared-secret approach for inter-process authentication (`INTERNAL_BIND_KEY`) has been replaced with per-request HMAC signing. The key is now generated in-memory at pod startup and no Kubernetes Secret is needed.

   :::tip Configuration housekeeping
   If the **AI/Run CodeMie Backend** Helm chart values still contain `security.processAuthSecret`, it can be safely removed:

   ```yaml
   # Remove the following block from the custom Helm values:
   security:
     processAuthSecret:
       create: false
       name: "internal-bind-key"
       field: "bind-key"
   ```

   If a Kubernetes Secret for `INTERNAL_BIND_KEY` was created manually (e.g. for ArgoRollout deployments), it can also be safely deleted.
   :::

2. **MCP Connect Service isolated to a dedicated Kubernetes namespace** — `codemie-mcp-connect-service` is now deployed in its own `codemie-mcp-connect-service` namespace with Pod Security Admission (`restricted`) enforced. This improves workload isolation and aligns with security best practices.

   :::tip Script deployments
   The provided deployment script handles namespace creation, Pod Security Admission labeling, and service deployment automatically. No manual action is required.
   :::

   :::note Manual migration (without deployment script)
   To apply the same isolation manually:
   1. Create the namespace and apply Pod Security Admission labels:

      ```bash
      kubectl create namespace codemie-mcp-connect-service
      kubectl label namespace codemie-mcp-connect-service \
        pod-security.kubernetes.io/enforce=restricted \
        pod-security.kubernetes.io/enforce-version=latest \
        --overwrite
      ```

   2. Redeploy the Helm chart into the new namespace and update `MCP_CONNECT_URL` in the **AI/Run CodeMie Backend** Helm values:

      ```yaml
      - name: MCP_CONNECT_URL
        value: "http://codemie-mcp-connect-service-{MCP_CONNECT_BUCKET}.codemie-mcp-connect-service-headless.codemie-mcp-connect-service:3000"
      ```

   3. Delete the old deployment from the `codemie` namespace.
      :::

   :::tip Network isolation hardening
   Applying Kubernetes `NetworkPolicy` to the `codemie-mcp-connect-service` namespace is
   recommended to enforce least-privilege traffic controls. See
   [Network Policies for MCP Connect Service](../../security/network-policies/mcp-connect-service.mdx) for
   cloud-specific configurations and helper scripts.
   :::

3. **AWS Terraform changes**
   - **KMS hardening** — replaced the account-root `kms:*` wildcard with least-privilege policies. Key administrators now have management permissions only, and the IRSA role has cryptographic operations only. The KMS IAM policy scope is narrowed to the specific key. Review KMS-dependent workloads for access regressions after upgrading.
   - **Multi-AZ enabled by default for all RDS instances** — all RDS instances (main CodeMie, Keycloak, LiteLLM, Langfuse) now run with a standby replica in a secondary Availability Zone, providing automatic failover in case of an AZ outage. The change is applied during the next scheduled RDS maintenance window.
   - **Network Policy enforcement enabled for the AWS VPC CNI addon.**

</details>

<details className="release" id="v2-34-0">
<summary><span className="release__version">CodeMie 2.34.0</span><span className="release__date">Jun 15, 2026</span><span className="badge badge--warning">Config changes</span></summary>

**Release Date:** June 15, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.34.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

1. External Secrets Operator IRSA provisioning removed from AWS Terraform code.

2. SSH key pair module and its usage in the EKS cluster configuration removed from AWS Terraform code.

3. Fluent-bit version upgrade from 4.2.3.1 to 5.0.7.

4. Spot node group (`worker_group_spot`) removed from AWS EKS Terraform configuration — the Auto Scaling Group was permanently scaled to zero. Associated IAM role, instance profile, and launch template are destroyed on the next `terraform apply`.

</details>

<details className="release" id="v2-33-0">
<summary><span className="release__version">CodeMie 2.33.0</span><span className="release__date">Jun 9, 2026</span><span className="release__no-action">No admin action required</span></summary>

**Release Date:** June 9, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.33.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

<details className="release" id="v2-32-0">
<summary><span className="release__version">CodeMie 2.32.0</span><span className="release__date">Jun 4, 2026</span><span className="badge badge--warning">Config changes</span></summary>

**Release Date:** June 4, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.32.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

1. AWS EKS authentication via ConfigMap no longer supported and removed from terraform scripts.

2. Added optional provisioning AWS Valkey (Redis Cache).

   :::tip Redis usage
   Redis instance is required to enable functionality such as WebHook rate limiter.
   :::

</details>

<details className="release" id="v2-31-0">
<summary><span className="release__version">CodeMie 2.31.0</span><span className="release__date">Jun 1, 2026</span><span className="release__no-action">No admin action required</span></summary>

**Release Date:** June 1, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.31.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

</details>

<details className="release-archive" id="2026-05">
<summary><span className="release-archive__month">May</span><span className="release-archive__count">6 releases</span><span className="release-archive__range">2.25.0 – 2.30.0</span></summary>

<details className="release" id="v2-30-0">
<summary><span className="release__version">CodeMie 2.30.0</span><span className="release__date">May 27, 2026</span><span className="badge badge--warning">Config changes</span><span className="badge badge--info">Component updates</span><span className="badge badge--secondary">1 hotfix</span></summary>

**Release Date:** May 27, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.30.0)

<h3>Third-Party Component Updates</h3>

<h4>Keycloak Operator 1.34.0</h4>

keycloak-operator has been updated from 1.32.0 to 1.34.0 (Helm chart 1.32.0 to 1.34.0). For details, see the [keycloak-operator 1.34.0 Release Notes ↗](https://github.com/epam/edp-keycloak-operator/releases/tag/v1.34.0).

Starting from v1.33.0, keycloak-operator no longer auto-appends the `/auth` context path. If Keycloak is deployed with a context path (e.g. `/auth`), include it explicitly in `keycloak.url` in the `oauth2-proxy` Helm chart values (e.g. `http://keycloakx-http/auth`). If Keycloak runs without a context path, leave the URL as-is.

<h3>Configuration Changes</h3>

1. **`opsPool` removed from AI/Run CodeMie Backend Helm chart** - this workload was deprecated and is no longer supported. Remove all `opsPool.*` fields from the custom Helm values before upgrading.

   :::tip Configuration housekeeping
   If the **AI/Run CodeMie Backend** Helm chart values still contain `opsPool`, it can be safely removed.
   :::

<h3>Hotfixes</h3>

- **2.30.1** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.30.1) – May 29, 2026

</details>

<details className="release" id="v2-29-0">
<summary><span className="release__version">CodeMie 2.29.0</span><span className="release__date">May 22, 2026</span><span className="badge badge--danger">Breaking</span><span className="badge badge--warning">Config changes</span><span className="badge badge--secondary">1 hotfix</span></summary>

**Release Date:** May 22, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.29.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

1. **[BREAKING]** Ingress annotations removed from upstream Helm charts

   :::danger Breaking Change
   These annotations are no longer shipped as defaults in the Helm charts but are still required for oauth2-proxy authentication to work. Add them to the custom Helm values before upgrading to preserve this behavior.
   :::

   The following oauth2-proxy ingress annotations announced for removal in 2.28.0 have been removed from the default values of the **AI/Run CodeMie Backend** and **AI/Run CodeMie UI** Helm charts:

   ```yaml
   nginx.ingress.kubernetes.io/auth-response-headers: X-Auth-Request-Access-Token,Authorization
   nginx.ingress.kubernetes.io/auth-signin: https://$host/oauth2/start?rd=$escaped_request_uri
   nginx.ingress.kubernetes.io/auth-url: http://oauth2-proxy.oauth2-proxy.svc.cluster.local:80/oauth2/auth
   ```

<h3>Hotfixes</h3>

- **2.29.1** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.29.1) – May 25, 2026

</details>

<details className="release" id="v2-28-0">
<summary><span className="release__version">CodeMie 2.28.0</span><span className="release__date">May 21, 2026</span><span className="badge badge--warning">Config changes</span><span className="badge badge--secondary">1 hotfix</span></summary>

**Release Date:** May 21, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.28.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

1. **`viteEnableAnalytics` removed from AI/Run CodeMie UI Helm chart** — this value and the corresponding `VITE_ENABLE_ANALYTICS` environment variable were deprecated and are no longer supported.

   :::tip Configuration housekeeping
   If the `AI/Run CodeMie UI` Helm chart values still contain `viteEnableAnalytics`, it can be safely removed.
   :::

2. **Infrastructure logs index renamed** — the default value of `ELASTIC_LOGS_INDEX` changed from `codemie_infra_logs*` to `logs-codemie-infra*`. If this value is set explicitly in the deployment, update it accordingly. See [Logs Retention](../../configuration/observability/logs-retention.md) for cleanup and retention configuration.

3. **Upcoming change: ingress annotations** — the following oauth2-proxy ingress annotations will be removed from the **AI/Run CodeMie Backend** and **AI/Run CodeMie UI** Helm charts in a future release:

   :::warning Removed from default Helm chart values in 2.29.0
   These annotations are no longer shipped as defaults in the Helm charts but are still required for oauth2-proxy authentication to work. Add them to the custom Helm values before upgrading to preserve this behavior.

   ```yaml
   nginx.ingress.kubernetes.io/auth-response-headers: X-Auth-Request-Access-Token,Authorization
   nginx.ingress.kubernetes.io/auth-signin: https://$host/oauth2/start?rd=$escaped_request_uri
   nginx.ingress.kubernetes.io/auth-url: http://oauth2-proxy.oauth2-proxy.svc.cluster.local:80/oauth2/auth
   ```

   :::

<h3>Hotfixes</h3>

- **2.28.1** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.28.1) – May 21, 2026

</details>

<details className="release" id="v2-27-0">
<summary><span className="release__version">CodeMie 2.27.0</span><span className="release__date">May 18, 2026</span><span className="badge badge--warning">Config changes</span></summary>

**Release Date:** May 18, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.27.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

1. **`USE_POSTGRES` removed from AI/Run CodeMie Backend Helm Chart** — this variable was deprecated and is no longer supported.

   :::tip Configuration housekeeping
   If the `AI/Run CodeMie Backend` Helm Chart values still contain `USE_POSTGRES`, it can be safely removed.
   :::

2. **Post-migration cleanup** — if the Platform-Managed Mode migration has been completed but the one-time migration variables have not yet been removed, this is a good time to clean them up.

   :::tip Post-migration housekeeping
   After a successful migration, the following variables are no longer needed and should be removed from `extraEnv`:
   - `KEYCLOAK_MIGRATION_ENABLED`
   - `KEYCLOAK_ADMIN_URL`
   - `KEYCLOAK_ADMIN_REALM`
   - `KEYCLOAK_ADMIN_CLIENT_ID`
   - `KEYCLOAK_ADMIN_CLIENT_SECRET`

   See [Disable migration after the first run](../../configuration/access-control/platform-managed-mode-configuration.md#22-disable-migration-after-the-first-run) for the full cleanup steps.
   :::

3. **`LITELLM_PREMIUM_MODELS_ALIASES` format changed to JSON array** — if this variable is in use, update its value from a comma-separated string to a JSON array.

   :::warning Format change required
   The previous comma-separated format is no longer supported. Update `extraEnv` before upgrading:

   ```yaml
   # Before
   - name: LITELLM_PREMIUM_MODELS_ALIASES
     value: "opus,o1"

   # After
   - name: LITELLM_PREMIUM_MODELS_ALIASES
     value: '["opus", "o1"]'
   ```

   :::

4. **`LITELLM_PREMIUM_MODELS_BUDGET_NAME` removed** — this variable was deprecated and is no longer supported. Remove it from `extraEnv` if still present.

   :::tip Configuration housekeeping
   The budget name is now derived automatically from the `budget_category: premium_models` entry in `budgets-config.yaml`. No replacement variable is needed.
   :::

</details>

<details className="release" id="v2-26-0">
<summary><span className="release__version">CodeMie 2.26.0</span><span className="release__date">May 12, 2026</span><span className="badge badge--warning">Config changes</span><span className="badge badge--secondary">1 hotfix</span></summary>

**Release Date:** May 12, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.26.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

1. **Update LiteLLM budget env vars** — remove `LITELLM_SPEND_COLLECTOR_SCHEDULE` and set `LLM_PROXY_BUDGET_BACKFILL_ENABLED: "true"`. See [Budget Configuration](../../configuration/extensions/litellm-proxy/budget-configuration.md).

2. **One-time reconciliation via `LLM_PROXY_BUDGET_RECONCILIATION_ENABLED`**

   :::warning One-time operation
   Enable only on a **single API replica**, wait for reconciliation to complete (check pod logs), then disable and scale replicas back.
   :::

   Steps:
   1. Scale API to 1 replica.
   2. Set `LLM_PROXY_BUDGET_RECONCILIATION_ENABLED: "true"`.
   3. Wait for reconciliation log confirmation.
   4. Remove or set the variable to `"false"`.
   5. Scale API replicas back to the desired count.

<h3>Hotfixes</h3>

- **2.26.1** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.26.1) – May 13, 2026

</details>

<details className="release" id="v2-25-0">
<summary><span className="release__version">CodeMie 2.25.0</span><span className="release__date">May 8, 2026</span><span className="release__no-action">No admin action required</span></summary>

**Release Date:** May 8, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.25.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

<h3>Known Issues</h3>

:::warning Skip to 2.26.0 if using LiteLLM integration
If the deployment has the **LiteLLM proxy integration enabled**, it is strongly recommended to **skip this version and upgrade directly to CodeMie 2.26.0**.

Version 2.25.0 contains a known issue that causes instability in environments with LiteLLM configured. Upgrading to 2.26.0 resolves this issue.
:::

</details>

</details>

<details className="release-archive" id="2026-04">
<summary><span className="release-archive__month">April</span><span className="release-archive__count">5 releases</span><span className="release-archive__range">2.20.0 – 2.24.0</span></summary>

<details className="release" id="v2-24-0">
<summary><span className="release__version">CodeMie 2.24.0</span><span className="release__date">Apr 23, 2026</span><span className="badge badge--danger">Breaking</span><span className="badge badge--warning">Config changes</span><span className="badge badge--info">Component updates</span><span className="badge badge--secondary">1 hotfix</span></summary>

**Release Date:** April 23, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.24.0)

<h3>Third-Party Component Updates</h3>

<h4>LiteLLM 1.83.7 (CodeMie 2.24.1)</h4>

Updated from 1.81.0. For details, see the [LiteLLM 1.83.7 Release Notes ↗](https://github.com/BerriAI/litellm/releases/tag/v1.83.7-stable).

<h3>Configuration Changes</h3>

1. **[BREAKING]** Fluent Bit: Remove `span_id` and `trace_id` from Metrics Logs

   :::danger Breaking Change
   Without this configuration update, **no metrics will be written** to the `codemie_metrics_logs` Elasticsearch index. Apply this change before or during the upgrade to CodeMie 2.24.0.
   :::

   A new `[FILTER]` block must be added to `fluent-bit/values.yaml` to strip `span_id` and `trace_id` fields from CodeMie metrics logs before they are forwarded to Elasticsearch.

   **Why:** Starting with CodeMie 2.24.0, the backend includes `span_id` and `trace_id` fields in its log output. These fields are not accepted by the `codemie_metrics_logs` Elasticsearch index, causing all metrics ingestion to fail.

   **Required change in `fluent-bit/values.yaml`:**

   ```ini
   [FILTER]
       Name         record_modifier
       Match        kube.codemie-metrics.*
       Remove_key   span_id
       Remove_key   trace_id
   ```

   This filter is included in the updated `codemie-helm-charts`. No manual action is required when upgrading with the provided Helm charts.

2. **Keycloak Login Theme**

   The CodeMie login theme (`codemie`) is now automatically applied to the `codemie-prod` realm via the `oauth2-proxy` Helm chart.

   **Upgrade instructions:** [Keycloak Theme Setup](../3rd-party-components/keycloak/keycloak-theme-setup.md)

3. **New Environment Variable:** `INTERNAL_BIND_KEY`

   A new `INTERNAL_BIND_KEY` environment variable has been introduced.
   It is a shared secret for inter-process communication.
   Without it, webhook trigger may fail when running multiple workers (`WORKERS > 1`) or multiple pod replicas.

   **If upgrading using Helm charts:**

   The updated Helm chart automatically creates a Kubernetes Secret with a random value for `INTERNAL_BIND_KEY`.
   No manual action is required for standard deployments.

   :::warning ArgoRollout deployments
   Automatic secret generation is skipped when `argoRollout` is enabled.
   Create the Kubernetes Secret manually and reference it via `security.processAuthSecret.name` and `security.processAuthSecret.field`.
   :::

   **If deploying without Helm charts:**

   Set `INTERNAL_BIND_KEY` to the same strong random value across all workers and pods.
   Generate with: `openssl rand -hex 32`. Store in a secrets manager or Kubernetes Secret.

   See [API Configuration](../../configuration/codemie/api-configuration.md) for full details.

<h3>Hotfixes</h3>

- **2.24.1** – April 29, 2026

  Updated LiteLLM to 1.83.7. For details, see the [LiteLLM 1.83.7 Release Notes ↗](https://github.com/BerriAI/litellm/releases/tag/v1.83.7-stable).

</details>

<details className="release" id="v2-23-0">
<summary><span className="release__version">CodeMie 2.23.0</span><span className="release__date">Apr 15, 2026</span><span className="badge badge--warning">Config changes</span><span className="badge badge--secondary">4 hotfixes</span></summary>

**Release Date:** April 15, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.23.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

#### Budget Enforcement Environment Variables

Three new environment variables have been introduced to control LLM budget enforcement. All default to `false` (disabled):

| Variable                            | Default | Description                                                                      |
| ----------------------------------- | ------- | -------------------------------------------------------------------------------- |
| `LLM_PROXY_BUDGET_CHECK_ENABLED`    | `false` | Enables budget limit checking for LLM proxy requests                             |
| `LLM_PROXY_BUDGET_SYNC_ENABLED`     | `false` | Syncs predefined budgets from `budgets-config.yaml` into the database on startup |
| `LLM_PROXY_BUDGET_BACKFILL_ENABLED` | `false` | Backfills user budget assignments from LiteLLM on startup for existing users     |

See [Budget Configuration](../../configuration/extensions/litellm-proxy/budget-configuration.md) and [API Configuration](../../configuration/codemie/api-configuration.md) for details.

#### Deprecated Budget Environment Variables

The following environment variables are deprecated and will be removed in a future release. Replace them with the corresponding `budgets-config.yaml` fields:

| Deprecated Variable                  | Type   | Default     | Replacement in `budgets-config.yaml` |
| ------------------------------------ | ------ | ----------- | ------------------------------------ |
| `DEFAULT_SOFT_BUDGET_LIMIT`          | float  | `200`       | `soft_budget`                        |
| `DEFAULT_HARD_BUDGET_LIMIT`          | float  | `500`       | `max_budget`                         |
| `DEFAULT_BUDGET_DURATION`            | string | `"30d"`     | `budget_duration`                    |
| `DEFAULT_BUDGET_ID`                  | string | `"default"` | `budget_id`                          |
| `LITELLM_PREMIUM_MODELS_BUDGET_NAME` | string | `""`        | `premium_models` category entry      |
| `LITELLM_CLI_BUDGET_NAME`            | string | `""`        | `cli` category entry                 |

See [Budget Configuration](../../configuration/extensions/litellm-proxy/budget-configuration.md) for migration details.

<h3>Hotfixes</h3>

- **2.23.1** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.23.1) – April 15, 2026
- **2.23.2** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.23.2) – April 16, 2026
- **2.23.3** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.23.3) – April 21, 2026
- **2.23.4** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.23.4) – April 20, 2026

</details>

<details className="release" id="v2-22-0">
<summary><span className="release__version">CodeMie 2.22.0</span><span className="release__date">Apr 9, 2026</span><span className="badge badge--secondary">1 hotfix</span></summary>

**Release Date:** April 9, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.22.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

<h3>Hotfixes</h3>

- **2.22.1** · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.22.1) – April 9, 2026

</details>

<details className="release" id="v2-21-0">
<summary><span className="release__version">CodeMie 2.21.0</span><span className="release__date">Apr 8, 2026</span><span className="badge badge--info">Component updates</span></summary>

**Release Date:** April 8, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.21.0)

<h3>Third-Party Component Updates</h3>

---

<h4>oauth2-proxy 7.15.1 (Chart 10.4.2)</h4>

Updated oauth2-proxy from 7.14.2 to 7.15.1 (Helm chart 10.1.0 to 10.4.2). For details, see the [oauth2-proxy 7.15.1 Release Notes ↗](https://github.com/oauth2-proxy/oauth2-proxy/releases/tag/v7.15.1).

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

<details className="release" id="v2-20-0">
<summary><span className="release__version">CodeMie 2.20.0</span><span className="release__date">Apr 2, 2026</span><span className="badge badge--info">Component updates</span></summary>

**Release Date:** April 2, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.20.0)

<h3>Third-Party Component Updates</h3>

---

<h4>ElasticSearch / Kibana 8.19.12</h4>

Updated from 8.18.4. For details, see the [Elastic 8.19.12 Release Notes ↗](https://www.elastic.co/guide/en/security/8.19/release-notes-header-8.19.0.html#release-notes-8.19.12).

**Upgrade instructions:** [ElasticSearch and Kibana Upgrade Guide](../3rd-party-components/elasticsearch/elasticsearch-kibana-upgrade.md)

---

<h4>NATS Chart 1.3.0 (NATS 2.11.0, Reloader 0.22.3)</h4>

Updated NATS Helm chart from 1.2.6 to 1.3.0, which includes NATS server 2.11.0 (up from 2.10.22) and NATS Reloader 0.22.3 (up from 0.16.0).

**Upgrade instructions:** [NATS Upgrade Guide](../3rd-party-components/nats/nats-upgrade.md)

---

<h4>Keycloak 26.5.6 (keycloakx 7.1.9)</h4>

Updated Keycloak to 26.5.6 (up from 26.4.5) and keycloakx chart to 7.1.9 (up from 7.1.5). For details, see the [Keycloak 26.5 Release Notes ↗](https://www.keycloak.org/docs/latest/release_notes/).

**Upgrade instructions:** [Keycloak Upgrade Guide](../3rd-party-components/keycloak/keycloak-upgrade/index.md)

---

<h4>Nginx 1.15.1</h4>

Updated nginx ingress controller to version 1.15.1 (up from 1.14.3).

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

</details>

<details className="release-archive" id="2026-03">
<summary><span className="release-archive__month">March</span><span className="release-archive__count">5 releases</span><span className="release-archive__range">2.15.0 – 2.19.0</span></summary>

<details className="release" id="v2-19-0">
<summary><span className="release__version">CodeMie 2.19.0</span><span className="release__date">Mar 27, 2026</span><span className="badge badge--info">Component updates</span></summary>

**Release Date:** March 27, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.19.0)

<h3>Third-Party Component Updates</h3>

<h4>Postgres Operator Removed</h4>

CodeMie 2.19.0 removes the `postgres-operator` Helm chart (PGO 5.4.3) used for Keycloak's in-cluster PostgreSQL. It is replaced by two new database options:

- **Dedicated database instance** — a separate, Terraform-provisioned database instance for Keycloak (default for Terraform deployments)
- **Shared CodeMie database** — Keycloak reuses the existing CodeMie database instance; a Helm hook Job automatically creates the required database and user on first install

See the [Keycloak Database Migration Guide](../3rd-party-components/keycloak/database-migration.md) for upgrade instructions.

:::note
Migration to an external database is optional. To continue using the in-cluster PostgreSQL, no migration is required when upgrading to 2.19.0.
:::

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

<details className="release" id="v2-18-0">
<summary><span className="release__version">CodeMie 2.18.0</span><span className="release__date">Mar 24, 2026</span><span className="release__no-action">No admin action required</span></summary>

**Release Date:** March 24, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.18.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

<details className="release" id="v2-17-0">
<summary><span className="release__version">CodeMie 2.17.0</span><span className="release__date">Mar 20, 2026</span><span className="release__no-action">No admin action required</span></summary>

**Release Date:** March 20, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.17.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

<details className="release" id="v2-16-0">
<summary><span className="release__version">CodeMie 2.16.0</span><span className="release__date">Mar 18, 2026</span><span className="release__no-action">No admin action required</span></summary>

**Release Date:** March 18, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.16.0)

<h3>Third-Party Component Updates</h3>

No third-party component updates in this release.

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release.

</details>

<details className="release" id="v2-15-0">
<summary><span className="release__version">CodeMie 2.15.0</span><span className="release__date">Mar 16, 2026</span><span className="badge badge--info">Component updates</span></summary>

**Release Date:** March 16, 2026 · [GitHub Tag ↗](https://github.com/codemie-ai/codemie/releases/tag/2.15.0)

<h3>Third-Party Component Updates</h3>

<h4>Fluent Bit 4.2.3.1</h4>

CodeMie 2.15.0 includes Fluent Bit version 4.2.3.1, providing improved log collection and processing capabilities.

**What's new:**

For detailed information about changes, improvements, and bug fixes, see the [Fluent Bit 4.2.3.1 Release Notes](https://github.com/fluent/fluent-bit/releases/tag/v4.2.3.1).

**Upgrade instructions:**

To upgrade Fluent Bit to version 4.2.3.1, follow the [Fluent Bit Upgrade Guide](../3rd-party-components/fluent-bit/fluent-bit-upgrade.md).

<h3>Configuration Changes</h3>

No breaking configuration changes were introduced in this release. All existing Fluent Bit configurations remain compatible.

</details>

</details>
