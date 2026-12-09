# QA & release checklist | Metric

## Automated tests
Run `npm test` from repository root (Node 18+). Tests exercise pure calculation and validation functions in `core.mjs`.

## Manual acceptance scenarios
1. **Scenario:** Filter by segment and reporting month; inspect closing MRR, NRR, GRR and logo churn.
   - Expected: A returning customer is classified as reactivation if paid earlier in supplied history.
2. **Scenario:** Calculate customer-level new, reactivation, expansion, contraction and churn movements.
   - Expected: Every monthly bridge reconciles exactly in whole dollars.
3. **Scenario:** Reconcile each month to opening plus net movements; view customer retention cohorts.
   - Expected: New and reactivated MRR do not inflate opening-base retention.
4. **Scenario:** Import monthly snapshots, reset synthetic data and export a CSV revenue bridge.
   - Expected: Unobserved cohort periods remain blank; invalid or non-contiguous snapshots are rejected.
5. Serve the app locally, reload the sample, check no console errors, and confirm CSV headers and values.
6. Import a malformed JSON file, then a valid one; verify recovery and no silent corruption.
7. Check keyboard navigation, labels, narrow viewport and contrast.

## Release risks
Snapshots omit intra-month churn and reactivation, discounts or billing adjustments; first observed payment may not be first lifetime payment; no actual finance system integration.

Automated fixture coverage is not a substitute for a real-data audit, user acceptance testing or browser accessibility review. Manual checks are listed as a test plan rather than claims of completed testing.
