<<<<<<< HEAD
# MedBridge

MedBridge is a synthetic-data prototype based on the supplied MedBridge project proposal and individual requirements report. The repository follows the requested React/Vite frontend, Express/TypeScript API, PostgreSQL migration/seed, and API-documentation structure.

## Project layout

```text
frontend/       React + TypeScript + Vite workspaces and UI
backend/        Node.js + Express + TypeScript REST API
database/       PostgreSQL schema migration and synthetic catalogue seed
docs/           API documentation
```

## Run locally

Requirements: Node.js 20.19+ (Node.js 22+ recommended), npm, and PostgreSQL 16 for applying the database schema.

1. In `backend`, copy `.env.example` to `.env`, then install and start:

   ```powershell
   cd backend
   Copy-Item .env.example .env
   npm install
   npm run dev
   ```

2. In another terminal, start the frontend:

   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

3. Open `http://localhost:5173`. Vite proxies `/api` requests to `http://127.0.0.1:5000`.

If Vite prints `http proxy error` with `ECONNREFUSED`, the frontend cannot reach the backend. Keep both development servers running in separate terminals. Start or restart the API from the `backend` folder with `npm run dev`, then check `http://localhost:5000/api/health` for `"database":"connected"`. The frontend proxy targets `127.0.0.1:5000`.

The migration can be applied to a local PostgreSQL database with:

```powershell
psql "$env:DATABASE_URL" -f database/migrations/001_initial_schema.sql
psql "$env:DATABASE_URL" -f database/seed/demo.sql
```

The frontend facility directory and appointment workflow use REST endpoints backed by local PostgreSQL. Appointment create, list, reschedule, cancellation and status changes persist in the database. Other role workflows still use browser demo state. API details are in [docs/api-documentation/README.md](./docs/api-documentation/README.md).

The prototype includes:

- Facility search, appointment creation/rescheduling/cancellation and slot-conflict checks.
- Patient, encounter, referral, specimen custody, lab verification and release workflows.
- FEFO dispensing safeguards and hard-blocked excursion batches.
- Replenishment, courier hand-off, complaint, user-administration and append-only demo audit flows.
- Explicit mock advisory panels and district snapshot export.
- 30-second API-health polling and 10-second/30-second operational refresh indicators in the UI.

## Included workflows and source coverage

- Public facility discovery, synthetic patient registration, appointments and queue tokens.
- Clinic worklist, encounter capture and closed-loop referrals.
- Opaque specimen references, custody transitions, result drafts, two-step verification and report release.
- Prescription dispensing with FEFO selection and cold-chain excursion locking.
- Batch/expiry inventory, restock requests, temperature logging, courier hand-offs and proof of delivery.
- Demo user administration, complaints, audit activity and synthetic JSON export.
- Clearly labelled mock advisory views.
- Expandable library covering the supplied proposal and requirements report: functional and non-functional requirements, business rules, stakeholder analysis, status transitions, data entities, existing-solution findings, workstreams, proposal sections, schedule, budget, deliverables, risks, evaluation, future phases and references.

## Safety and implementation limits

All records are synthetic. Do not enter real patient names, identifiers, clinical information, credentials, or confidential facility data. The prototype is not a medical device and must not be used for diagnosis, prescribing, clinical triage or treatment.

This is not production-ready security: the demo UI stores workflow data in browser local storage; the API does not authenticate users or enforce server-side RBAC/consent; and the API's sample state is in memory. PostgreSQL ACID workflows, tamper-resistant audit, real QR scanning, facility SOP validation, local regulatory review, live sensors and external integrations remain future implementation work. UI visibility is not an access-control boundary.
=======
# Med_Bridge
hi hello 
>>>>>>> 06cc589cf9967294a73b2a36f5ea3af2e8e3a442
