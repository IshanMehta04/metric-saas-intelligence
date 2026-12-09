# Product requirements | Metric

Status: implemented prototype; future releases are proposals.

## Objective
When reviewing monthly performance, explain what created or destroyed MRR and which customer cohorts are retaining so the team can prioritize retention or growth.

## Functional scope and acceptance criteria
| Priority | User story | Acceptance criteria |
|---|---|---|
| P0 | As the target user, I want to filter by segment and reporting month; inspect closing MRR, NRR, GRR and logo churn. | A returning customer is classified as reactivation if paid earlier in supplied history. |
| P0 | As the target user, I want to calculate customer-level new, reactivation, expansion, contraction and churn movements. | Every monthly bridge reconciles exactly in whole dollars. |
| P0 | As the target user, I want to reconcile each month to opening plus net movements; view customer retention cohorts. | New and reactivated MRR do not inflate opening-base retention. |
| P0 | As the target user, I want to import monthly snapshots, reset synthetic data and export a CSV revenue bridge. | Unobserved cohort periods remain blank; invalid or non-contiguous snapshots are rejected. |

## Nonfunctional requirements
- Browser-based, no account or server-side storage needed; use sample data on first load.
- Validate inputs, surface actionable errors and preserve meaning of undefined metrics.
- Keyboard-accessible native form controls; responsive tables and readable labels.
- No real customer identifiers or credentials required for demonstration.

## Out of scope
Production authentication, shared workspaces, integrations, live ingestion and guarantees of production-scale performance.

## Launch gate
Core calculation tests green; sample workflow and invalid input reviewed; metric semantics documented. Production rollout requires research, accessibility assessment, security review and real-data validation.
