# QA and acceptance

## Automated acceptance scenarios
All five required scenarios are implemented in `tests/intelligence.test.mjs` and pass.

1. Good enquiries + good conversion + weak progression + high player losses → progression prioritised.
2. Low occupancy + unused coach capacity + intention to recruit → recruitment challenged.
3. Strong junior entry + weak deeper-pathway numbers → transition leak identified.
4. Occupancy improves across assessments + retention unchanged → improvement recognised, retention remains unresolved.
5. Insufficient data → low confidence + only targeted missing-data questions.

## Static checks
- No API key in browser code.
- No generated insight overwrites source data.
- Intelligence output contains confidence and evidence tags.
- X-Ray calculations remain deterministic.
- Programme contribution remains deterministic.
- RAG values remain deterministic.
- Intelligence module is reusable and page-agnostic.

## Manual browser test sequence
1. Open `index.html` through a local/static web server.
2. Complete the Commercial X-Ray.
3. Confirm `TennisGrowth Insight` appears beneath the X-Ray.
4. Open Workspace and review `TennisGrowth Today`.
5. Click `Why is this...` beneath a Business MRI row.
6. Save a Weekly Check-In and confirm historical movement appears.
7. Open `examples.html` to compare three organisation outputs.
