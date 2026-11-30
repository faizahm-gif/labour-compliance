# AGENTS.md: Tech Stack, Architecture and Code Composition

> **How** to build the system. **What** to build is in `CLAUDE.md`.

## 1. Working rules for agents

- Make small changes; run `pnpm check` (lint, types, tests) before calling work done.
- Never edit an applied migration; add a new one.
- Never use floating point for money. Integer paise (`bigint`) only.
- Never log names with IDs, phone numbers, bank details, OTPs, tokens or documents.
- Every new endpoint needs: input schema, permission check, row-scope test, audit entry if it changes data.
- Never commit secrets or real worker data. Use synthetic seed data.
- Check current official docs before adding or upgrading a dependency.

## 2. Load estimate and design stance

Planning assumptions (replace with pilot measurements):

| Item | Estimate |
|---|---|
| Stored users | 1,00,000 |
| Daily active | 10,000 to 30,000; design for 100,000 punching workers |
| Punches | up to 2,00,000 a day, about 6 crore a year (300 days) |
| Peak writes | half the punches in 1 hour ≈ 28/s; load test at 300/s |
| API peak | load test at 500 requests/s |
| Punch photos at 40 KB | 8 GB/day; about 720 GB with 90-day retention |
| Punch table | roughly 30 GB/year with indexes |

**Stance:** this is moderate scale. Use a **modular monolith** plus background workers and one small Python AI service. No microservices, Kafka or Kubernetes until measurements demand them. The hard parts are correctness, permissions, offline sync and fraud, not throughput.

## 3. Tech stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript (strict) | One language across web, API, mobile |
| Runtime | Node.js 26 LTS (24 if a dependency lags) | Current LTS line |
| Web | Next.js 16, React, Tailwind CSS, shadcn/ui, TanStack Query and Table | Dashboards |
| API | NestJS 12, REST, OpenAPI, Zod schemas | Modules, guards, structure |
| Mobile | React Native with Expo; encrypted SQLite | Offline attendance, camera, GPS |
| Database | PostgreSQL (latest stable major your host supports, 18+), PostGIS, `btree_gist` | Transactions, constraints, row security, geofence |
| Data access | Drizzle ORM; SQL migrations | Close to SQL; RLS-friendly |
| Cache and queue | Redis-compatible (Valkey), BullMQ | Sessions, rate limits, jobs |
| Files | Amazon S3, private, versioned; Object Lock for proofs | Evidence storage |
| AI service | Python, FastAPI, PaddleOCR, OpenCV; vision LLM behind an interface; on-device or self-hosted face match | Proof extraction, face checks |
| Auth | Own module on vetted libraries: Argon2, phone OTP, TOTP, server-side sessions | Instant revocation |
| Notifications | SMS (DLT), WhatsApp Business API, FCM push, IVR | Reach all workers |
| Payments | Licensed payout provider or bank API behind an adapter | Never hold funds |
| Cloud | AWS `ap-south-1` (Mumbai); backups copied to `ap-south-2` (Hyderabad) | Data in India |
| Compute | ECS Fargate, ALB, CloudFront, WAF | Managed containers |
| IaC and CI | Terraform, GitHub Actions, Docker | Repeatable deploys |
| Observability | OpenTelemetry, CloudWatch, Sentry (personal data scrubbed), Grafana | Traces, alerts |
| Tests | Vitest, Testcontainers, Playwright, Maestro, k6, pytest | All layers |
| Monorepo | pnpm workspaces, Turborepo | Shared code |

Rejected for now: MongoDB (money and attendance are relational), blockchain (an append-only audit log is enough), search cluster (Postgres trigram search first).

## 4. System design

```
 Mobile app (worker, supervisor, kiosk)     Web dashboards     WhatsApp/SMS/IVR
                 \                               |                    /
                  +------ CloudFront + WAF + Load balancer ----------+
                                      |
                         NestJS API (2+ stateless instances)
          auth | people | contractors | projects | attendance | assessment
          payroll | billing | payments | grievance | notify | audit | reports
             |                  |                    |
        PostgreSQL         Valkey/Redis          S3 (private)
        primary + standby    sessions, queue          |
        read replica later       |                    |
             |              Worker processes ---------+
             +- outbox ---> payroll, sync, notify, reports, reconcile
                                 |
                     AI service (private network): OCR, face, tamper
                                 |
                  External: payout provider, bank, SMS, WhatsApp, LLM
```

