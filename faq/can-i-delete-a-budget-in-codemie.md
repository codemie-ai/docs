# Can I delete a budget in CodeMie?

Yes, a user with the Maintainer role can delete a manually created budget. Open **Profile → Settings → Administration → Budgets**, open the actions menu of the budget row, select **Delete**, and confirm.

A budget can be deleted only when no users are assigned to it. If users are still assigned, the **Delete** action is disabled and its tooltip shows the number of assigned users; the assignments must be removed first in **User Management**. Preconfigured budgets defined in platform configuration cannot be deleted.

Deletion is permanent and cannot be undone. The budget is removed in both CodeMie and LiteLLM, so it is not re-created by a later budget sync.

## Sources

- [Budget Management](https://docs.codemie.ai/user-guide/budget-management/)
