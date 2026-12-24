# Does an assistant make a hosted application live automatically?

No. The tools that create an application or add a version never make a version live. The active version does not change when a new version is added. The version is validated, the site root and entry file are chosen, and the version is activated on the application page by a person who manages the application.

With the **Tool Calls** policy set to **Manual** or **Guarded**, the assistant waits for **Allow** before the application or version is created. With **Auto**, the tools run without asking.

## Sources

- [Publish from an Assistant](https://docs.codemie.ai/user-guide/assistants/agent-workspace/send-to-hosted-applications#publish-from-an-assistant)
