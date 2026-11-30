# ShramSetu

Construction labour attendance, wages and payment proofs. Product intent is in `CLAUDE.md`. How to build is in `AGENTS.md`.

This repository currently ships **the web frontend only**, with synthetic demo data. There is no API, database or mobile app yet. The UI does not grant real access.

## Run the web app

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) and sign in by choosing a role.

```bash
pnpm check
```

## Layout

```
apps/web          Next.js 16 dashboards (admin, HR, finance, PM, supervisor, contractor, labourer, auditor, assessor)
packages/contracts  Roles, enums, integer-paise money helpers
packages/i18n       en / hi / te strings
```
