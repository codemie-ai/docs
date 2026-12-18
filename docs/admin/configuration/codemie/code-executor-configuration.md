---
id: code-executor-configuration
title: Code Executor Configuration
sidebar_label: Code Executor
sidebar_position: 5
---

# Code Executor Configuration

The Code Executor runs Python code in isolated Kubernetes sandbox pods with enforced resource limits and security policies. Every execution request is dispatched to a sandbox pod, keeping user-supplied code isolated from the CodeMie API.

Every execution runs in the `sandbox-jobs` mode, which is selected with `CODE_EXECUTOR_SANDBOX_MODE` (default `sandbox-jobs`).

## Sandbox Mode

Each execution is submitted as a Kubernetes `Job`. A fresh pod runs the user code and is torn down afterwards. `CODE_EXECUTOR_MAX_POD_POOL_SIZE` limits how many executions run at the same time per CodeMie API replica. Despite its name, there is no pod pool.

:::warning `sandbox-shared` was removed
The `sandbox-shared` mode, which reused long-lived pods from a pool, no longer exists. A leftover `CODE_EXECUTOR_SANDBOX_MODE=sandbox-shared` runs in `sandbox-jobs` mode and logs a warning once per process. Remove the variable, together with `CODE_EXECUTOR_SESSION_TIMEOUT`, `CODE_EXECUTOR_KEEP_TEMPLATE` and `CODE_EXECUTOR_SKIP_ENVIRONMENT_SETUP`, which have no effect any more.

Before upgrading an environment that ran in `sandbox-shared` mode, make sure it meets the `sandbox-jobs` requirements: the [RBAC permissions](#rbac-configuration), and the RuntimeClass named in `CODE_EXECUTOR_RUNTIME_CLASS_NAME` (`gvisor` by default, recommended). Without the RBAC permissions, executions fail at once with an "environment unavailable" error. If the named RuntimeClass does not exist in the cluster, the pod cannot start and each execution fails with a timeout after about 90 seconds. An empty value or `none` omits the RuntimeClass (not recommended for production): the pod uses the cluster default runtime, which disables the isolation of a sandbox runtime such as gVisor.

After the upgrade, delete the pooled pods left behind by the old mode. The selector leaves the pods of running Jobs alone:

```bash
kubectl delete pods -n <executor-namespace> -l 'app=codemie-executor,!job-name'
```

:::

```yaml
extraEnv:
  - name: CODE_EXECUTOR_SANDBOX_MODE
    value: "sandbox-jobs"
```

## Enabling the Code Executor

The Code Executor is disabled by default. To make it available, set `CODE_EXECUTOR_ENABLED=true` in the CodeMie API environment:

```yaml
extraEnv:
  - name: CODE_EXECUTOR_ENABLED
    value: "true"
```

While disabled, the tool is neither listed in the tools catalog nor executed at runtime.

## Setting the Executor Image

Set `CODE_EXECUTOR_DOCKER_IMAGE` to the image matching your CodeMie version:

```yaml
extraEnv:
  - name: CODE_EXECUTOR_DOCKER_IMAGE
    value: "codemie/codemie-python:<codemie-version>"
```

## RBAC Configuration

Enable RBAC so the CodeMie API service account can manage pods/Jobs in the executor namespace:

```yaml
features:
  tools:
    code_executor:
      rbac:
        enabled: true
```

## Namespace Configuration

Code executor runs in the `codemie-code-executor` namespace by default, matching the `CODE_EXECUTOR_NAMESPACE` default. Set `namespace.create` to `true` to have the chart manage it:

```yaml
features:
  tools:
    code_executor:
      namespace:
        create: true
```

To use a different namespace, set the name and `CODE_EXECUTOR_NAMESPACE` to match:

```yaml
features:
  tools:
    code_executor:
      rbac:
        enabled: true
        namespace: "<namespace>"
      namespace:
        create: true
        name: "<namespace>"

extraEnv:
  - name: CODE_EXECUTOR_NAMESPACE
    value: "<namespace>"
```

## Applying CodeMie API Settings

```bash
helm upgrade codemie-api \
  oci://europe-west3-docker.pkg.dev/or2-msq-epmd-edp-anthos-t1iylu/helm-charts/codemie \
  --version <version> \
  -f codemie-api/values-<cloud>.yaml \
  --namespace codemie
```

## Pod Annotations for Sandbox Jobs

Each Code Executor run creates a Kubernetes Job. `CODE_EXECUTOR_POD_ANNOTATIONS` adds annotations to the pod template of these Jobs, so the executor pods carry them. A typical use is enabling Datadog Python tracing through the Datadog admission controller:

```yaml
customEnv:
  - name: CODE_EXECUTOR_POD_ANNOTATIONS
    value: '{"admission.datadoghq.com/python-lib.version":"v4.15.2"}'
```

The variable takes a JSON object of string keys and string values. Keys follow the Kubernetes annotation format: an optional DNS subdomain prefix, a `/`, and a name of up to 63 characters.

- When the variable is unset, blank, or `{}`, the Job manifest contains no annotations.
- Invalid JSON, a non-object value, a non-string value (including numbers and `null`), or a malformed key is rejected before any Job is created. The error names the offending key.
- The annotations apply to the pod template only, not to the Job object.
- The annotations do not enable Datadog tracing for the executed Python script. The executor starts the script with a cleared environment and an explicit allow-list, so the variables that the Datadog init container injects (`PYTHONPATH`, `LD_PRELOAD`, `DD_*`) do not reach the user process.
- The value is read once per API process. Restart the CodeMie API pods to apply a changed value. Jobs created after the restart carry the new annotations.

The Helm `podAnnotations` value applies only to CodeMie API, ds-pool, and proxy-pool pods. It does not reach executor Job pods, so use `CODE_EXECUTOR_POD_ANNOTATIONS` for these pods.

:::note Cluster prerequisites
The Datadog admission controller may also require an opt-in pod label, such as `admission.datadoghq.com/enabled: "true"`, or namespace-wide injection configured on the cluster. This variable sets annotations only, never labels. These cluster settings are configured outside CodeMie.
:::

:::warning Pod start time
If the executor namespace cannot pull the injected library image, the pod stays `Pending` for the whole pod-start budget of about 90 seconds and holds one of the concurrent execution slots (`CODE_EXECUTOR_MAX_POD_POOL_SIZE`) while it waits.
:::

## Environment Variables Reference

For the full list of available environment variables, see [API Configuration — Code Executor & Python Sandbox](./api-configuration.md#code-executor--python-sandbox).

## Legacy Topics

The topics below only apply to niche or deprecated setups. Most deployments can skip this section.

<details>
<summary>Dedicated Cluster via kubeconfig (will be deprecated)</summary>

It is also possible to point Code Executor at a namespace in a different cluster by mounting a `kubeconfig` secret instead of relying on in-cluster RBAC:

```yaml
extraVolumeMounts: |
  - name: executor-kubeconfig
    mountPath: "/secrets/kubeconfig"
    subPath: kubeconfig
    readOnly: true

extraVolumes: |
  - name: executor-kubeconfig
    secret:
      secretName: codemie-executor-kubeconfig

extraEnv:
  - name: CODE_EXECUTOR_NAMESPACE
    value: "codemie-code-executor"
  - name: CODE_EXECUTOR_KUBECONFIG_PATH
    value: "/secrets/kubeconfig"
```

</details>
