# TennisGrowth Master Intelligence architecture

## Product rule
Existing TennisGrowth surfaces remain the interfaces. One underlying intelligence architecture supplies context and interpretation to Commercial X-Ray, Workspace, Programmes, Player Journey, Weekly Check-In, Actions, Ask TennisGrowth, Reports and future What If analysis.

## Layers
1. **Source data**: user facts, imported operational data, qualitative evidence.
2. **Deterministic engine**: calculations, RAG, scores, financial maths, trends.
3. **Context Builder**: role, authority, organisation, maturity, jurisdiction, objectives, history.
4. **Organisation Digital Twin**: entities and operational relationships.
5. **Decision Graph**: evidence → signals → symptoms → hypotheses → constraints → interventions → decisions → outcomes → learning.
6. **Approved knowledge**: proprietary methods, scenario intelligence, interventions, verified external sources, jurisdiction context.
7. **Decision intelligence**: interpretation, prioritisation, challenge, next action, missing evidence, what would change the recommendation.
8. **Memory and learning**: Decision Memory, outcomes, candidate learning, future validated patterns and benchmarks.
9. **Product surfaces**: existing TennisGrowth modules, not parallel AI pages.

## Evidence precedence
1. actual TennisGrowth customer data
2. deterministic calculations
3. historical TennisGrowth data
4. approved TennisGrowth methodology
5. approved scenario intelligence
6. role/authority context
7. verified jurisdiction knowledge
8. verified external research
9. general model reasoning

A later live provider must not override stronger evidence.

## Production boundary
The current browser build is a development foundation. Production requires authenticated organisation tenancy, server-side provider calls, central persistence, encrypted secrets and permission-aware data APIs.
