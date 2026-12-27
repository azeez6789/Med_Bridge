INSERT INTO facilities (code, name, facility_type, region, services) VALUES
  ('FAC-KAD-01', 'Kaduwela Primary Clinic', 'Primary clinic', 'Kaduwela · Colombo District', '["General consultation", "Triage", "Lab collection"]'),
  ('FAC-MAL-01', 'Malabe Community Clinic', 'Community clinic', 'Malabe · Colombo District', '["Follow-up", "General consultation"]'),
  ('FAC-BIY-01', 'Biyagama Regional Clinic', 'Regional clinic', 'Biyagama · Gampaha District', '["General consultation", "Specialist referral"]'),
  ('FAC-LAB-01', 'Central Diagnostic Lab', 'Diagnostic laboratory', 'Colombo · Central region', '["Blood panels", "Specimen intake"]'),
  ('FAC-PHM-01', 'Kaduwela Community Pharmacy', 'Community pharmacy', 'Kaduwela · Colombo District', '["Prescription dispensing", "Medicine lookup"]')
ON CONFLICT (code) DO NOTHING;

INSERT INTO products (product_code, name, strength, storage_band) VALUES
  ('DEMO-AMOX-500', 'Amoxicillin', '500 mg', 'ambient'),
  ('DEMO-ORS', 'Oral rehydration salts', 'Demo pack', 'ambient'),
  ('DEMO-INSULIN', 'Insulin · demo item', 'Demo item', '2-8c'),
  ('DEMO-VACCINE', 'Vaccine · demo item', 'Demo item', 'minus-20c')
ON CONFLICT (product_code) DO NOTHING;

-- Demo accounts and synthetic patients are intentionally omitted from the shared seed.
-- Add only clearly synthetic records in an isolated local environment.
