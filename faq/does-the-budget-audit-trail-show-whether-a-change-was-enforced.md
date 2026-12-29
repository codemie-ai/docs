# Does the budget audit trail show whether a change was enforced?

Yes, budget changes carry a **Sync status** line in the **Values** column of the **Audit** tab. **Successful** means the enforcement provider reported that the change was applied. **Failed** and **Result Unknown** mean the recorded and the enforced values may differ. **Not applicable** means the change required no sync, for example because no enforcement provider is registered.

The **Divergent only** filter shows only the actions where the sync failed or its result is unknown, including the results of individual members. The current enforced limit is shown on the project page.

## Sources

- [Budget Audit Trail](https://docs.codemie.ai/user-guide/budget-management/budget-audit-trail)
