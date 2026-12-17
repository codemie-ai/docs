---
id: assign-roles
sidebar_position: 2
title: Assign Roles
description: Grant platform-level capabilities to users
---

Assigning a role is the first mandatory step in user authorization. A role defines the user's fundamental capabilities within the AI/Run CodeMie platform.

## Available Roles

| Role        | Permissions & Configuration                                                                                                                                                                                                                                                             |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `admin`     | **Global Platform Administrator.**<br/><br/>This role grants the highest level of access and **does not require any additional attributes.**<br/><br/>Permissions include:<br/>• Managing **all** assistants on the platform<br/>• Creating projects<br/>• Creating global integrations |
| `developer` | **Base role for project-level access.**<br/><br/>This role **does nothing on its own**. The user must be assigned to at least one project in the in-app UI (or through the optional `applications` / `applications_admin` attributes on the first login) to access specific projects.   |

## How to Assign a Role

Follow these steps to assign a role to a user in Keycloak:

### 1. Navigate to User Details

From the `User list` in the `codemie-prod` realm, click on the username of the user you want to configure.

![User List](@site/docs/admin/configuration/images/user-configuration/image-2025-9-15_1-6-49.png)

### 2. Open Role Mappings

In the `User details` page, navigate to the `Role mappings` tab.

![Role Mappings Tab](@site/docs/admin/configuration/images/user-configuration/image-2025-9-15_1-7-38.png)

### 3. Assign Role

Click `Assign role` and select `Realm roles` from the dropdown menu.

![Assign Role Button](@site/docs/admin/configuration/images/user-configuration/image-2025-9-15_1-7-52.png)

### 4. Select and Confirm

1. Select the appropriate role (`admin` or `developer`)
2. Click the **Assign** button to confirm

![Select Role](@site/docs/admin/configuration/images/user-configuration/image-2025-9-15_1-8-8.png)

### 5. Verify Assignment

After assignment, the role should appear in the user's role mappings list. The user now has the basic permission to sign into the platform.

## Next Steps

After assigning a role, the configuration path depends on the role assigned:

**For `admin` role users:** Configuration is complete. The user can sign in with full platform
access.

**For `developer` role users:** No further Keycloak configuration is needed. The user can sign
in immediately. A Platform Admin then assigns them to projects through the in-app UI: see
[Project & User Management](../../../../user-guide/project-user-management/projects.md).
Optionally, projects can be pre-assigned on the first login through Keycloak attributes: see
[Assign Attributes](./assign-attributes.md).
