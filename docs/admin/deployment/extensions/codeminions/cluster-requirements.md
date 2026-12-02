---
id: cluster-requirements
sidebar_label: Cluster Requirements
sidebar_position: 1
title: Step 1 - Cluster Requirements
description: Cluster capabilities and the kubectl-ate CLI for CodeMinions
pagination_prev: admin/deployment/extensions/codeminions/codeminions
pagination_next: admin/deployment/extensions/codeminions/cloud-resources
---

# Step 1: Cluster Requirements

CodeMinions run on Agent Substrate v1.0.1. Before you install it, check that the Kubernetes cluster meets the
requirements below.

## Check Cluster Capabilities

Agent Substrate depends on the `PodCertificateRequest` and `ClusterTrustBundle` APIs and on their Pod volume
projections. Kubernetes 1.37 makes them generally available (GA) and serves them at `certificates.k8s.io/v1` by
default, so you do not need to change the API server configuration.

1. Check the API server version:

   ```bash
   kubectl version
   ```

   Example output:

   ```text
   Client Version: v1.37.0
   Server Version: v1.37.0
   ```

   `Server Version` must be 1.37 or later.

2. Check the kubelet version of every node:

   ```bash
   kubectl get nodes -o custom-columns=NAME:.metadata.name,KUBELET:.status.nodeInfo.kubeletVersion
   ```

   Example output:

   ```text
   NAME                                        KUBELET
   ip-10-0-4-206.eu-north-1.compute.internal   v1.37.1-eks-9adbfea
   ip-10-0-6-228.eu-north-1.compute.internal   v1.37.1-eks-9adbfea
   ip-10-0-7-100.eu-north-1.compute.internal   v1.37.1-eks-9adbfea
   ```

   Every node must run 1.37 or later: kubelet mounts the certificates of Agent Substrate components and workers.

3. Check that the cluster serves the certificate APIs:

   ```bash
   kubectl api-resources --cached=false --api-group=certificates.k8s.io
   ```

   Example output:

   ```text {3-4}
   NAME                         SHORTNAMES   APIVERSION               NAMESPACED   KIND
   certificatesigningrequests   csr          certificates.k8s.io/v1   false        CertificateSigningRequest
   clustertrustbundles                       certificates.k8s.io/v1   false        ClusterTrustBundle
   podcertificaterequests                    certificates.k8s.io/v1   true         PodCertificateRequest
   ```

   `clustertrustbundles` and `podcertificaterequests` must be listed.

These checks confirm only that the APIs are available. Certificate issuance is checked after the deployment.

## Install kubectl-ate

The deployment script creates the Agent Substrate key pools and the atespace of the CodeMie backend with `kubectl-ate`
**v1.0.1**, the Agent Substrate CLI. To install `kubectl-ate` into `bin/` of the `codemie-helm-charts` repository:

```bash
ATE_VERSION=v1.0.1
ATE_OS=$(uname -s | tr '[:upper:]' '[:lower:]')
ATE_ARCH=$(uname -m | sed 's/x86_64/amd64/; s/aarch64/arm64/')
ATE_CLI="kubectl-ate-${ATE_OS}-${ATE_ARCH}"
ATE_RELEASE="https://github.com/agent-substrate/substrate/releases/download/${ATE_VERSION}"
mkdir -p bin
curl -fsSL "$ATE_RELEASE/$ATE_CLI" -o "bin/$ATE_CLI"
curl -fsSL "$ATE_RELEASE/$ATE_CLI.sha256" -o "bin/$ATE_CLI.sha256"
(cd bin && shasum -a 256 -c "$ATE_CLI.sha256" && install -m 0755 "$ATE_CLI" kubectl-ate)
export PATH="$PWD/bin:$PATH"
kubectl ate --help
```

The script picks the build for the current operating system (`darwin` or `linux`) and architecture (`amd64` or `arm64`) and
checks its SHA-256 checksum before the install.

## Next Steps

Continue with [Step 2: Cloud Resources](./cloud-resources.md).