Key patterns:
- **Transactional outbox:** write business change and event in one transaction; a worker publishes it.
- **Idempotency:** `Idempotency-Key` on all money POSTs; unique constraints back it up.
- **State machines** for onboarding, payroll and payment; transitions only through domain services with row locks.
- **Webhooks:** verify signature, store raw event, deduplicate by provider event ID, then process.
- **Heavy work is queued:** payroll, OCR, exports, bulk messages. Jobs are retry-safe, with a dead-letter queue.

### Offline attendance sync
1. App creates `client_event_id` (UUID) for each punch and stores it encrypted.
2. Uploads batches of up to 100 with exponential backoff and random jitter.
3. Server deduplicates on `(device_id, client_event_id, punched_at)` and returns a result per item.
4. Server records both device and receive time; large drift goes to exceptions.
5. Device is registered and revocable; requests are signed; GPS mock signals are flagged.
6. Photos upload separately using short-lived pre-signed URLs.

Face templates on a shared kiosk are encrypted, limited to that site's workers and deleted on reassignment.

### Payroll job
Lock the period → snapshot attendance, rates and rules → calculate per worker in a pure function → write payslips in one transaction per work order → checks (minimum wage, 50% cap, negative net, missing bank) → approvals.

### Proof agent
```
upload -> quarantine bucket -> scan + hash -> extract (OCR, LLM fallback)
-> validate schema -> rules engine (TypeScript) -> match evidence -> state machine
```
The AI service returns fields and confidence only. It has no database write access and no tools. The rules engine decides. Keep a labelled test set; track false-accept rate (target zero) and manual-review rate. Before sending documents to an external model, sign a processing agreement and mask fields that are not needed.

## 5. Repository layout

```
shramsetu/
  CLAUDE.md  AGENTS.md  README.md
  apps/
    web/        app/(admin|hr|finance|pm|contractor|labour)/  components/  lib/
    api/        src/modules/<module>/{controller,service,policy,repo,events}.ts
                src/common/{auth,db,audit,errors,idempotency}/
    worker/     src/jobs/
    mobile/     app/  src/{sync,db,camera,i18n}/
    ai/         app/{ocr,face,tamper}/  tests/  eval/
  packages/
    contracts/  Zod schemas, API types, enums
    domain/     pure logic: wage engine, skill scoring, payment rules, state machines
    db/         schema, migrations, seed
    ui/  i18n/  config/
  infra/        terraform/  docker/
  docs/         adr/  runbooks/  api/
  tests/        e2e/  load/  security/
```

Dependency rule: `domain` imports no framework, database or network code. Modules talk through service interfaces or events, never another module's tables.

## 6. Database

Conventions: UUID keys; `company_id` on every business table; `timestamptz` in UTC, business dates computed in `Asia/Kolkata`; `created_at`, `created_by`; status changes kept in history tables; no hard deletes of money or attendance.

### Core schema (starting migration)

