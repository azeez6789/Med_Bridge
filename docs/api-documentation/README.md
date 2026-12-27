# MedBridge REST API (prototype)

Base URL: `http://localhost:5000/api`

The API uses PostgreSQL for facility discovery and appointment persistence. The local `medbridge` database contains synthetic catalogue seed data. The frontend loads facility and appointment records from these endpoints; other role workflows remain browser-local demo state. There is no authentication or server-enforced RBAC in this phase; do not use real patient, credential, or facility data.

## Health

`GET /health`

Returns the service state, PostgreSQL connection status, and server timestamp.

## Facility discovery

`GET /facilities?q={text}`

Optional case-insensitive search across facility name, type, region and services. Responses include only synthetic public-directory fields and aggregate availability.

## Appointments

`GET /appointments`

Returns persistent appointments, including patient and facility display fields.

`POST /appointments`

Request JSON:

```json
{
  "patientId": "PT-DEMO-01",
  "patientName": "Synthetic Demo Patient",
  "facilityId": "FAC-KAD-01",
  "service": "General consultation",
  "date": "2026-12-27",
  "time": "09:30"
}
```

Creates a `Requested` appointment and queue reference. The server validates fields, verifies the facility exists, stores the synthetic patient reference, writes an audit event, and rejects a duplicate facility/date/time with `409 Conflict`.

`PATCH /appointments/{id}`

Reschedules an active appointment using `{"date":"2030-03-15","time":"14:30","reason":"Synthetic demo reason"}` or advances its status, for example `{"status":"Confirmed"}`. Cancellation requires both `{"status":"Cancelled","cancellationReason":"Synthetic demo reason"}`. Invalid status transitions, duplicate time slots and missing appointments return `409` or `404` as appropriate. Changes and reasons are stored in the append-only audit table.

All appointment timestamps are interpreted in the `Asia/Colombo` time zone. Authentication, authorization, consent enforcement and capacity scheduling are not implemented; use synthetic data only.

Errors use JSON `{ "error": "..." }`. Validation errors may include a `details` field.

## Database

Apply `database/migrations/001_initial_schema.sql` to a PostgreSQL 16 database before using the schema. `database/seed/demo.sql` seeds public facility and product catalogues only.

