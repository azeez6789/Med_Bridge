CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS facilities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  facility_type TEXT NOT NULL,
  region TEXT NOT NULL,
  services JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS patients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  public_reference TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  birth_date DATE,
  preferred_language TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS consent_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID NOT NULL REFERENCES patients(id),
  purpose TEXT NOT NULL,
  scope JSONB NOT NULL DEFAULT '[]'::jsonb,
  status TEXT NOT NULL CHECK (status IN ('active', 'withdrawn', 'expired')),
  recorded_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  withdrawn_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID NOT NULL REFERENCES patients(id),
  facility_id UUID NOT NULL REFERENCES facilities(id),
  service TEXT NOT NULL,
  scheduled_at TIMESTAMPTZ NOT NULL,
  queue_token TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('requested', 'confirmed', 'checked_in', 'completed', 'cancelled', 'no_show')),
  cancellation_reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE SEQUENCE IF NOT EXISTS appointment_queue_token_seq START 1;

SELECT setval(
  'appointment_queue_token_seq',
  COALESCE(
    (SELECT MAX(substring(queue_token FROM '^D-([0-9]+)$')::BIGINT)
     FROM appointments
     WHERE queue_token ~ '^D-[0-9]+$'),
    1
  ),
  EXISTS (SELECT 1 FROM appointments WHERE queue_token ~ '^D-[0-9]+$')
);

CREATE TABLE IF NOT EXISTS encounters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID NOT NULL REFERENCES patients(id),
  facility_id UUID NOT NULL REFERENCES facilities(id),
  clinician_reference TEXT NOT NULL,
  summary TEXT NOT NULL,
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS referrals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID NOT NULL REFERENCES patients(id),
  encounter_id UUID REFERENCES encounters(id),
  destination_facility_id UUID NOT NULL REFERENCES facilities(id),
  purpose TEXT NOT NULL,
  opaque_token UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
  status TEXT NOT NULL CHECK (status IN ('issued', 'accepted', 'completed', 'expired')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS lab_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID NOT NULL REFERENCES patients(id),
  requesting_facility_id UUID NOT NULL REFERENCES facilities(id),
  test_code TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('ordered', 'collected', 'in_transit', 'received', 'accepted', 'rejected', 'processing', 'completed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS specimens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lab_request_id UUID NOT NULL REFERENCES lab_requests(id),
  specimen_type TEXT NOT NULL,
  opaque_token UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
  status TEXT NOT NULL CHECK (status IN ('ordered', 'collected', 'in_transit', 'received', 'accepted', 'rejected', 'processing', 'completed')),
  rejection_reason TEXT,
  collected_at TIMESTAMPTZ,
  received_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS specimen_custody_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  specimen_id UUID NOT NULL REFERENCES specimens(id),
  event_type TEXT NOT NULL,
  actor_reference TEXT NOT NULL,
  condition_note TEXT,
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS diagnostic_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lab_request_id UUID NOT NULL REFERENCES lab_requests(id),
  version INTEGER NOT NULL DEFAULT 1,
  result_payload JSONB NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('draft', 'verified', 'released', 'amended')),
  verifier_one TEXT,
  verifier_two TEXT,
  released_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (lab_request_id, version)
);

CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  strength TEXT,
  storage_band TEXT NOT NULL CHECK (storage_band IN ('ambient', '2-8c', 'minus-20c')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS inventory_batches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id),
  facility_id UUID NOT NULL REFERENCES facilities(id),
  batch_code TEXT NOT NULL,
  expiry_date DATE NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity >= 0),
  temperature_c NUMERIC(5, 2),
  quarantine_status TEXT NOT NULL DEFAULT 'clear' CHECK (quarantine_status IN ('clear', 'excursion', 'recalled', 'damaged')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (product_id, facility_id, batch_code)
);

CREATE TABLE IF NOT EXISTS stock_movements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_id UUID NOT NULL REFERENCES inventory_batches(id),
  movement_type TEXT NOT NULL CHECK (movement_type IN ('receipt', 'dispense', 'transfer_out', 'transfer_in', 'adjustment', 'quarantine')),
  quantity_delta INTEGER NOT NULL,
  reason TEXT NOT NULL,
  actor_reference TEXT NOT NULL,
  idempotency_key TEXT UNIQUE,
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS prescriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID NOT NULL REFERENCES patients(id),
  prescriber_reference TEXT NOT NULL,
  opaque_token UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
  status TEXT NOT NULL CHECK (status IN ('issued', 'partially_dispensed', 'dispensed', 'cancelled', 'on_hold')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS prescription_lines (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  prescription_id UUID NOT NULL REFERENCES prescriptions(id),
  product_id UUID NOT NULL REFERENCES products(id),
  instructions TEXT NOT NULL,
  quantity_prescribed INTEGER NOT NULL CHECK (quantity_prescribed > 0),
  quantity_dispensed INTEGER NOT NULL DEFAULT 0 CHECK (quantity_dispensed >= 0 AND quantity_dispensed <= quantity_prescribed)
);

CREATE TABLE IF NOT EXISTS dispensing_allocations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  prescription_line_id UUID NOT NULL REFERENCES prescription_lines(id),
  batch_id UUID NOT NULL REFERENCES inventory_batches(id),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  pharmacist_reference TEXT NOT NULL,
  dispensed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS stock_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  facility_id UUID NOT NULL REFERENCES facilities(id),
  status TEXT NOT NULL CHECK (status IN ('draft', 'submitted', 'under_review', 'approved', 'rejected', 'partially_fulfilled', 'fulfilled')),
  decision_actor TEXT,
  decision_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS shipments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  origin_facility_id UUID NOT NULL REFERENCES facilities(id),
  destination_facility_id UUID NOT NULL REFERENCES facilities(id),
  courier_reference TEXT,
  status TEXT NOT NULL CHECK (status IN ('prepared', 'dispatched', 'in_transit', 'delivered', 'failed', 'returned')),
  proof_of_delivery TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS shipment_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shipment_id UUID NOT NULL REFERENCES shipments(id),
  event_type TEXT NOT NULL,
  actor_reference TEXT NOT NULL,
  condition_note TEXT,
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  display_name TEXT NOT NULL,
  role_code TEXT NOT NULL,
  facility_id UUID REFERENCES facilities(id),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS complaints (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  facility_id UUID REFERENCES facilities(id),
  subject TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('open', 'in_review', 'resolved', 'closed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS audit_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_reference TEXT NOT NULL,
  action TEXT NOT NULL,
  target_type TEXT NOT NULL,
  target_reference TEXT NOT NULL,
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_appointments_facility_time ON appointments (facility_id, scheduled_at);
CREATE UNIQUE INDEX IF NOT EXISTS idx_appointments_active_slot
  ON appointments (facility_id, scheduled_at)
  WHERE status NOT IN ('cancelled', 'no_show');
CREATE INDEX IF NOT EXISTS idx_inventory_fefo ON inventory_batches (product_id, facility_id, expiry_date)
  WHERE quantity > 0 AND quarantine_status = 'clear';
CREATE INDEX IF NOT EXISTS idx_specimens_status ON specimens (status, received_at);

CREATE OR REPLACE FUNCTION prevent_audit_event_mutation()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  RAISE EXCEPTION 'audit_events is append-only';
END;
$$;

DROP TRIGGER IF EXISTS audit_events_append_only ON audit_events;
CREATE TRIGGER audit_events_append_only
  BEFORE UPDATE OR DELETE ON audit_events
  FOR EACH ROW EXECUTE FUNCTION prevent_audit_event_mutation();
