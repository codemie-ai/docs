---
id: ingress-nginx-to-envoy-gateway-migration
sidebar_position: 1
title: Migrate from ingress-nginx
sidebar_label: Migrate from ingress-nginx
description: Migration guide from ingress-nginx to Envoy Gateway
pagination_next: null
pagination_prev: admin/update/3rd-party-components/envoy-gateway/envoy-gateway
---

# Migrate from ingress-nginx

This guide describes how to migrate an AI/Run CodeMie deployment from `ingress-nginx` to Envoy Gateway as the ingress layer.

## Introduction

Envoy Gateway is an optional component that implements the Kubernetes Gateway API. Gateway API support is not enabled globally: it must be enabled individually for each platform component.

In AWS deployments, `ingress-nginx` and Envoy Gateway can be deployed together in the same cluster. This allows Envoy Gateway to be installed and prepared while `ingress-nginx` continues to serve traffic.

:::warning Only one controller can be active

Although both controllers can be deployed together, only one of them can be active at a time. The active controller handles the platform traffic, and the other one stays idle until the traffic is switched over.

:::

## Migration Process

The migration from `ingress-nginx` to Envoy Gateway consists of the following steps:

1. [Enable Gateway API support for platform components](#step-1-enable-gateway-api-support-for-platform-components)
2. [Switch traffic from ingress-nginx to Envoy Gateway](#step-2-switch-traffic-from-ingress-nginx-to-envoy-gateway)
3. [Uninstall unused components](#step-3-uninstall-unused-components)

## Prerequisites

- [Envoy Gateway](../../../../deployment/platform-deployment/manual/kubernetes/k8s-components#envoy-gateway-installation-optional) is deployed and a `Gateway` is available. Each chart attaches routes to the `Gateway` named `codemie` in the `envoy-gateway-system` namespace, listener `https`, by default.
- [envoy-config](../../../../deployment/platform-deployment/manual/kubernetes/platform-config/#envoy-config) sub-component of `codemie-platform-config` is enabled with at least one SecurityPolicy defined. Required for resource protection.

## Step 1: Enable Gateway API Support for Platform Components

Gateway API support is enabled per component in the Helm values of each component.
Each chart manages Gateway API resources independently of `Ingress` resources. Enabling Gateway API creates the `HTTPRoute` resources and keeps the existing `Ingress` resources, so `ingress-nginx` continues to serve the traffic until it is switched over in [Step 2](#step-2-switch-traffic-from-ingress-nginx-to-envoy-gateway).

The values of each component are updated in its own section below. The updated releases can be applied either one by one, with the `Apply the Configuration` command of each section, or all at once with `helm-charts.sh`, as described in [Apply All Changes with helm-charts.sh](#apply-all-changes-with-helm-chartssh).

### codemie-api

Gateway API is disabled by default (`gatewayAPI.enabled: false`). To enable it, add the following to `codemie-api/values-<CLOUD_NAME>.yaml`:

```yaml
gatewayAPI:
  enabled: true
  hostnames:
    - codemie.<DOMAIN>
```

:::note All routes are enabled by default
Once `gatewayAPI.enabled` is `true`, the chart creates every route listed in [Routes](#routes). No per-route configuration is required. An individual route can be disabled with `gatewayAPI.routes.<ROUTE_NAME>.enabled: false`.
:::

| Parameter                        | Description                                                                                  | Default                |
| -------------------------------- | -------------------------------------------------------------------------------------------- | ---------------------- |
| `gatewayAPI.enabled`             | Enables the Gateway API resources of the chart                                               | `false`                |
| `gatewayAPI.hostnames`           | Hostnames served by the `HTTPRoute` resources. Must contain the AI/Run CodeMie API hostname. | `[]`                   |
| `gatewayAPI.gateway.name`        | Name of the `Gateway` that routes are attached to                                            | `codemie`              |
| `gatewayAPI.gateway.namespace`   | Namespace of the `Gateway`                                                                   | `envoy-gateway-system` |
| `gatewayAPI.gateway.sectionName` | Listener of the `Gateway` that routes are attached to                                        | `https`                |

The `Gateway` reference and the hostnames can be overridden for an individual route with `gatewayAPI.routes.<ROUTE_NAME>.gateway` and `gatewayAPI.routes.<ROUTE_NAME>.hostnames`.

#### Routes

The following routes of the AI/Run CodeMie API are defined under `gatewayAPI.routes` and are enabled by default:

| Route             | Path                                             |
| ----------------- | ------------------------------------------------ |
| `main`            | `/code-assistant-api/`                           |
| `swagger`         | `/code-assistant-api/openapi.json`               |
| `webhooks`        | `/code-assistant-api/v1/webhooks/`               |
| `callbacks-index` | `/code-assistant-api/v1/callbacks/index/`        |
| `oauth-metadata`  | `/code-assistant-api/oauth/client-metadata.json` |

Each route replaces the `Ingress` resource of the same purpose (`ingress`, `ingressSwagger`, `ingressWebHooks`, `ingressCallbacksIndex`, `ingressOauthClientMetadata`).

#### Created Resources

For every enabled route, the chart creates the following resources in the release namespace:

| Resource               | Purpose                                                                                                        |
| ---------------------- | -------------------------------------------------------------------------------------------------------------- |
| `HTTPRoute`            | Path matching, prefix rewrite, timeouts and the backend reference to the service                               |
| `BackendTrafficPolicy` | Request size limit (`trafficPolicy.requestSize`, 900 Mi by default), which replaces `proxy-body-size` of NGINX |
| `HTTPRouteFilter`      | Regular expression rewrite, created only for routes with `rewriteRules`                                        |
| `ReferenceGrant`       | Allows the `SecurityPolicy` and the `EnvoyExtensionPolicy` from another namespace to target the route          |

Route timeouts are configured per rule in `rules[].timeouts` (`request: 605s`, `backendRequest: 600s` by default), which replaces `proxy-read-timeout` of NGINX. NGINX annotations in `ingress.annotations` have no effect on Gateway API routes. Custom rewrites, timeouts and size limits must be configured in `gatewayAPI.routes`.

#### Apply the Configuration

Upgrade the `codemie-api` release. Replace `x.y.z` with the installed chart version:

```bash
helm upgrade --install codemie-api \
  oci://europe-west3-docker.pkg.dev/or2-msq-epmd-edp-anthos-t1iylu/helm-charts/codemie \
  --version x.y.z \
  --namespace "codemie" \
  -f "./codemie-api/values-<CLOUD_NAME>.yaml" \
  --wait --timeout 600s
```

#### Verify

Check that the routes are created and accepted by the `Gateway`:

```bash
kubectl get httproute -n codemie
kubectl describe httproute -n codemie | grep -A2 -E "Type:\s+(Accepted|ResolvedRefs)"
```

Every route must report `Accepted` and `ResolvedRefs` with status `True`. At this point `ingress-nginx` still handles the platform traffic, because DNS and the load balancer continue to point to it.

:::note Hosted applications
If [hosted applications](../../../configuration/codemie/hosted-applications.md) are enabled, their content hosts (`*.<content domain>`) are served by a separate `HTTPRoute` that is not created by `gatewayAPI.enabled`. Enable it with `features.tools.hosted-apps.httpRoute`, as described in [Gateway API](../../../configuration/codemie/hosted-applications.md#gateway-api), and disable `features.tools.hosted-apps.ingress` in [Step 3](#step-3-uninstall-unused-components).
:::

### codemie-ui

Gateway API is disabled by default (`gatewayAPI.enabled: false`). To enable it, add the following to `codemie-ui/values-<CLOUD_NAME>.yaml`:

```yaml
gatewayAPI:
  enabled: true
  hostnames:
    - codemie.<DOMAIN>
```

The `gatewayAPI.hostnames`, `gatewayAPI.gateway.*` and per-route override parameters are the same as for `codemie-api`.

The chart defines a single `main` route, which is enabled by default and serves all paths (`/`) of the AI/Run CodeMie UI. The route replaces the `ingress` resource of the chart. The `/code-assistant-api/` paths are served by the more specific routes of `codemie-api`.

For the route, the chart creates an `HTTPRoute` and, when the `SecurityPolicy` and the `EnvoyExtensionPolicy` are located in another namespace, a `ReferenceGrant`. A `BackendTrafficPolicy` and a request size limit are not configured by default (`trafficPolicy` is empty). NGINX annotations in `ingress.annotations`, including the `oauth2-proxy` authentication annotations, have no effect on the route. Authentication is performed by the `SecurityPolicy` referenced in `gatewayAPI.routes.main.securityPolicy` (`codemie-oidc` in the `security` namespace by default).

#### Apply the Configuration

Upgrade the `codemie-ui` release. Replace `x.y.z` with the installed chart version:

```bash
helm upgrade --install codemie-ui \
  oci://europe-west3-docker.pkg.dev/or2-msq-epmd-edp-anthos-t1iylu/helm-charts/codemie-ui \
  --version x.y.z \
  --namespace "codemie" \
  -f "./codemie-ui/values-<CLOUD_NAME>.yaml" \
  --wait --timeout 180s
```

#### Verify

Check that the route is created and accepted by the `Gateway`:

```bash
kubectl get httproute -n codemie -l app.kubernetes.io/name=codemie-ui
kubectl describe httproute -n codemie -l app.kubernetes.io/name=codemie-ui | grep -A2 -E "Type:\s+(Accepted|ResolvedRefs)"
```

The route must report `Accepted` and `ResolvedRefs` with status `True`, as described for `codemie-api`.

### codemie-nats

NATS uses a TCP protocol, so the `codemie-nats` chart exposes it through a `TCPRoute` instead of an `HTTPRoute`. The route is configured with the `route` parameter group, not `gatewayAPI`, and is disabled by default (`route.enabled: false`). To enable it, add the following to `codemie-nats/values-<CLOUD_NAME>.yaml`:

```yaml
route:
  enabled: true
```

| Parameter           | Description                                              | Default                                                                              |
| ------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `route.enabled`     | Creates the `TCPRoute` for the NATS service              | `false`                                                                              |
| `route.parentRefs`  | Listeners of the `Gateway` that the route is attached to | `Gateway` `codemie` in `envoy-gateway-system`, listener `nats-tcp` (TCP port `4222`) |
| `route.labels`      | Additional labels of the `TCPRoute`                      | `{}`                                                                                 |
| `route.annotations` | Annotations of the `TCPRoute`                            | `{}`                                                                                 |

The chart creates a single `TCPRoute` named `codemie-nats` in the release namespace. The route forwards the traffic of the `nats-tcp` listener to the NATS service (port `4222`). The `Gateway` accepts the route only from the namespaces listed in `envoyGateway.allowTCPRoutesFrom`, which includes `codemie` by default.

The NATS service keeps the node port `30422`, so the existing clients and the NATS URL of `codemie-api` (`tls://codemie-nats.<DOMAIN>:30422`) are not affected until the traffic is switched in [Step 2](#step-2-switch-traffic-from-ingress-nginx-to-envoy-gateway). Envoy Gateway exposes the `nats-tcp` listener on the node port `31422` (`envoyProxy.nodePort.nats.tcp`).

:::note No SecurityPolicy for NATS
The `TCPRoute` is not protected by a `SecurityPolicy`. Client authentication is performed by NATS (`auth_callout`), as before the migration.
:::

#### Apply the Configuration

Upgrade the `codemie-nats` release in the namespace where AI/Run CodeMie is deployed:

```bash
helm upgrade --install codemie-nats codemie-nats/. \
  --namespace codemie \
  --values "./codemie-nats/values-<CLOUD_NAME>.yaml" \
  --dependency-update \
  --wait --timeout 900s
```

#### Verify

Check that the route is created and accepted by the `Gateway`:

```bash
kubectl get tcproute -n codemie
kubectl describe tcproute codemie-nats -n codemie | grep -A2 -E "Type:\s+(Accepted|ResolvedRefs)"
```

The route must report `Accepted` and `ResolvedRefs` with status `True`.

### keycloak-helm

The `keycloak-helm` chart wraps the `keycloakx` chart, so all Gateway API parameters are located under the `keycloakx.httpRoute` key. Gateway API is disabled by default (`keycloakx.httpRoute.enabled: false`). To enable it, update `keycloak-helm/values-<CLOUD_NAME>.yaml`, leaving other properties as-is:

```yaml
keycloakx:
  httpRoute:
    enabled: true
    hostnames:
      - keycloak.%%DOMAIN%%
    console:
      enabled: true
      hostnames:
        - keycloak.%%DOMAIN%%
```

| Parameter                                | Description                                                   | Default                                                         |
| ---------------------------------------- | ------------------------------------------------------------- | --------------------------------------------------------------- |
| `keycloakx.httpRoute.enabled`            | Creates the `HTTPRoute` for the Keycloak endpoints            | `false`                                                         |
| `keycloakx.httpRoute.parentRefs`         | `Gateway` listeners that the route is attached to             | `Gateway` `codemie` in `envoy-gateway-system`, listener `https` |
| `keycloakx.httpRoute.hostnames`          | Hostnames served by the route                                 | Keycloak hostname of the deployment                             |
| `keycloakx.httpRoute.rules`              | Path matches of the route                                     | `PathPrefix` `/auth/` (default of the `keycloakx` chart)        |
| `keycloakx.httpRoute.console.enabled`    | Creates a separate `HTTPRoute` for the Keycloak Admin Console | `false`                                                         |
| `keycloakx.httpRoute.console.parentRefs` | `Gateway` listeners that the console route is attached to     | Same as `keycloakx.httpRoute.parentRefs`                        |
| `keycloakx.httpRoute.console.hostnames`  | Hostnames served by the console route                         | Same as `keycloakx.httpRoute.hostnames`                         |
| `keycloakx.httpRoute.console.rules`      | Path matches of the console route                             | `PathPrefix` `/auth/admin` (default of the `keycloakx` chart)   |

The routes replace the `Ingress` resources of the chart: `keycloakx.httpRoute` replaces `keycloakx.ingress` and `keycloakx.httpRoute.console` replaces `keycloakx.ingress.console`. Both routes forward the traffic to the `keycloakx-http` service (port `80`) and are created in the release namespace (`security`), which is allowed to attach routes to the `Gateway` by default (`envoyGateway.allowRoutesFrom`). NGINX annotations in `keycloakx.ingress.annotations` have no effect on the routes.

:::warning Restrict the paths of the main route
The default rule of the `keycloakx` chart matches every path under `/auth/`, including the Admin Console (`/auth/admin`). The `rules` override in the snippet above limits the main route to the paths that Keycloak [recommends to expose](https://www.keycloak.org/server/reverseproxy#_exposed_path_recommendations) and matches the paths of `keycloakx.ingress.rules`. The Admin Console is exposed only through the separate console route, which can be attached to a different `Gateway` or listener with `keycloakx.httpRoute.console.parentRefs`.
:::

#### Apply the Configuration

Upgrade the `keycloak` release in the `security` namespace:

:::note Database settings
`helm-charts.sh` passes `keycloakx.database.hostname` and `sharedDatabaseInstance.enabled` with `--set`. If the release was installed this way, the same `--set` flags must be added to the command above. Otherwise, the placeholder database hostname from the values file is applied.
:::

```bash
helm upgrade --install keycloak keycloak-helm/. \
  --namespace security \
  --values "./keycloak-helm/values-<CLOUD_NAME>.yaml" \
  --dependency-update \
  --wait --timeout 900s
```

#### Verify

Check that the routes are created and accepted by the `Gateway`:

```bash
kubectl get httproute -n security -l app.kubernetes.io/name=keycloakx
kubectl describe httproute -n security -l app.kubernetes.io/name=keycloakx | grep -A2 -E "Type:\s+(Accepted|ResolvedRefs)"
```

The `keycloakx` route and, when enabled, the `keycloakx-console` route must report `Accepted` and `ResolvedRefs` with status `True`. Keycloak is still served by `ingress-nginx` until the traffic is switched in [Step 2](#step-2-switch-traffic-from-ingress-nginx-to-envoy-gateway).

### kibana

Gateway API is disabled by default (`httpRoute.enabled: false`). To enable it, update `kibana/values-<CLOUD_NAME>.yaml`. The `httpRoute` block is already present in `values-aws.yaml`, with the `Gateway` reference and the path filled in:

```yaml
httpRoute:
  enabled: true
  hostnames:
    - kibana.<DOMAIN>
```

| Parameter                       | Description                                                                     | Default                                                         |
| ------------------------------- | ------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| `httpRoute.enabled`             | Creates the Gateway API resources of the chart                                  | `false`                                                         |
| `httpRoute.hostnames`           | Hostnames served by the `HTTPRoute`. Must contain the Kibana hostname.          | `kibana.<DOMAIN>`                                               |
| `httpRoute.parentRefs`          | `Gateway` listeners that the route is attached to                               | `Gateway` `codemie` in `envoy-gateway-system`, listener `https` |
| `httpRoute.rules`               | Path matches of the route                                                       | `PathPrefix` `/`                                                |
| `httpRoute.securityPolicy.name` | Name of the `SecurityPolicy` applied to the route. Empty value attaches nothing | `""`                                                            |
| `httpRoute.trafficPolicy`       | `BackendTrafficPolicy` settings, such as `requestSize` in Mi                    | `{}`                                                            |
| `httpRoute.rewriteRules`        | Regular expression path rewrites, applied through an `HTTPRouteFilter`          | `{}`                                                            |

The route replaces the `Ingress` resource of the chart (`kibana.ingress`). It forwards the traffic to the `kibana-kibana` service (port `5601`) and is created in the release namespace (`elastic`), which is allowed to attach routes to the `Gateway` by default (`envoyGateway.allowRoutesFrom`). NGINX annotations in `kibana.ingress.annotations` have no effect on the route.

:::note No SecurityPolicy by default
The route is not protected by a `SecurityPolicy`. Users authenticate in Kibana itself, as before the migration. A policy can be attached with `httpRoute.securityPolicy.name`. When the policy is located in another namespace, `httpRoute.securityPolicy.namespace` must be set as well, so that the chart creates a `ReferenceGrant`.
:::

#### Apply the Configuration

Upgrade the `kibana` release in the `elastic` namespace:

```bash
helm upgrade --install kibana kibana/. \
  --namespace elastic \
  --values "./kibana/values-<CLOUD_NAME>.yaml" \
  --dependency-update \
  --wait --timeout 900s
```

The `kibana-encryption-keys` secret created during the installation must exist in the `elastic` namespace.

#### Verify

Check that the route is created and accepted by the `Gateway`:

```bash
kubectl get httproute -n elastic
kubectl describe httproute kibana-kibana -n elastic | grep -A2 -E "Type:\s+(Accepted|ResolvedRefs)"
```

The route must report `Accepted` and `ResolvedRefs` with status `True`. Kibana is still served by `ingress-nginx` until the traffic is switched in [Step 2](#step-2-switch-traffic-from-ingress-nginx-to-envoy-gateway).

### litellm

LiteLLM Proxy is an optional component. This section applies only to deployments where it is installed with `--optional litellm` (see [LiteLLM Proxy Installation and Configuration Guide](../../../deployment/extensions/litellm-proxy/index.md)).

The `litellm` chart wraps the upstream `litellm-helm` chart. The Gateway API parameters are located under the top-level `httpRoute` key, while the NGINX `Ingress` is configured under `litellm-helm.ingress`. Gateway API is disabled by default (`httpRoute.enabled: false`). To enable it, update `litellm/values-<CLOUD_NAME>.yaml`. The `httpRoute` block is already present in `values-aws.yaml`, with the `Gateway` reference and the path filled in:

```yaml
httpRoute:
  enabled: true
  hostnames:
    - litellm.<DOMAIN>
```

| Parameter                       | Description                                                                     | Default                                                         |
| ------------------------------- | ------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| `httpRoute.enabled`             | Creates the Gateway API resources of the chart                                  | `false`                                                         |
| `httpRoute.hostnames`           | Hostnames served by the `HTTPRoute`. Must contain the LiteLLM hostname.         | `litellm.<DOMAIN>`                                              |
| `httpRoute.parentRefs`          | `Gateway` listeners that the route is attached to                               | `Gateway` `codemie` in `envoy-gateway-system`, listener `https` |
| `httpRoute.rules`               | Path matches of the route                                                       | `PathPrefix` `/`                                                |
| `httpRoute.securityPolicy.name` | Name of the `SecurityPolicy` applied to the route. Empty value attaches nothing | `""`                                                            |
| `httpRoute.trafficPolicy`       | `BackendTrafficPolicy` settings, such as `requestSize` in Mi                    | `{}`                                                            |
| `httpRoute.rewriteRules`        | Regular expression path rewrites, applied through an `HTTPRouteFilter`          | `[]`                                                            |

The route replaces the `Ingress` resource of the chart (`litellm-helm.ingress`). It forwards the traffic to the `litellm` service (port `4000`) and is created in the release namespace (`litellm`), which is allowed to attach routes to the `Gateway` by default (`envoyGateway.allowRoutesFrom`). NGINX annotations in `litellm-helm.ingress.annotations` have no effect on the route. A request size limit is not configured by default (`trafficPolicy` is empty) and must be set in `httpRoute.trafficPolicy.requestSize` if it was previously set with NGINX annotations.

:::note No SecurityPolicy by default
The route is not protected by a `SecurityPolicy`. Access to the LiteLLM API is controlled by LiteLLM itself (master key and virtual keys), as before the migration. A policy can be attached with `httpRoute.securityPolicy.name`. When the policy is located in another namespace, `httpRoute.securityPolicy.namespace` must be set as well, so that the chart creates a `ReferenceGrant`.
:::

:::note Cloud-specific values
Only `values-aws.yaml` is relevant for Envoy Gateway, which is currently available for AWS deployments. The `httpRoute` block in `values-gcp.yaml` and `values-azure.yaml` is disabled and is not used in this migration.
:::

#### Apply the Configuration

Upgrade the `litellm` release in the `litellm` namespace:

```bash
helm upgrade --install litellm litellm/. \
  --namespace litellm \
  --values "./litellm/values-<CLOUD_NAME>.yaml" \
  --dependency-update \
  --wait --timeout 900s
```

The secrets created during the installation (`litellm-masterkey`, `litellm-drain-token`, `litellm-redis`, `litellm-postgresql`) must exist in the `litellm` namespace.

#### Verify

Check that the route is created and accepted by the `Gateway`:

```bash
kubectl get httproute -n litellm
kubectl describe httproute litellm -n litellm | grep -A2 -E "Type:\s+(Accepted|ResolvedRefs)"
```

The route must report `Accepted` and `ResolvedRefs` with status `True`. LiteLLM is still served by `ingress-nginx` until the traffic is switched in [Step 2](#step-2-switch-traffic-from-ingress-nginx-to-envoy-gateway).

### Apply All Changes with helm-charts.sh

After the values files of all components are updated, the `helm-charts.sh` script from the `codemie-helm-charts` repository can apply the changes in a single run instead of running the `helm upgrade` command of each component. The script upgrades the releases in the dependency order and creates the secrets that are missing. For the general usage of the script, see [Automated Kubernetes Platform Deployment](../../../deployment/platform-deployment/automated/kubernetes.mdx).

Run the script in the `recommended` mode. Replace `<VERSION>` with the installed AI/Run CodeMie version and `<CLOUD_NAME>` with `aws`:

```bash
bash helm-charts.sh --cloud <CLOUD_NAME> --version <VERSION> --mode recommended --optional envoy
```

When LiteLLM Proxy is installed, add `--optional litellm` so that the `litellm` release is upgraded as well:

```bash
bash helm-charts.sh --cloud <CLOUD_NAME> --version <VERSION> --mode recommended --optional envoy,litellm
```

| Mode          | Suitable for the migration | Reason                                                                                                                      |
| ------------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `recommended` | Yes                        | Upgrades `codemie-api`, `codemie-ui`, `codemie-nats`, `keycloak-helm` and `kibana`, and `litellm` with `--optional litellm` |
| `all`         | Not recommended            | Performs the same upgrades and also upgrades the `ingress-nginx` release, which continues to serve the traffic              |
| `update`      | No                         | Upgrades only the core components (`codemie-api`, `codemie-ui`, MCP Connect, Mermaid and NATS Auth Callout)                 |

:::warning All components are upgraded
The script does not select individual components. Every release deployed by the selected mode is upgraded with the current values files, including the components that are not related to Gateway API, such as Elasticsearch, Fluent Bit, OAuth2 Proxy and `codemie-platform-config`. Values changed in these files since the last deployment are applied as well, and may restart the pods. The files must be reviewed before the script is run, and the `%%DOMAIN%%` and other cloud-specific placeholders must already be replaced.
:::

:::note Envoy Gateway is not reinstalled
Do not pass `--optional envoy` when Envoy Gateway is already installed. Without the option, the script leaves the `envoy-gateway` release untouched.
:::

Advantages over the per-component commands:

- The `--set` flags of `keycloak-helm` (`keycloakx.database.hostname` and `sharedDatabaseInstance.enabled`) are passed by the script, so the database settings are not reset to the placeholders of the values file.
- The `--version` of `codemie-api` and `codemie-ui` is taken from the `--version` argument of the script. The value must match the installed version, otherwise the release is upgraded to another AI/Run CodeMie version.

After the script completes, run the `Verify` commands of each component section.

## Step 2: Switch Traffic from ingress-nginx to Envoy Gateway

In AWS deployments, the entry points of the platform are created by the `codemie-terraform-aws-platform` Terraform module, not by Kubernetes. The traffic is switched by changing the `ingress_gateway` variable of the module from `nginx` to `envoy` in `deployment.conf`. The variable changes the targets of the load balancer listeners only. No Kubernetes resource and no DNS record is modified, because the DNS records already point to the load balancers.

| Traffic                                              | Load balancer listener | `ingress_gateway = "nginx"` (default)                                             | `ingress_gateway = "envoy"`                                                                          |
| ---------------------------------------------------- | ---------------------- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Platform HTTPS (`*.<DOMAIN>`)                        | Public ALB, `443`      | Target group `<PLATFORM_NAME>-infra-alb-https`, node port `32443` (ingress-nginx) | Target group `<PLATFORM_NAME>-envoy-alb-http`, node port `31080` (Envoy Gateway)                     |
| Platform HTTPS, private connections                  | Internal ALB, `443`    | Target group `<PLATFORM_NAME>-internal-alb-https`, node port `32443`              | Target group `<PLATFORM_NAME>-envoy-internal-alb-http`, node port `31080`                            |
| NATS (`codemie-nats.<DOMAIN>`)                       | NLB, `30422`           | Target group `<PLATFORM_NAME>-nlb-codemie-nats`, node port `30422` (NATS service) | Unchanged                                                                                            |
| NATS through Envoy Gateway (`codemie-nats.<DOMAIN>`) | NLB, `443`             | Not created                                                                       | Target group `<PLATFORM_NAME>-nlb-envoy-nats`, node port `31422` (Envoy Gateway `nats-tcp` listener) |

`<PLATFORM_NAME>` is the value of `TF_VAR_platform_name`. The internal ALB exists only when `TF_VAR_enable_private_connections` is `true`.

:::info Node ports must match
The node ports `31080` and `31422` are fixed in the Terraform module. They are equal to the defaults of `envoyProxy.nodePort.http` and `envoyProxy.nodePort.nats.tcp` in `envoy-gateway/values-aws.yaml`. If these values were changed in the Envoy Gateway chart, the traffic does not reach Envoy Gateway after the switch.
:::

### Prerequisites

- [Step 1](#step-1-enable-gateway-api-support-for-platform-components) is completed, and every route of the updated components reports `Accepted` and `ResolvedRefs` with status `True`.
- The `Gateway` `codemie` is programmed, and the `codemie` service of Envoy Gateway exposes the node ports expected by Terraform:

  ```bash
  kubectl get gateway codemie -n envoy-gateway-system
  kubectl get service codemie -n envoy-gateway-system
  ```

  The `Gateway` must report `PROGRAMMED` as `True`, and the service must list the ports `443:31080/TCP` and `4222:31422/TCP`.

- A version of the `codemie-terraform-aws-platform` repository that supports the `ingress_gateway` variable is available.
- The `deployment.conf` file used for the infrastructure deployment is available. The file defines the Terraform state location and all other variables of the deployment. For the deployment procedure, see [Kubernetes Infrastructure Deployment](../../../deployment/infrastructure-deployment/kubernetes.mdx#scripted-deployment).

### Prepare the Load Balancers

Apply the new version of the Terraform module while `ingress_gateway` is still set to `nginx`. This creates the Envoy Gateway target groups and registers the worker nodes in them, without changing the listeners. The switch in the next section then changes the listeners only.

1. Update the `codemie-terraform-aws-platform` repository to the version that supports `ingress_gateway`.
2. Make sure that `deployment.conf` contains the following line. The value `nginx` is the default when the variable is not set:

   ```bash
   TF_VAR_ingress_gateway="nginx"
   ```

3. Run the deployment script. The script shows the Terraform plan and asks for approval before applying it:

   ```bash
   bash ./aws-terraform.sh
   ```

The plan creates the target groups `<PLATFORM_NAME>-envoy-alb-http` and, when private connections are enabled, `<PLATFORM_NAME>-envoy-internal-alb-http`. The plan also contains security group changes: the inline rules of the ALB, NLB and RDS security groups are replaced with standalone rule resources, and the NLB security groups get an inbound rule for port `443` from the same prefix lists and IP ranges as the NATS port `30422`.

:::note Target groups are not health-checked yet
Until a listener forwards to a target group, the targets of the group are reported as `unused`. The health of the Envoy Gateway targets can be checked only after the switch.
:::

Optionally, verify that Envoy Gateway routes the platform hostnames before the switch. Forward the HTTP listener of the proxy to the local machine, and send a request with the `Host` header of a platform component:

```bash
kubectl port-forward service/codemie -n envoy-gateway-system 8080:443
```

```bash
curl -s -o /dev/null -w "%{http_code}\n" -H "Host: codemie.<DOMAIN>" http://localhost:8080/
```

The response code other than `404` confirms that a route matches the hostname. The code `404` means that no route is attached for the hostname.

### Switch the Traffic

1. Set the value `envoy` in `deployment.conf`:

   ```bash
   TF_VAR_ingress_gateway="envoy"
   ```

2. Run the deployment script and review the plan:

   ```bash
   bash ./aws-terraform.sh
   ```

   The plan must contain only the following changes:
   - The default action of the `443` listener of the public ALB forwards to `<PLATFORM_NAME>-envoy-alb-http` instead of `<PLATFORM_NAME>-infra-alb-https`.
   - The same change for the `443` listener of the internal ALB, when private connections are enabled.
   - A new `443` TLS listener of the NLB, and the target group `<PLATFORM_NAME>-nlb-envoy-nats`.

3. Approve the plan. After the listeners are updated, the platform HTTPS traffic is served by Envoy Gateway. `ingress-nginx` stays deployed and idle.

:::info Manual Terraform run
The script can be replaced with `terraform plan` and `terraform apply` in the `platform` directory, as described in the [manual deployment](../../../deployment/infrastructure-deployment/kubernetes.mdx#manual-deployment) procedure. The variable is passed in the same way, as `TF_VAR_ingress_gateway`.
:::

### Switch the NATS Clients

The NATS listener `30422` of the NLB is not changed and continues to forward the traffic directly to the NATS service, bypassing Envoy Gateway. To send the NATS traffic through the `nats-tcp` listener of Envoy Gateway, the clients must connect to the new listener `443`.

Change the port of the NATS client URL of `codemie-api` in `codemie-api/values-<CLOUD_NAME>.yaml`. `<DOMAIN>` is the domain name of the deployment:

```yaml
extraEnv:
  - name: NATS_CLIENT_CONNECT_URI
    value: "tls://codemie-nats.<DOMAIN>:443"
```

Upgrade the `codemie-api` release. Replace `x.y.z` with the installed chart version:

```bash
helm upgrade --install codemie-api \
  oci://europe-west3-docker.pkg.dev/or2-msq-epmd-edp-anthos-t1iylu/helm-charts/codemie \
  --version x.y.z \
  --namespace "codemie" \
  -f "./codemie-api/values-<CLOUD_NAME>.yaml" \
  --wait --timeout 600s
```

Plugins configured manually with the port `30422` continue to work, because the listener is kept. For the plugin configuration, see [Plugins](../../../../user-guide/tools_integrations/tools/plugin.md).

### Verify

1. Check that the load balancer targets are healthy. Run the command for each of the target groups `<PLATFORM_NAME>-envoy-alb-http`, `<PLATFORM_NAME>-envoy-internal-alb-http` (when private connections are enabled) and `<PLATFORM_NAME>-nlb-envoy-nats`:

   ```bash
   TG_ARN=$(aws elbv2 describe-target-groups \
     --names "<TARGET_GROUP_NAME>" \
     --region <REGION> \
     --query "TargetGroups[0].TargetGroupArn" --output text)

   aws elbv2 describe-target-health \
     --target-group-arn "${TG_ARN}" \
     --region <REGION> \
     --query "TargetHealthDescriptions[].TargetHealth.State" --output text
   ```

   Every target must be `healthy`. The health check of the HTTP target groups accepts the response `404`, which Envoy Gateway returns for requests that match no route.

2. Check that the platform is available and that the sign-in through Keycloak works:

   ```bash
   curl -s -o /dev/null -w "%{http_code}\n" https://codemie.<DOMAIN>/
   ```

   Open the UI, Keycloak and, when installed, Kibana and LiteLLM in the browser.

3. Check that `ingress-nginx` no longer receives the platform requests:

   ```bash
   kubectl logs -n ingress-nginx deployment/ingress-nginx-controller --since=5m
   ```

   The log must not contain new requests for the platform hostnames.

4. Check the NATS connection. Connect a plugin with [codemie-plugins](https://pypi.org/project/codemie-plugins/), and review the NATS logs for errors:

   ```bash
   kubectl logs -n codemie statefulset/codemie-nats --tail=50
   ```

### Roll Back

`ingress-nginx` and its `Ingress` resources are not removed until [Step 3](#step-3-uninstall-unused-components), so the switch can be reverted at any time:

1. Set `TF_VAR_ingress_gateway="nginx"` in `deployment.conf`, and run `bash ./aws-terraform.sh`. The listeners forward to `ingress-nginx` again, and the NATS listener `443` is removed.
2. Set `NATS_CLIENT_CONNECT_URI` of `codemie-api` back to the port `30422`, and upgrade the `codemie-api` release.

:::warning Observe the platform before Step 3
Step 3 removes `ingress-nginx` and the rollback path described above. Proceed to Step 3 only after the platform has been operating on Envoy Gateway without issues for a period that is sufficient for the deployment.
:::

## Step 3: Uninstall Unused Components

After [Step 2](#step-2-switch-traffic-from-ingress-nginx-to-envoy-gateway), `ingress-nginx` is deployed but receives no platform traffic. This step removes the `Ingress` resources of the platform components, which are replaced by the `HTTPRoute` resources, and then uninstalls the `ingress-nginx` release and the `oauth2-proxy` release, which is no longer used for authentication.

:::warning Rolling back becomes a reinstallation
Until this step, the switch can be reverted by changing `ingress_gateway` back to `nginx`. After `ingress-nginx` is uninstalled, a rollback requires reinstalling it, as described in [Roll Back After the Uninstallation](#roll-back-after-the-uninstallation).
:::

### Prerequisites

- [Step 2](#step-2-switch-traffic-from-ingress-nginx-to-envoy-gateway) is completed, and the platform has been operating on Envoy Gateway without issues.
- `ingress-nginx` no longer receives the platform requests. The log of the controller must not contain new requests for the platform hostnames:

  ```bash
  kubectl logs -n ingress-nginx deployment/ingress-nginx-controller --since=5m
  ```

- No resource other than the platform components depends on `ingress-nginx`. List the `Ingress` resources of the cluster:

  ```bash
  kubectl get ingress -A
  ```

  Besides the resources of the platform components listed below, every other `Ingress` resource, for example of an extension, must be migrated to Gateway API or is no longer served after the uninstallation.

### Disable the Ingress Resources

Each platform component keeps its `Ingress` resources next to the `HTTPRoute` resources. Disable the `Ingress` resources in the Helm values of the components. The `HTTPRoute` resources enabled in [Step 1](#step-1-enable-gateway-api-support-for-platform-components) are not affected.

| Component       | Values file                              | Parameter                                    | Removed `Ingress` resources                                                                                        |
| --------------- | ---------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `codemie-api`   | `codemie-api/values-<CLOUD_NAME>.yaml`   | `ingress.enabled`                            | `ingress`, `ingressSwagger`, `ingressWebHooks`, `ingressCallbacksIndex` and `ingressOauthClientMetadata` resources |
| `codemie-api`   | `codemie-api/values-<CLOUD_NAME>.yaml`   | `features.tools.hosted-apps.ingress.enabled` | Content `Ingress` of hosted applications (`codemie-hosted-apps-content`), when hosted applications are enabled     |
| `codemie-ui`    | `codemie-ui/values-<CLOUD_NAME>.yaml`    | `ingress.enabled`                            | `ingress` resource                                                                                                 |
| `keycloak-helm` | `keycloak-helm/values-<CLOUD_NAME>.yaml` | `keycloakx.ingress.enabled`                  | Main and Admin Console `Ingress` resources                                                                         |
| `kibana`        | `kibana/values-<CLOUD_NAME>.yaml`        | `kibana.ingress.enabled`                     | `Ingress` of Kibana                                                                                                |
| `litellm`       | `litellm/values-<CLOUD_NAME>.yaml`       | `litellm-helm.ingress.enabled`               | `Ingress` of LiteLLM, when installed                                                                               |

Set each parameter to `false`, leaving other properties as-is. For example, in `codemie-api/values-<CLOUD_NAME>.yaml`:

```yaml
ingress:
  enabled: false
```

In `keycloak-helm/values-<CLOUD_NAME>.yaml`:

```yaml
keycloakx:
  ingress:
    enabled: false
```

The Admin Console `Ingress` of Keycloak is defined inside the `keycloakx.ingress` block, so the single parameter removes both resources.

Apply the changes with `helm-charts.sh` in the `recommended` mode, as described in [Apply All Changes with helm-charts.sh](#apply-all-changes-with-helm-chartssh). Replace `<VERSION>` with the installed AI/Run CodeMie version. Add `--optional litellm` when LiteLLM Proxy is installed:

```bash
bash helm-charts.sh --cloud <CLOUD_NAME> --version <VERSION> --mode recommended
```

Alternatively, run the `helm upgrade` command of each component from [Step 1](#step-1-enable-gateway-api-support-for-platform-components).

Check that the `Ingress` resources of the components are removed and that the routes are still accepted:

```bash
kubectl get ingress -A
kubectl get httproute -A
```

### Uninstall ingress-nginx

Uninstall the `ingress-nginx` release and delete its namespace:

```bash
helm uninstall ingress-nginx -n ingress-nginx
kubectl delete namespace ingress-nginx
```

The uninstallation removes the controller, the default backend, the `nginx` `IngressClass` and the admission webhook of the release.

:::warning Do not run helm-charts.sh in the all mode
The `all` mode of `helm-charts.sh` installs the `ingress-nginx` release again. Use the `recommended` mode for the following upgrades.
:::

### Uninstall oauth2-proxy

The `Ingress` resources of the platform components authenticated the requests through `oauth2-proxy`, with the `auth-url` annotations of NGINX. On Envoy Gateway, authentication is performed by the `SecurityPolicy` of `envoy-config` (`codemie-oidc`), so the `oauth2-proxy` release is not used after the `Ingress` resources are removed.

1. Check that no `Ingress` resource still uses `oauth2-proxy` for authentication. The command must return no output:

   ```bash
   kubectl get ingress -A -o yaml | grep "auth-url"
   ```

2. Check that the Keycloak client secrets used by the platform are located in the `security` namespace. The secret `codemie-client` is the Keycloak client secret, and `oidc-client` is used by the `SecurityPolicy`. Both are independent of the `oauth2-proxy` namespace:

   ```bash
   kubectl get secret codemie-client oidc-client -n security
   ```

3. Check the resources of the release. A default installation contains only the proxy and its `ConfigMap`, `Service`, `ServiceAccount` and `Ingress`:

   ```bash
   helm get manifest oauth2-proxy -n oauth2-proxy | grep "^kind:"
   ```

   :::danger Do not uninstall a release that contains a KeycloakClient
   Additional resources of the release, such as the `KeycloakClient` of the Keycloak Assistant described in [Keycloak Assistant](../../../configuration/access-control/user-provisioning/keycloak-assistant.md), are deleted together with the release. The Keycloak operator then deletes the corresponding client in Keycloak. When `KeycloakClient` appears in the output, skip this section.
   :::

4. Uninstall the release. The `oauth2-proxy` namespace and its secret can be deleted after the checks above are completed:

   ```bash
   helm uninstall oauth2-proxy -n oauth2-proxy
   kubectl delete namespace oauth2-proxy
   ```

:::warning helm-charts.sh installs oauth2-proxy again
The `all` and `recommended` modes of `helm-charts.sh` always deploy `oauth2-proxy`, and the script has no option to skip it. To keep the component removed, delete the `deploy_oauth2_proxy` calls from the `all` and `recommended` cases of the local copy of the script, or use the `update` mode for upgrades of the core components only.
:::

### Load Balancer Target Groups

No Terraform change is required. The target groups of `ingress-nginx` (`<PLATFORM_NAME>-infra-alb-http`, `<PLATFORM_NAME>-infra-alb-https` and, when private connections are enabled, the internal ALB target groups) are always created by the module. After the switch in Step 2, no listener forwards to them, so they report the targets as `unused`.

:::warning Keep ingress_gateway set to envoy
`TF_VAR_ingress_gateway` must remain `envoy` in `deployment.conf`. Setting it back to `nginx` makes the listeners forward to the node ports `32443`, which are no longer served after the uninstallation.
:::

### Verify

1. Check that the `Ingress` resources and the controller are removed:

   ```bash
   kubectl get ingress -A
   kubectl get ingressclass
   kubectl get namespace ingress-nginx
   ```

   The first command must not list the `Ingress` resources of the platform components, and the `IngressClass` `nginx` must not exist. The last command must return `NotFound`.

   When `oauth2-proxy` is uninstalled, check that the release is removed:

   ```bash
   helm list -n oauth2-proxy
   ```

2. Check that the routes are accepted by the `Gateway`:

   ```bash
   kubectl get httproute -A
   kubectl get tcproute -A
   ```

3. Check that the platform is available. Open the UI, Keycloak and, when installed, Kibana and LiteLLM in the browser, and sign in:

   ```bash
   curl -s -o /dev/null -w "%{http_code}\n" https://codemie.<DOMAIN>/
   ```

4. Check that the load balancer targets of Envoy Gateway are `healthy`, as described in the `Verify` section of [Step 2](#step-2-switch-traffic-from-ingress-nginx-to-envoy-gateway).

### Roll Back After the Uninstallation

1. Reinstall `ingress-nginx` from the `codemie-helm-charts` repository:

   ```bash
   kubectl create namespace ingress-nginx
   helm upgrade --install ingress-nginx ingress-nginx/. \
     --namespace ingress-nginx \
     --values "./ingress-nginx/values-<CLOUD_NAME>.yaml" \
     --wait --timeout 900s \
     --dependency-update
   ```

2. When `oauth2-proxy` was uninstalled, reinstall it by running `helm-charts.sh` in the `recommended` mode, which creates the namespace and the secret that are missing and deploys the release. The restored `Ingress` resources authenticate the requests through `oauth2-proxy`.
3. Set the `ingress.enabled` parameters of the components back to `true`, and upgrade the releases.
4. Set `TF_VAR_ingress_gateway="nginx"` in `deployment.conf`, and run `bash ./aws-terraform.sh`.
