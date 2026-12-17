---
id: user-authorization-overview
sidebar_position: 1
title: User Authorization Overview
description: Assigning roles and attributes to users
pagination_prev: admin/configuration/access-control/access-control-overview
---

This section is a **mandatory** follow-up step for any user created in Part 1. Here, you will grant users permissions to access the platform and its projects.

Project access is managed through the in-app UI. Only Step 2.1 (role assignment in Keycloak) is
required. Step 2.2 (Keycloak attributes) is optional and pre-assigns projects on the first login
of a user.

The system has three main access levels:

| Access Level               | Configuration                                                                                                      |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **Platform Administrator** | `admin` role in Keycloak                                                                                           |
| **Project Administrator**  | `developer` role in Keycloak + assigned as Project Admin in the in-app UI (or `applications_admin` on first login) |
| **Standard User**          | `developer` role in Keycloak + assigned to a project in the in-app UI (or `applications` on first login)           |
