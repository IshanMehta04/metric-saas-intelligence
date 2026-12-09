# Metric — Product case study

## Context and opportunity
Teams see recurring revenue change but struggle to separate acquisition, expansion and churn from reactivation.

**Target user:** B2B SaaS PM partnering with revenue operations and customer success.

**Job to be done:** When reviewing monthly performance, explain what created or destroyed MRR and which customer cohorts are retaining so the team can prioritize retention or growth.

## Solution and tradeoffs
- Filter by segment and reporting month; inspect closing MRR, NRR, GRR and logo churn.
- Calculate customer-level new, reactivation, expansion, contraction and churn movements.
- Reconcile each month to opening plus net movements; view customer retention cohorts.
- Import monthly snapshots, reset synthetic data and export a CSV revenue bridge.

**Key decision:** If contraction or churn dominates the bridge, investigate retention drivers before prioritizing acquisition work. Segment filters use a fixed segment assigned to each account.

## Evaluation
Prototype evaluation: exact reconciliation, retention and movement fixtures; target five of five finance/product reviewers explaining a sample bridge within three minutes (not measured).

## Limitations and iteration
Snapshots omit intra-month churn and reactivation, discounts or billing adjustments; first observed payment may not be first lifetime payment; no actual finance system integration.

Next: currency/minor-unit support and data quality report; then subscription-level normalization, plan migration and drilldowns; later billing integration.

The prototype demonstrates the workflow on synthetic inputs; results do not represent actual business impact. See [requirements](PRD.md) for acceptance and [metrics](METRICS.md) for measurement.
