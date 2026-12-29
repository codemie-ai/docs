# How do I analyze an Excel or other document attached to a Jira issue?

Assistants with the **Generic Jira** tool can download one attachment from a Jira issue and analyze it in the same conversation. Supported formats are `.xlsx`, `.xlsb`, `.docx`, `.pptx`, `.pdf` and `.csv`. Downloading is opt-in, so the request must ask for the attachment explicitly, for example: "Get PROJ-123 and summarize the Excel attachment `budget.xlsx`".

The file is saved to the conversation workspace and only a reference is passed to the assistant, so the content never goes through the chat context. The assistant then reads it with Stored File Analysis or processes it with Code Executor. The Jira integration must have permission to open the issue and its attachments. Files over 25 MB by default, legacy `.xls` files and executables are refused with a descriptive error.

## Sources

- [Jira - Retrieve and Analyze Document Attachments](https://docs.codemie.ai/user-guide/tools_integrations/tools/jira#6-retrieve-and-analyze-document-attachments)
