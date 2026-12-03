# Illustrative RBAC Matrix

| Permission | Agent | Supplier | Employee | Manager |
|---|---|---|---|---|
| Create ticket | Own | No | No | No |
| View ticket | Own | Assigned | All | All |
| Assign open ticket | No | No | Yes | Yes |
| Resolve assigned ticket | No | Assigned | Yes | Yes |
| Review audit events | No | No | No | Yes |

Actor identities are trusted test fixtures in the simulation. Real systems must authenticate users, enforce permissions server-side and bind identities to validated sessions.