```sql
CREATE EXTENSION IF NOT EXISTS btree_gist;

CREATE TABLE company (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL
);

CREATE TABLE app_user (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES company(id),
  phone text, email text, password_hash text,
  status text NOT NULL DEFAULT 'ACTIVE',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE contractor (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES company(id),
  legal_name text NOT NULL, pan text, gstin text,
  licence_no text, licence_valid_to date, worker_limit int
);

CREATE TABLE project (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES company(id),
  code text NOT NULL, name text NOT NULL, state text NOT NULL, district text,
  UNIQUE (company_id, code)
);

CREATE TABLE site (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES company(id),
  project_id uuid NOT NULL REFERENCES project(id),
  name text NOT NULL, wage_zone text NOT NULL,
  latitude numeric(9,6), longitude numeric(9,6), geofence_m int
);

CREATE TABLE worker (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES company(id),
  user_id uuid UNIQUE REFERENCES app_user(id),
  full_name text NOT NULL, date_of_birth date NOT NULL,
  trade text NOT NULL,
  skill_category text CHECK (skill_category IN
    ('UNSKILLED','SEMI_SKILLED','SKILLED','HIGHLY_SKILLED')),
  training_required boolean NOT NULL DEFAULT false,
  aadhaar_last4 char(4),
  status text NOT NULL DEFAULT 'DRAFT'
);

CREATE TABLE assignment (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES company(id),
  worker_id uuid NOT NULL REFERENCES worker(id),
  contractor_id uuid NOT NULL REFERENCES contractor(id),
  site_id uuid NOT NULL REFERENCES site(id),
  period daterange NOT NULL,
  EXCLUDE USING gist (worker_id WITH =, period WITH &&)
);

CREATE TABLE wage_rate (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  state text NOT NULL, zone text NOT NULL, skill_category text NOT NULL,
  monthly_min_paise bigint NOT NULL CHECK (monthly_min_paise > 0),
  effective daterange NOT NULL, source_ref text NOT NULL,
  EXCLUDE USING gist (state WITH =, zone WITH =, skill_category WITH =,
                      effective WITH &&)
);

CREATE TABLE attendance_event (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL, worker_id uuid NOT NULL REFERENCES worker(id),
  contractor_id uuid NOT NULL REFERENCES contractor(id),
  site_id uuid NOT NULL REFERENCES site(id),
  kind text NOT NULL CHECK (kind IN ('IN','OUT')),
  punched_at timestamptz NOT NULL,
  received_at timestamptz NOT NULL DEFAULT now(),
  method text NOT NULL, device_id uuid NOT NULL, client_event_id uuid NOT NULL,
  photo_key text, flags text[] NOT NULL DEFAULT '{}',
  PRIMARY KEY (id, punched_at),
  UNIQUE (device_id, client_event_id, punched_at)
) PARTITION BY RANGE (punched_at);

CREATE TABLE attendance_event_2026_12 PARTITION OF attendance_event
  FOR VALUES FROM ('2026-12-01 00:00+05:30') TO ('2027-01-01 00:00+05:30');
CREATE INDEX ON attendance_event (worker_id, punched_at);
CREATE INDEX ON attendance_event (site_id, punched_at);

CREATE TABLE attendance_day (
  company_id uuid NOT NULL, worker_id uuid NOT NULL REFERENCES worker(id),
  work_date date NOT NULL,
  contractor_id uuid NOT NULL REFERENCES contractor(id),
  site_id uuid NOT NULL REFERENCES site(id),
  status text NOT NULL CHECK (status IN
    ('PRESENT','HALF_DAY','ABSENT','WEEKLY_OFF','HOLIDAY','LEAVE')),
  ot_minutes int NOT NULL DEFAULT 0 CHECK (ot_minutes >= 0),
  approved_by uuid REFERENCES app_user(id), locked boolean NOT NULL DEFAULT false,
  PRIMARY KEY (worker_id, work_date)
);

CREATE TABLE payroll_run (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES company(id),
  contractor_id uuid NOT NULL REFERENCES contractor(id),
  site_id uuid NOT NULL REFERENCES site(id),
  period daterange NOT NULL, status text NOT NULL DEFAULT 'DRAFT',
  rule_version text NOT NULL,
  EXCLUDE USING gist (contractor_id WITH =, site_id WITH =, period WITH &&)
    WHERE (status <> 'CANCELLED')
);

CREATE TABLE payslip (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL, run_id uuid NOT NULL REFERENCES payroll_run(id),
  worker_id uuid NOT NULL REFERENCES worker(id),
  contractor_id uuid NOT NULL REFERENCES contractor(id),
  gross_paise bigint NOT NULL CHECK (gross_paise >= 0),
  deductions_paise bigint NOT NULL CHECK (deductions_paise >= 0),
  net_paise bigint GENERATED ALWAYS AS (gross_paise - deductions_paise) STORED,
  calculation jsonb NOT NULL,
  CHECK (deductions_paise * 2 <= gross_paise),
  UNIQUE (run_id, worker_id)
);

CREATE TABLE wage_payment (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES company(id),
  payslip_id uuid NOT NULL REFERENCES payslip(id),
  contractor_id uuid NOT NULL REFERENCES contractor(id),
  amount_paise bigint NOT NULL CHECK (amount_paise > 0),
  mode text NOT NULL CHECK (mode IN ('PAYOUT','BANK','UPI','CASH')),
  utr text, idempotency_key text NOT NULL,
  status text NOT NULL DEFAULT 'SUBMITTED' CHECK (status IN
    ('SUBMITTED','AWAITING_EVIDENCE','NEEDS_REVIEW','VERIFIED',
     'CASH_APPROVED','REJECTED','DISPUTED','REVERSED')),
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (mode = 'CASH' OR status <> 'VERIFIED' OR utr IS NOT NULL),
  CHECK (mode <> 'CASH' OR status <> 'VERIFIED'),
  CHECK (mode = 'CASH' OR status <> 'CASH_APPROVED'),
  UNIQUE (company_id, idempotency_key)
);
CREATE UNIQUE INDEX wage_payment_utr_once
  ON wage_payment (upper(utr)) WHERE utr IS NOT NULL AND status <> 'REJECTED';

CREATE TABLE audit_log (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  company_id uuid NOT NULL, actor_id uuid, action text NOT NULL,
  entity text NOT NULL, entity_id uuid, before jsonb, after jsonb,
  at timestamptz NOT NULL DEFAULT now(), prev_hash text, row_hash text NOT NULL
);

-- Application role: not a superuser and not the table owner.
CREATE ROLE app_rw NOLOGIN;
GRANT SELECT, INSERT, UPDATE ON ALL TABLES IN SCHEMA public TO app_rw;
-- Append-only. Repeat the revoke for every new partition.
REVOKE UPDATE ON audit_log, attendance_event, attendance_event_2026_12 FROM app_rw;

ALTER TABLE wage_payment ENABLE ROW LEVEL SECURITY;
CREATE POLICY wage_payment_scope ON wage_payment TO app_rw
USING (
  company_id = nullif(current_setting('app.company_id', true), '')::uuid
  AND (
    current_setting('app.role', true) IN ('ADMIN','HR','FINANCE','PM','AUDITOR')
    OR (current_setting('app.role', true) = 'CONTRACTOR'
        AND contractor_id =
          nullif(current_setting('app.contractor_id', true), '')::uuid)
    OR (current_setting('app.role', true) = 'LABOURER'
        AND payslip_id IN (SELECT p.id FROM payslip p JOIN worker w
              ON w.id = p.worker_id
              WHERE w.user_id =
                nullif(current_setting('app.user_id', true), '')::uuid))
  )
);
```

