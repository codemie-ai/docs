---
id: retry-failed-response
title: Retrying a Failed Response
sidebar_label: Retrying a Failed Response
sidebar_position: 22
pagination_prev: user-guide/assistants/chat-notifications
pagination_next: null
---

# Retrying a Failed Response

When the model does not respond in time, the request ends with a timeout and the assistant response is left incomplete. CodeMie keeps the partial response in the chat and offers a **Retry** button, so the same prompt can be run again without retyping it.

## What Happens on a Timeout

If the agent request times out, the following indicators appear in the chat:

- An error banner at the top of the chat with the message **The agent request timed out. Please try again.**
- The failed assistant response, with the text generated so far and any tool step that did not finish marked **FAILED**.
- A **Retry** button under the failed response.

Tool calls that completed before the timeout keep the **SUCCESS** status.

![Chat with a timeout error banner, a failed tool step and the Retry button](./images/retry-failed-response-button.png)

## Retrying the Request

1. Click **Retry** under the failed response.
2. CodeMie sends the same prompt again to the assistant.
3. The failed response is removed from the chat and replaced by the new response as it is generated.

The prompt does not need to be retyped or edited. Results of tool calls that already completed successfully are reused, so the assistant does not repeat that work.

![Chat after a successful retry with the complete assistant response](./images/retry-failed-response-result.png)

:::note
If the retry fails again, the error banner and the **Retry** button are shown again. The request can be retried as many times as needed. A timeout can occur when the model has to process a large amount of information or produce a long, complex response. If the timeout persists, split the task into smaller, more focused prompts.
:::

## Related Documentation

- [Response Ready Notifications](./chat-notifications.md)
- [Chat Input Settings](./chat-input-settings.md)
- [Assistants Overview](./index.md)
