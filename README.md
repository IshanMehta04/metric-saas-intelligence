# Metric | SaaS revenue intelligence

A working, dependency-free product portfolio prototype.

![Metric — sample analysis preview](docs/sample-analysis.svg)

*Illustrative visualization of the included synthetic dataset, not a live application screenshot.*

**Validation:** 6/6 automated core checks passed. [See the test plan](docs/QA.md) for remaining validation.

## Example product decision

June's synthetic MRR reconciles from $3,645 opening to $4,620 closing: $850 new + $200 expansion − $75 churn. NRR is 103.4%, GRR is 97.9%, and logo churn is 10%. Examine the account-level churn drivers rather than interpreting overall revenue growth alone.

**Decision to explore:** Separate acquisition and expansion from contraction and churn.

## Product problem
Teams see recurring revenue change but struggle to separate acquisition, expansion and churn from reactivation.

## What it does
- Filter by segment and reporting month; inspect closing MRR, NRR, GRR and logo churn.
- Calculate customer-level new, reactivation, expansion, contraction and churn movements.
- Reconcile each month to opening plus net movements; view customer retention cohorts.
- Import monthly snapshots, reset synthetic data and export a CSV revenue bridge.

## Run locally

Use Node.js 18+ for tests and Python 3 for the local static server.

```bash
python -m http.server 8000
```

Open http://localhost:8000 in a browser. No API key, external service or package installation is required. To run automated checks:

```bash
npm test
```

## Data contract
`data/sample.json` contains contiguous `months` (YYYY-MM) and `customers` with unique `id`, fixed `segment` and monthly `mrr` array of whole nonnegative USD amounts. Include zero for unpaid months.

## Product artifacts
- [Case study](docs/CASE_STUDY.md)
- [Product requirements](docs/PRD.md)
- [Discovery plan](docs/DISCOVERY.md)
- [Roadmap](docs/ROADMAP.md)
- [Metrics definitions](docs/METRICS.md)
- [QA & test plan](docs/QA.md)

## Scope & limitations
Snapshots omit intra-month churn and reactivation, discounts or billing adjustments; first observed payment may not be first lifetime payment; no actual finance system integration.

This is an independent portfolio concept using synthetic data, not a commissioned product or a production case study. Proposed targets and research activities have not been measured with real customers.
