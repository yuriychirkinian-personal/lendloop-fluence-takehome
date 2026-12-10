# LendLoop task board

Source of truth: `docs/master-brief.md`. The lead updates phase state only after evidence-backed gates.

| Phase | Owner(s) | State | Gate |
|---|---|---|---|
| 0. Repository and traceability | Lead | PASS | New standalone public repo; ignore/env/audit rules; no tracked secret |
| 1. Product and technical plan | PM, Developer review | PASS | PRD, architecture, acceptance matrix and precise signing/idempotency contract approved |
| 2. Data model and authorization | Developer, Reviewer | PASS | Permission tests pass; no unresolved critical/high review issue |
| 3. Borrowing flow and UI | Developer, QA | PASS (EXECUTABLE); DEPLOYED SMOKE PASS; FULL LIVE MATRIX INCOMPLETE | Railway browser smoke passed sign-in, profile initialization, listing creation, and catalog visibility; complete live acceptance remains unreconciled |
| 4. Automation and workflows | Developer, n8n Builder, Reviewer | PASS (EXECUTABLE); HOSTED E2E NOT RUN | Both workflows import/execute locally with signed mock boundary; hosted Convex-to-real-n8n remains explicit NOT RUN |
| 5. Final quality gate | QA, Reviewer, Lead | PASS (EXECUTABLE); FULL ACCEPTANCE BLOCKED | Clean-clone checks pass with no unresolved critical/high issue; the complete deployed browser matrix and hosted automation remain incomplete |
| 6. Handover | Lead, PM | PASS WITH EXTERNAL LIMITS; RAILWAY DEMO DEPLOYED | Public repository and anonymous clone verified; later Railway web/Convex/Postgres demo is live, while hardened production, hosted n8n, and account-backed Convex remain incomplete |

## Current hand-off

Phases 0-4 pass within their recorded executable boundaries. Final QA passed 35/35 tests and the complete credential-free gate; Reviewer passed the Phase 5 and Phase 6 rereviews. Lead published and independently reproduced the reviewed public candidate from an anonymous HTTPS clone, and PM closed `DEL-14`. A later Railway demo deployment now passes HTTP, hosted Convex query, Clerk sign-in, dashboard/profile initialization, listing creation, and catalog smoke checks. Full product acceptance remains **BLOCKED** because the complete browser matrix was not reconciled and the Clerk instance uses development keys. Hosted Convex-to-real-n8n and account-backed Convex initialization remain **NOT RUN**; n8n is not deployed on Railway; hardened production acceptance remains incomplete; `no-mistakes` remains **NOT AVAILABLE**.
