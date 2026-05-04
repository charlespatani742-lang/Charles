# Security Specification: NVSU Capstone & Thesis System

## 1. Data Invariants
- A `Group` must have at least one member and a valid `adviserId`.
- Only `admin` can promote a user to `faculty` or `admin`.
- `Schedules` can only be created by `admin`.
- `Evaluations` can only be created by `faculty` assigned to that `Schedule`.
- `Documents` can only be uploaded by `members` of the group or an `adviser`.

## 2. The "Dirty Dozen" Payloads (Denial Expected)
1. **Identity Spoofing**: Student trying to create a user profile with role `admin`.
2. **Privilege Escalation**: Student trying to update their own `role` to `faculty`.
3. **Ghost Writes**: Creating a `Schedule` with a non-existent `groupId`.
4. **Shadow Update**: Updating a `Group` title and adding a hidden `isVerified: true` field.
5. **Unauthorized Access**: Student trying to `get` an `Evaluation` they are not part of.
6. **ID Poisoning**: Injecting a 2MB string as a `scheduleId`.
7. **Bypassing Invariant**: Creating an `Evaluation` without a `verdict`.
8. **Relational Leak**: Faculty member trying to `list` all `users` without a filter.
9. **Timeline Tampering**: Student trying to set `uploadedAt` to a future date instead of `request.time`.
10. **Orphaned Row**: Creating a `Document` for a `groupId` that doesn't exist.
11. **State Shortcut**: Setting `Group.status` to `completed` directly from `proposal`. (Requires sequential check or admin-only).
12. **PII Leak**: Requesting another user's email without being an `admin`.

## 3. Test Runner (Draft Plan)
- Test `users/{uid}`: `create` fails if `role != 'student' && !isAdmin`.
- Test `schedules/{id}`: `update` fails if not `admin`.
- Test `evaluations/{id}`: `create` fails if `!isPanelMember(scheduleId)`.
