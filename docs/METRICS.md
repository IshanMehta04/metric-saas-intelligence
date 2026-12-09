# Metrics & measurement | Metric

MRR = sum of active subscription values. NRR = (opening MRR + expansion − contraction − churn) / opening MRR. GRR excludes expansion. Logo churn = opening accounts lost / opening accounts. Zero-denominator rates are undefined.

## Data definitions
`data/sample.json` contains contiguous `months` (YYYY-MM) and `customers` with unique `id`, fixed `segment` and monthly `mrr` array of whole nonnegative USD amounts. Include zero for unpaid months.

## Measurement plan
Instrument sample loaded, import accepted/rejected, analysis viewed and export completed if a production version is built. Use unique workspace/session identifiers rather than user names; event telemetry is not implemented in this local prototype. Establish baseline before setting targets. Report denominators and exclude unobservable periods.

## Decision and limitations
If contraction or churn dominates the bridge, investigate retention drivers before prioritizing acquisition work. Segment filters use a fixed segment assigned to each account.

Snapshots omit intra-month churn and reactivation, discounts or billing adjustments; first observed payment may not be first lifetime payment; no actual finance system integration.