### Required before production
- RLS on **every** tenant table, following the example. PM and Supervisor must also be limited to assigned projects/sites. Write policies per command (read, insert, update) to match the permission matrix.
- Set context with `set_config(name, value, true)` inside each request's transaction, so pooled connections cannot leak it. Default is deny.
- Add composite foreign keys with `company_id` (and `contractor_id` on payments) so rows cannot cross tenants or firms.
- Triggers: block edits to locked attendance and payroll; prevent payments exceeding net pay (lock the payslip row first); fill the audit hash chain.
- Age 18+ check in the domain service and a database trigger.
- Automate creation of future monthly partitions, with an alert if next month's is missing.

### Remaining tables
`role`, `user_role` (with scope), `session`, `device`, `consent`, `worker_document`, `bank_account` (encrypted), `contractor_document`, `work_order`, `rate_card`, `shift`, `holiday`, `attendance_correction`, `question_bank`, `assessment`, `assessment_attempt`, `certificate`, `advance`, `deduction`, `statutory_rule`, `invoice`, `invoice_line`, `company_payment`, `payment_proof`, `proof_check`, `bank_statement_line`, `dispute`, `grievance`, `incident`, `notification`, `outbox`, `webhook_event`.

## 7. API design

Base `/api/v1`; cursor pagination; errors as RFC 9457 problem details; rate limits per user, device and IP.

```
POST /auth/otp/request          POST /auth/otp/verify
GET|POST /workers               POST /workers/{id}/transitions
POST /assessments               POST /assessments/{id}/submit
POST /attendance/sync           POST /attendance/corrections/{id}/approve
POST /payroll-runs              POST /payroll-runs/{id}/approve
GET  /payslips/{id}
POST /wage-payments             POST /wage-payments/{id}/proofs
POST /wage-payments/{id}/confirm | dispute | review
POST /invoices                  POST /company-payments
POST /webhooks/{provider}
```

## 8. Security

- OTP: hashed, 5-minute expiry, attempt and resend limits. Shared phones: separate worker PIN.
- Staff: password plus TOTP (required for Admin and Finance); short idle timeout.
- Web: HttpOnly Secure SameSite cookies, CSRF protection, strict CSP.
- Authorisation: deny by default; role guard, scope policy, then RLS.
- Encryption: TLS everywhere; KMS at rest; field-level encryption for bank and identity data with keyed hashes for duplicate search.
- Files: private bucket, type sniffing, malware scan, image re-encoding, URLs expiring in minutes.
- Fraud controls: maker-checker, cool-off after bank detail change, alerts for shared accounts or devices.
- Secrets in AWS Secrets Manager; least-privilege IAM; dependency, secret and image scanning in CI.
- Follow OWASP ASVS. Independent penetration test before launch.

