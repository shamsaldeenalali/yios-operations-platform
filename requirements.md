# Business and Functional Requirements

Reconstructed portfolio draft — not an approved production specification.

## Business objectives
- Centralize operational service requests.
- Give participants access appropriate to their role.
- Make ticket status and changes traceable.
- Support internal users and management oversight.

## AS-IS / TO-BE
AS-IS: fragmented communication and manual coordination.
TO-BE: role-specific dashboards, assigned requests, controlled status transitions and audit records.

| ID | Requirement | Acceptance criterion |
|---|---|---|
| FR-01 | Create tickets | Agent can create an open request under their own identity. |
| FR-02 | Restrict viewing by role and ownership | Agent sees own tickets; supplier sees assigned tickets; employee and manager can review all. |
| FR-03 | Assign work | Employee or manager can assign an open ticket to a supplier. |
| FR-04 | Resolve requests | Assigned supplier or authorized staff can resolve assigned tickets. |
| FR-05 | Reject unauthorized operations | Denied actions do not change ticket state. |
| FR-06 | Record audit events | Successful mutations record actor, action, ticket and time. |

The public demo focuses on ticketing and RBAC. Dashboard UI, secure login, persistent storage, approvals and integrations remain outside its scope.
