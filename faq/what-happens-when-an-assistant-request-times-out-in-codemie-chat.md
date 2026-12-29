# What happens when an assistant request times out in CodeMie chat?

When the model does not respond in time, CodeMie shows the error **The agent request timed out. Please try again.** The incomplete response stays in the chat with a **Retry** button, and any tool step that did not finish is marked **FAILED**.

Clicking **Retry** sends the same prompt again. The failed response is removed and replaced by the new one. Results of tool calls that already completed successfully are reused, so that work is not repeated. If the retry times out again, the **Retry** button is shown again.

## Sources

- [Retrying a Failed Response](https://codemie-ai.github.io/docs/user-guide/assistants/retry-failed-response)