## 9. Legal and compliance engineering

| Area | Engineering requirement |
|---|---|
| DPDP Act and Rules (main duties from 13 May 2027) | Notice, consent records, rights requests, retention jobs, breach runbook, processor contracts |
| CERT-In directions | Incident reporting within 6 hours; keep logs 180 days in India |
| Aadhaar | Offline verification with consent; register with UIDAI where required (OVSE); no full number or unmasked copy stored |
| Labour codes | Effective-dated rules per state, registers, wage slips, retention periods |
| Payments | Licensed providers only; no pooling of funds without authorisation |

## 10. Performance, reliability and operations

| Target | Value |
|---|---|
| API p95 | under 400 ms reads, 800 ms writes |
| Availability | 99.9% monthly |
| Sync | 99% of punches processed within 60 s of upload |
| Payroll | 1,00,000 workers in under 30 minutes |
| Proof auto-check | under 2 minutes |
| RPO / RTO | 5 minutes / 2 hours within region |

Starting production size (adjust after load tests): 2 to 6 API tasks (1 vCPU, 2 GB), 2 workers, 1 to 2 AI tasks, PostgreSQL Multi-AZ (4 vCPU, 16 GB), Redis with failover, connection pooling.

Scale in this order: indexes and query fixes → caching of dashboards and pre-aggregated site/day tables → more API and worker tasks → read replica for reports → partition archiving → split out a module only if measured.

Backups: point-in-time recovery, cross-region copy, **monthly restore drill**. Define the cross-region recovery targets separately. Alerts: error rate, latency, queue age, replication lag, failed webhooks, overdue wages, review backlog. Write runbooks for each.

Environments: local (Docker Compose), staging (synthetic data), production. Deploy: CI checks → build → migrate (expand then contract) → rolling deploy → smoke test → automatic rollback. Feature flags for risky changes.

## 11. Mobile and accessibility
Low-end Android first, small download, works on poor networks, app update gate, WCAG 2.2 AA on web, icons plus audio for labourers. All strings in `packages/i18n` (en, te, hi first).

## 12. Testing

| Type | Must cover |
|---|---|
| Unit (property-based for money) | Wage engine, rounding, caps, skill thresholds, state machines |
| Integration (real Postgres) | Constraints, RLS for every role, idempotency, concurrency |
| Contract | API schemas, provider webhooks |
| End to end | Onboard → attend → payroll → pay → verify → confirm |
| AI evaluation | Real-looking forged proofs, blurry images, local languages, injected text |
| Load | Morning punch burst, month-end payroll, dashboards |
| Security | Access-control tests, file upload attacks, OTP abuse |

Golden payroll fixtures are reviewed by a payroll expert. Include the worked example in `CLAUDE.md` §5.7 (net ₹14,167.00).

## 13. Coding conventions
Strict TypeScript, no `any`; ESLint and Prettier; Ruff and mypy for Python; kebab-case files; `snake_case` in SQL; typed domain errors; Conventional Commits; short-lived branches; pull request review; decisions recorded in `docs/adr/`.

## 14. Commands (create these in Phase 0)

```bash
pnpm install
docker compose -f infra/docker/compose.yml up -d
pnpm db:migrate && pnpm db:seed
pnpm dev
pnpm check
pnpm test:e2e
```

## 15. Roadmap

Rough estimate for 4 to 5 developers plus part-time design, QA and compliance help. A smaller or part-time team will take much longer.

| Phase | Weeks | Deliverables | Exit gate |
|---|---|---|---|
| 0 Discovery and base | 3 | Visit sites, confirm rules, wireframes, repo, CI, auth, RLS | Role tests pass |
| 1 Core and attendance | 8 | Workers, contractors, projects, onboarding, basic assessment, offline attendance | One-site pilot for 2 weeks |
| 2 Money | 8 | Wage engine, payslips, invoices, proofs, manual review, disputes, grievances | One month in parallel with existing payroll, differences explained |
| 3 Automation and reach | 6 | Proof agent, payout integration, WhatsApp/IVR, gate pass, safety, registers | Zero false accepts on test set; security test fixed |
| 4 Scale and insight | 5 | Load tests, analytics, training, ERP link, disaster drill | Targets in §10 met |

Total about 30 weeks. Ship Phase 2 with **manual** proof review first; add the agent after collecting real examples.
