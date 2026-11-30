# Individual contribution record (template)

Student: Joseph R. Dionisio, BSIT 3A. Project 32, Digital Permit Request System.

> **How to use this page.** Part A was filled in by Claude Code from the weekly lab logs. Parts B to D are **for you to write, in your own words.** Write only what is true. If you did not do something, leave it out: a short honest record is worth more in the viva than a long one you cannot explain. Delete this box when you are done.

## A. What the AI assistant did (from the lab logs)

Claude Code (Anthropic), working on your laptop at your request:

- **Code:** wrote the Laravel API, the Flutter Web client, the mock gateway, the HTTPS proxy, the staging and deploy scripts, and the test and load tools.
- **Tests and evidence:** wrote and ran the tests, scenarios, failure drills, load tests, the rollback rehearsal and the simulated UAT, and saved the evidence.
- **Documents:** wrote the reports, decision records, OpenAPI file, maintenance plan and lab logs.
- **Fixes:** found and fixed the defects recorded each week (D1–D8, S0–S4, F-01 to F-04, U1).
- **Submission:** committed, tagged, pushed and uploaded to Drive when you approved it.

Each week's `evidence/weekNN/lab-log.md` says what was done, when, and by whom.

## B. Decisions you made (recorded in the conversation and lab logs)

These are choices the logs show came from you. For each one, write **why** you chose it.

| Week | Decision you made | Your reason (write it) |
| --- | --- | --- |
| 13 | Chose project #32 and the Week 13 build guide approach | |
| 13 | Took the phone screenshot and set up the phone test; published the repository to GitHub | |
| 14 | Captured or approved the U3–U5 screenshots in your Chrome; accepted the local certificate warning yourself | |
| 15 | A Postman collection with a PHP runner as the API test tool | |
| 15 | Fixing defect D8 (CORS) before committing | |
| 16 | nginx + 4 PHP workers + MySQL as the staging environment, compared with the dev setup | |
| 16 | Removing the module activity exercises and keeping only system documents | |
| 17 | Running a simulated UAT because no testers were available | |
| 17 | Resetting `week13-automation` to Week 13 only; making the newest branch the default | |
| All | Approving each push, tag and Drive upload | |

## C. What you did yourself

Examples of what belongs here, if they are true:
- What you tested or clicked through yourself.
- What you checked in the code or the documents.
- What you changed, questioned or rejected.
- Screenshots you took, and meetings with your instructor or the barangay.

| Date | What you did | Evidence (file, commit, screenshot) |
| --- | --- | --- |
| | | |

## D. What you understand and can explain

Tick only what you can explain **without notes**. The viva may ask any of these.

- [ ] The permit workflow and its six states (`docs/02-diagrams.md`)
- [ ] How sign-in, tokens and roles work, and why the token is kept in memory (ADR-004)
- [ ] Why notifications go through an outbox with bounded retries, and what happens to a permanent failure (ADR-002)
- [ ] How a duplicate submission is prevented (`Idempotency-Key`, Week 15 D3)
- [ ] How two people acting at once are handled (compare-and-set, 409; Week 16 H2, Week 17 F-04)
- [ ] The difference between `/up` and `/api/health`, and what "degraded" means
- [ ] One defect from discovery to fix and retest (for example D8, S2 or S4)
- [ ] Why staging was much faster than the dev server, and where its limit was (Week 16)
- [ ] How to deploy, roll back and restore a backup (Week 16 docs 33 and 34)
- [ ] What the system is **not** ready for, and why (known limitations)

## E. Reflection (your own words)

1. What part of this project do you understand best, and which file shows it?
2. What would you do differently if you started again?
3. What did you learn about using an AI assistant for a project like this: where it helped, and where you had to check or correct it?
