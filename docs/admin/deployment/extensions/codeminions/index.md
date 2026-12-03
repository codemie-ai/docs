---
id: codeminions
title: CodeMinions Installation and Configuration Guide
sidebar_label: ✨ CodeMinions
sidebar_position: 8
description: Deploy CodeMinions with Agent Substrate and agentgateway next to AI/Run CodeMie
pagination_prev: admin/deployment/extensions/extensions-overview
pagination_next: admin/deployment/extensions/codeminions/cluster-requirements
---

import EnterpriseFeature from '@site/src/components/EnterpriseFeature';

# CodeMinions Installation and Configuration Guide

<EnterpriseFeature />

This guide provides instructions for installing and configuring CodeMinions, which run AI agent sessions in isolated
sandboxes on Kubernetes. CodeMinions use Agent Substrate for the sandboxes and agentgateway for the sandbox access to
integrations and models.

## Prerequisites

### General Requirements

Prerequisites before the installation:

- **kubectl**: the Kubernetes command line tool, configured to access the target cluster
- **helm**: the Kubernetes package manager
- **kubectl-ate**: v1.0.1, the Agent Substrate command line tool, published as a kubectl plugin with each Agent
  Substrate release, see [Install kubectl-ate](./cluster-requirements.md#install-kubectl-ate)
- **openssl**: to convert the root certificate to Privacy Enhanced Mail (PEM) format
- **Kubernetes Version**: 1.37 or later on the API server and on every node, see
  [Check Cluster Capabilities](./cluster-requirements.md#check-cluster-capabilities)
- **Helm Charts Repository**: Clone access to [codemie-helm-charts](https://gitbud.epam.com/epm-cdme/codemie-helm-charts)
- **CodeMie Version**: AI/Run CodeMie v2.73.0 or higher

## CodeMinions System Requirements

The diagram below depicts CodeMinions deployed on Kubernetes infrastructure within a cloud environment. The badges on
each component show which certificate authorities it trusts and which certificates it holds.

![CodeMinions Architecture](./images/codeminions-architecture.drawio.png)

### Components and Requirements

| Component                                   | CPU (Limits/Requests) | Memory (Limits/Requests) |
| ------------------------------------------- | --------------------- | ------------------------ |
| ate-api-server                              | - / -                 | - / -                    |
| ate-controller                              | - / -                 | - / -                    |
| ate-idp-server                              | - / -                 | - / -                    |
| atenet-router                               | - / -                 | - / -                    |
| atenet-egress                               | - / 0.2               | 768Mi / 512Mi            |
| atelet (DaemonSet)                          | - / 0.1               | - / 256Mi                |
| podcertificate-controller                   | - / -                 | - / -                    |
| agentgateway Controller                     | - / 0.1               | - / 128Mi                |
| agentgateway Proxy                          | - / -                 | - / -                    |
| CodeMinions Worker (WorkerPool codeminions) | 2 / 0.25              | 3584Mi / 3584Mi          |
| Session Sandbox (inside the worker)         | 2                     | 3Gi                      |
| PostgreSQL                                  | -                     | -                        |
| Object Storage                              | -                     | -                        |

:::info Workers and sessions

One worker holds one running session. N concurrent sessions need N workers, plus one more while the golden snapshot of
the session template is built. Suspended sessions hold no worker: their state is kept in Object Storage.

![CodeMinions workers and sessions](./images/codeminions-workers.drawio.png)

:::

## Deployment Workflow

This guide provides a complete workflow for installing CodeMinions. The process is divided into the following parts:

1. **[Cluster and Tools](./cluster-requirements.md)**: cluster capabilities and the `kubectl-ate` CLI.
2. **[Cloud Resources](./cloud-resources.md)**: database on the CodeMie RDS instance, Object Storage bucket and IAM role
   for Agent Substrate, network policy enforcement.
3. **[Agentgateway](./agentgateway.md)**: Gateway API CRDs, agentgateway CRDs and the agentgateway controller.
4. **[Agent Substrate](./agent-substrate.md)**: key pools, RDS CA bundle, database, CRDs and the control plane.
5. **[CodeMie Access](./codemie-access.md)**: namespace label, atespace and access policy of the CodeMie backend.
6. **[Worker Pool and Session](./worker-pool.md)**: WorkerPool, sandbox image, session template and its golden
   snapshot.
7. **[Integration Gateway](./integration-gateway.md)**: integration gateway certificates, agentgateway proxy and
   routes.
8. **[CodeMie API](./codemie-api.md)**: CodeMinions settings, trust bundle and deploy of the backend.
9. **[Enable and Verify](./enable-and-verify.md)**: switch on CodeMinions, enable a project and run the first session.

Each step lists what it deploys, the values to set, the deployment with the script or by hand, and a check.

## Next Steps

Follow the deployment workflow starting with [Cluster and Tools](./cluster-requirements.md).
