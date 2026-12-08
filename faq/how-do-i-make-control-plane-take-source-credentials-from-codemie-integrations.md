# How do I make Control Plane take source credentials from CodeMie integrations?

When `CP_CODEMIE_API_URL` and `CODEMIE_INTEGRATIONS_INTERNAL_URL` are set, CodeMie integrations are
on: in a project linked to a CodeMie project, Jira, GitLab, GitHub, Bitbucket Cloud, SonarQube and
Azure DevOps sources take their credentials only from the integrations of that CodeMie project, and
tokens from environment variables are not used for them. Projects with no link keep the tokens.

1. Start the Control Plane with `CP_CODEMIE_API_URL` and `CODEMIE_INTEGRATIONS_INTERNAL_URL` set.
   `CODEMIE_INTEGRATIONS_INTERNAL_URL` is the base address of the CodeMie API with no sign-in proxy in
   front, usually the CodeMie API service inside the cluster (plain `http` is accepted). The Control
   Plane creates its own key pair and keeps it in the app-state database. As an installation administrator, read the public key at
   `/api/admin/codemie-key` and register it in CodeMie with `CONTROL_PLANE_PUBLIC_KEY_PATH`.
2. Create the Jira, Git (GitLab, GitHub or Bitbucket Cloud), SonarQube or Azure DevOps integrations
   in the CodeMie project.
3. In the Control Plane, open the project, select **Edit Project** and choose the **CodeMie
   project**.
4. In the source or connection editor, choose the integration in the **CodeMie Integration** field
   and save. The integration ID is stored on the source as `codemie_integration_id`.

Sources of a linked project created earlier with tokens from the environment show **Recreate With CodeMie** and are not
harvested until they are recreated with an integration.

## Sources

- [Control Plane Configuration Reference](https://docs.codemie.ai/user-guide/control-plane/configuration)
