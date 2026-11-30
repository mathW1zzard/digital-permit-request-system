# Final screens (Week 18)

Captured by Claude Code (AI assistant) on 2026-11-22, at the student's request, from the final code: branch `week18-defense`, which has the same application code as `week17-uat` (tag `week17-eval`). All names and data are fictional. Desktop shots are 1280×800, scaled down to 800×500 by the browser tool; F11 is 375 px wide.

| File | Role | What it shows | Requirement |
| --- | --- | --- | --- |
| `F01-requester-list-all-states.jpg` | Requester | Own permits in every state: under review, pending approval, rejected, revision requested, issued | Workflow states |
| `F02-revision-requested-with-reviewer-note.jpg` | Requester | The reviewer's note and who asked; the Resubmit button | UAT F-01, F-02 |
| `F03-rejected-with-reason.jpg` | Requester | The rejection reason and who rejected | UAT F-03 |
| `F04-issued-with-valid-until.jpg` | Requester | Issued permit with its validity date; delivered notifications; timeline with names | Issuance, notifications |
| `F05-form-validation-errors.jpg` | Requester | A message under each wrong field (permit type, purpose, location, start date) | Validation |
| `F06-submit-failed-error-kept-on-form.jpg` | Requester | With the API stopped: an error that stays on the form, and the entries kept | U1, network error state |
| `F07-reviewer-endorse-revise-reject.jpg` | Reviewer | An assigned application with Endorse, Request revision and Reject | Role actions |
| `F08-senior-approver-approve-or-reject.jpg` | Senior approver | A Minor Construction permit (senior approval required) with Approve and issue, and Reject | Role actions, routing |
| `F09-inspector-check-validity-valid.jpg` | Inspector | "VALID until …" after Check validity | Verification |
| `F10-admin-needs-attention-requeue.jpg` | Admin | An undeliverable notification (`gateway_http_422`, no retry) with Requeue | Exception handling |
| `F11-narrow-375px-list.jpg` | Admin | The permit list at phone width | Responsive layout |

## How they were made

- **Browser:** the Claude in Chrome extension was not connected, so the desktop app's built-in browser was used.
- **Plain HTTP for this capture only.** The built-in browser does not trust the local development certificate. So for this capture the API ran over plain HTTP on the student's own machine (`REQUIRE_HTTPS=false` as a temporary override), with a web build pointing at it. The screens and the code are the same as over HTTPS. The HTTPS behaviour is shown by the Week 14 screenshots and the Week 16–17 staging evidence.
- **Throwaway environment.** It used its own SQLite database and a test password generated for that session. The student's development database and `.env` were not used.
- **Data:** the permits were created with `perf/demo-states.mjs` and one `notifications:dispatch` run. F05 and F06 were made by typing into the form; for F06 the API process was stopped and started again afterwards.
