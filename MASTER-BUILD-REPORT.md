# TennisGrowth Master Intelligence Foundation

## 1. Existing functionality reviewed
The build continues the existing TennisGrowth product structure: Commercial X-Ray, Business MRI/RAG diagnostics, Workspace/Today, Programmes, Player Journey, Weekly Check-In, Actions, Ask Rob, Reports, deterministic commercial calculations, historical assessment storage and the existing intelligence-foundation services.

## 2. Reused
- Existing X-Ray calculation flow
- Existing RAG scoring and explanations
- Existing programme contribution calculations
- Existing Player Journey visualisation
- Existing Weekly Check-In
- Existing Actions plan
- Existing Ask Rob surface, without creating another chatbot
- Existing Decision Graph, Digital Twin, Decision Memory and outcome foundations

## 3. Changed
- Expanded role and authority context
- Expanded organisation, issue and jurisdiction taxonomies
- Expanded Scenario Intelligence Library
- Expanded proprietary TennisGrowth diagnostic-method registry
- Expanded approved TennisGrowth Play/intervention library
- Strengthened Decision Graph and Digital Twin relationships
- Added Smart Start first-use experience
- Added role-aware decision example service
- Added internal benchmark guard, stakeholder membership, qualitative evidence and controlled-learning foundations
- Expanded Knowledge Studio inventory/version structure
- Strengthened server-side provider contract and validation

## 4. New database/data structures
Development schemas and registries now cover organisation, membership, authority, issue, jurisdiction, scenario, methodology, intervention, Decision Graph, Digital Twin, provenance, qualitative evidence, decision memory, outcomes, candidate learning, benchmark definitions and knowledge changes.

The current preview still persists user data in browser localStorage. These structures are the migration contract for a future secure multi-tenant database.

## 5. Roles created
26 role types are represented in the master taxonomy, covering coaches, coaching leadership, business owners, centre/venue/club management, committee/governance roles and regional/national organisations.

## 6. Organisation types created
15 organisation types, from independent coach and coaching business through clubs, commercial centres, academies, multi-site operators and governing bodies.

## 7. Issues created
47 tennis-business issue areas are represented, spanning participation, player journey, workforce, commercial performance, facilities, governance, leadership, customer experience, data and operational capacity.

## 8. Scenarios created
22 high-value initial scenario structures are included. They are relationship-driven diagnostic starting points rather than canned answers.

## 9. External sources researched
10 official-source records are included across LTA, Tennis Australia, ITF and USTA material. Each carries jurisdiction, topics, source reference and review date.

## 10. Proprietary methods structured
Eight structured TennisGrowth methods now include:
- Commercial X-Ray
- Player Journey Diagnostic
- The Five Lenses
- Tennis Business Tree
- Tennis Business Flywheel
- Stop, Start, Strengthen, Measure
- Organisation Dependency Review
- Decision Quality Review

They are stored as methods with questions, evidence requirements, signals, warning signs, interpretation rules, connected issues, interventions, measures, source and approval/version metadata.

## 11. Decision Graph progress
Version 2 architecture connects role, authority, organisation, maturity, objective, current data, matched scenarios, symptoms, hypotheses, connected issues, approved intervention candidates, recommendation and expected indicator. Hypotheses remain labelled as hypotheses rather than facts.

## 12. Organisation Digital Twin progress
Version 2 represents the organisation, sites, courts, coaches, programmes, programme feeds and organisation memberships. It can identify second-order constraints such as a receiving programme already being full.

## 13. Context Builder progress
The context builder combines organisation, primary user, roles, responsibility, authority, jurisdiction, maturity, current metrics, previous metrics, programmes, actions, decisions, qualitative evidence and intentions into one structured intelligence context.

## 14. Intelligence Engine progress
The reusable service provides business intelligence, connected insights, priorities, next-best action, missing-data questions, progress interpretation, module analysis, action-plan output and decision review. Output validation and confidence remain required.

## 15. Smart Start and onboarding
A first-use Smart Start is now part of the preview. Users can either set TennisGrowth up properly or explore first. The setup captures role, organisation type, jurisdiction, objective, responsibilities and stated decision authority, then shows a first context summary and intelligence-readiness state.

## 16. Deterministic
Still deterministic:
- Revenue-at-risk range
- Programme contribution
- Percentages
- Occupancy
- Progression
- Conversion
- RAG scoring
- Programme calculations
- Historical metric differences

## 17. Genuinely AI-powered
None in this foundation build. This is deliberate. No live model provider has been connected yet.

## 18. Mocked
Interpretation, prioritisation and connected reasoning currently run through the labelled `mock-rule-based` TennisGrowth intelligence service. The goal is to validate product contracts, data structures and decision quality before adding a provider.

## 19. Remains unconnected
- Live server-side model provider
- Secure cloud identity/database
- Real operational-system imports beyond canonical manual/CSV architecture
- Legitimate anonymous peer benchmarking
- Production Knowledge Studio UI
- Production multi-stakeholder permissions
- Full outcome-learning analytics

## 20. Database changes
No production database migration has been executed. Schemas and canonical models are prepared for a later database build. Current preview persistence remains browser localStorage.

## 21. Security/privacy
- No API key is present client-side.
- Future model calls must use `server/intelligence-provider.js` or equivalent server-only infrastructure.
- Source facts and generated insights remain separate.
- Organisation IDs are included in decision/outcome/twin structures.
- The production build still needs authenticated tenancy and row-level organisation isolation before real customer data is stored centrally.
- Aggregate data is preferred over identifiable player data.

## 22. Same question, five roles
`examples/role-aware.html` demonstrates “Should we recruit another coach?” for Tennis Coach, Head Coach, Director of Tennis, Centre Manager and Chair. The evidence is shared, but the decision lens and authority note change by role.

## 23. UK example
Riverside Tennis Club: established/growth club context with healthy enquiries/conversion but weak progression and player losses. The foundation prioritises downstream player-journey issues rather than more acquisition.

## 24. Australian example
Harbour Tennis Centre: centre-manager context with low coach utilisation and a recruitment intention. The foundation challenges recruitment and asks for demand/capacity evidence first.

## 25. Three realistic test organisations
- Riverside Tennis Club, UK
- Harbour Tennis Centre, Australia
- Metro Tennis Group, multi-site operator

A fourth low-information independent-coach fixture is used to test low confidence and targeted questions.

## 26. Defensibility strengthened
The build moves value away from visible UI features and into structured methodology, scenarios, role/authority context, Decision Graph relationships, organisation history, interventions, provenance, decisions, outcomes and controlled learning.

## 27. What still creates the strongest moat
The largest future moat will come from validated longitudinal outcomes: which organisations faced which conditions, which approved interventions they selected, what they actually did and what happened afterwards. Peer intelligence must wait until sufficient legitimate anonymised data exists.

## 28. Recommended next build
Productionise the data layer before increasing visible scope:
1. secure multi-tenant database and authentication
2. server-side context API
3. persist Digital Twin, Decision Memory, outcomes and provenance centrally
4. connect a live model provider behind strict structured-output validation
5. rerun the permanent evaluation suite against live-provider outputs
6. then upgrade existing Ask TennisGrowth using the same context, rather than creating a new assistant
