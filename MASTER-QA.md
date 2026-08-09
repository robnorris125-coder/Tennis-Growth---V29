# TennisGrowth Master Intelligence QA

## Automated suites
All automated suites pass:

1. Existing intelligence acceptance tests
2. Defensibility foundation tests
3. Quality regression tests
4. Master intelligence foundation tests
5. Role-context regression tests
6. Master scenario and defensibility tests

## Critical behaviours tested
- Strong acquisition plus weak progression/player loss prioritises progression/retention rather than more acquisition.
- Low coach utilisation plus recruitment intent challenges recruitment.
- Strong junior entry plus weak later-stage numbers identifies a transition concern.
- Historical improvement is recognised without claiming unsupported causation.
- Insufficient data produces low confidence and a maximum of three targeted questions.
- Receiving-programme capacity is recognised as a constraint in the Digital Twin.
- The same coach-recruitment question changes its decision lens for Tennis Coach, Head Coach, Director of Tennis, Centre Manager and Chair.
- Peer benchmarking is unavailable until a legitimate cohort exists.
- Stakeholder priority conflict can be identified from structured membership context.

## Static checks
- All JavaScript and test files pass `node --check`.
- No live provider key exists in browser code.
- Provider integration remains server-side by contract.
- Generated intelligence does not overwrite source business data.
- Deterministic calculations remain in the existing app code.
- Local HTTP checks return 200 for the main app, CSS, JavaScript, examples and intelligence/knowledge modules.

## Current limitation
This is a foundation build. The intelligence provider remains `mock-rule-based`. No live LLM/API is connected, no genuine peer benchmark is calculated, and browser localStorage remains a development persistence layer rather than the final multi-tenant database.
