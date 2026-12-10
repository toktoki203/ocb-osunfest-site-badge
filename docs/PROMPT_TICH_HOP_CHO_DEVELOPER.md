# PROMPT TRIỂN KHAI — OCB OSUNFEST Badge Collection

ROLE: Principal Frontend Engineer, Gamification Backend Architect, Motion Engineer, QA Lead.

Upgrade the EXISTING OCB OSUNFEST Landing Page project IN PLACE. Do not replace functioning parts or create a disconnected new site.

Integrate 5 badge families: A product puzzle, B START/PLUS bundle, C recurring monthly minis, D PLUS-only medals, E graded challenge badges. Use `03_Data_Schemas/BADGE_CATALOG_48_ITEMS.json` as a structured catalog of **draft** requirements, not a source of authorized award decisions.

USER JOURNEY:
Intro video → authenticated employee enters/sees SaleCode → personal collection → filter by family → unlocked: animated reveal / locked: generic lock only / in-progress: progress / pending: clock / expired: grayscale → social share only verified achieved badges.

RULE ENGINE:
A and B are once-only; START=CASA+OMNI+Debit; PLUS final criteria pending. C resets by month and uses eligibility by START/PLUS. D only PLUS with 4/4 completed C in matching month; do not create START medal. Future month locked, missed past month expired. E challenge core artwork plus tier frame; diamond eligibility pending. Server is authoritative; SaleCode alone is not authentication.

MOTION:
Idle 3s; unlock 2.4s; puzzle assembly A 0.8s; START/PLUS bundle completion B; medal D only after 4/4; E tier upgrade transitions. Use layered sprites/Rive/Lottie for true character motion, CSS for lightweight frame effects, reduced-motion mode. Distinguish static image vs MP4 output.

BRAND:
Use original mascot and OCB official logo. Color guideline #008C44 + #E39717; font Arial unless the official brand file specifies otherwise. Avoid descriptive logo taglines. Optimize 375px mobile and 1920 desktop, no overflow or scroll jumps.

DELIVERABLES:
- Modular frontend components and API/DB schema
- Admin-import validated catalogs + achievement records with preview
- Real auth/authorization strategy, audit log and idempotent issuance
- Responsive visual gallery + lightbox animation + social PNG/MP4 export
- Unit tests for monthly rollovers, locked vs expired, START vs PLUS, tiers and pending decisions
- Asset import mapping, deployment instructions and QA report

Never claim production readiness if official assets or business criteria are not yet approved. Do not silently invent thresholds.
