# Does the budget audit trail show whether a change was enforced?

Yes, changes sent to the enforcement provider carry a **Sync outcome** row in the **Values** column of the **Audit** tab. The value `ok` means the change was synced and is enforced. The values `failed` and `pending` mean the recorded and the enforced values may differ. The value `noop` means no enforcement provider is registered.

The tab does not filter events by sync outcome and does not add a separate label to divergent events. The current enforced limit is shown on the project page.

## Sources

- [Budget Audit Trail](https://docs.codemie.ai/user-guide/budget-management/budget-audit-trail)
