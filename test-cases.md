# Acceptance Tests

| Scenario | Expected |
|---|---|
| Agent creates ticket | Open ticket owned by agent |
| Other agent requests access | Denied |
| Supplier requests access before assignment | Denied |
| Employee assigns supplier | Assigned, visible to supplier |
| Agent attempts assignment | Denied; unchanged |
| Unassigned supplier resolves ticket | Denied |
| Assigned supplier resolves ticket | Resolved |
| Manager inspects audit trail | Successful create, assign and resolve logged |
| Agent requests audit trail | Denied |
| Resolve an already resolved ticket | Denied |

These tests cover the independent in-memory demonstration only.
