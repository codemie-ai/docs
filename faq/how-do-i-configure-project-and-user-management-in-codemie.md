# How do I configure Project & User Management in AI/Run CodeMie?

Project & User Management is always available. Users, roles, and project memberships are stored in
the platform database and managed in the app UI. No switch is needed to turn it on.

The following values can be tuned in the Helm charts. Redeploy after changing them:

**`codemie-api` — `extraEnv`:**

```yaml
extraEnv:
  - name: USER_PROJECT_LIMIT
    value: '3'
```

**`customer-config.yaml` — feature flags:**

```yaml
components:
  - id: "features:budgetManagement"
    settings:
      enabled: true
```

Both tabs are under **Settings → Administration**. The **Projects management** tab is available to
every user. The **Users management** tab is shown to Platform Admins, Maintainers, and Auditors.

If you are upgrading an existing Keycloak-managed deployment, you also need to run a
one-time user migration — see the full guide for details.

## Sources

- [User Management Configuration](https://codemie-ai.github.io/docs/admin/configuration/access-control/platform-managed-mode-configuration)
