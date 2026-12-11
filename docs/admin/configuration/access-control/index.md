---
id: access-control-overview
sidebar_position: 1
title: Access Control Overview
description: Complete workflow for configuring user authentication and authorization
pagination_prev: admin/configuration/index
---

This guide provides a complete workflow for configuring user authentication and authorization for the AI/Run CodeMie platform.

## User Management

Users, platform roles, and project memberships are stored in the platform database and managed
through the in-app UI. The identity provider (for example, Keycloak) authenticates users.

- **Roles and project access:** stored in the platform database and seeded from IDP claims once, on the first login of a user.
- **Assigning projects to users:** in-app UI, Settings → Administration → Projects management.
- **Managing users:** in-app UI, Settings → Administration → Users management.
- **Local authentication:** supported (`IDP_PROVIDER=local`).

On the first login of a user, the platform creates a user record seeded from the IDP claims: the
administrator role, project memberships, and project administrator flags. Later logins synchronize
only profile fields (name, email, picture) and never overwrite roles or memberships stored in the
platform database.

As an alternative, [IdP-managed mode](./idp-managed-mode-configuration.md) (Enterprise package) lets the identity provider own users,
the administrator role, and project membership through the management API, and refuses these changes in the platform.

## Prerequisites

Before you begin, please ensure you have the following:

- **A successful deployment of all AI/Run CodeMie components**
- **Access to your Kubernetes cluster via `kubectl`**

### Conditional Prerequisites

Depending on your chosen authentication method:

- **For options involving Keycloak (A, B, and C):** You will need administrative access to the Keycloak UI. You can retrieve the admin credentials by running:

```bash
# Get Keycloak Admin Username
kubectl get secret keycloak-admin -n security -o jsonpath='{.data.username}' | base64 -d; echo

# Get Keycloak Admin Password
kubectl get secret keycloak-admin -n security -o jsonpath='{.data.password}' | base64 -d; echo
```

- **For option involving Entra ID (C):** You will need administrative access to your organization's Microsoft Azure portal.

## User Configuration Workflow

The user configuration process consists of three main parts:

### 1. [Initial Realm Setup](./initial-realm-setup.md) (One-time)

A one-time prerequisite to enable custom attributes in Keycloak.

### 2. User Provisioning

The first step where you choose a method to create user entities in the system. Available options:

- **[Option A: Create Users Manually](./user-provisioning/manual-creation.md)** - Ideal for initial setup, creating your first administrator, or managing a small number of users
- **[Option B: Create Users with Keycloak Assistant](./user-provisioning/keycloak-assistant.md)** - Powerful method for bulk user creation (requires pre-existing admin account)
- **[Option C: Keycloak + Entra ID](./user-provisioning/keycloak-entra-id.md)** (Recommended) - Integrate Keycloak with Microsoft Entra ID for seamless single sign-on

:::warning Critical Prerequisite
After a user is created via any method from Part 1, they **cannot sign in** until you complete at least **Step 2.1: Assign a Role**.
:::

### 3. User Authorization

Assigning permissions to users. The configuration path depends on the role:

- **[Step 2.1: Assign a Role](./user-authorization/assign-roles.md)** — Grants platform-level capabilities and enables sign-in. Required.
- **[Step 2.2: Assign Attributes](./user-authorization/assign-attributes.md)** — _(Optional)_ Pre-assigns projects to a user. The attributes are read only on the first login of the user.

:::info Project access is managed in the in-app UI
Project and role assignments are managed through the in-app UI after the user signs in for the
first time. Step 2.2 is not required.
See [Project & User Management](../../../user-guide/project-user-management/projects.md).
:::

Additionally, this section includes:

- **[Platform Administration Guide](../codemie/platform-administration.md)** - Explains how users with the `admin` role can create and manage projects

## Next Steps

After completing user configuration, proceed to configure AI models integration for your platform.
