"use strict";

const STORAGE_KEY = "medbridge-demo-v1";
const now = new Date();
const iso = (offsetDays = 0) => {
  const date = new Date(now);
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().slice(0, 10);
};

const seedData = {
  patients: [
    { id: "PT-2048", name: "Nimali Perera", age: 34, facility: "Kaduwela Primary Clinic", language: "Sinhala", consent: "Clinic + Lab", created: "Today" },
    { id: "PT-2051", name: "Ruwan Silva", age: 58, facility: "Malabe Community Clinic", language: "Tamil", consent: "Clinic only", created: "Today" },
    { id: "PT-2072", name: "Sahan Fernando", age: 22, facility: "Kaduwela Primary Clinic", language: "English", consent: "Clinic + Lab", created: "Yesterday" },
    { id: "PT-2094", name: "Iresha Jayawardena", age: 46, facility: "Biyagama Regional Clinic", language: "Sinhala", consent: "Clinic + Lab", created: "Yesterday" }
  ],
  appointments: [
    { id: "APT-7812", patient: "Nimali Perera", patientId: "PT-2048", facility: "Kaduwela Primary Clinic", service: "General consultation", time: "09:30", status: "Confirmed", token: "A-014" },
    { id: "APT-7815", patient: "Ruwan Silva", patientId: "PT-2051", facility: "Malabe Community Clinic", service: "Follow-up", time: "10:00", status: "Checked-in", token: "B-008" },
    { id: "APT-7819", patient: "Sahan Fernando", patientId: "PT-2072", facility: "Kaduwela Primary Clinic", service: "Lab review", time: "10:30", status: "Requested", token: "A-016" },
    { id: "APT-7821", patient: "Iresha Jayawardena", patientId: "PT-2094", facility: "Biyagama Regional Clinic", service: "General consultation", time: "11:00", status: "Confirmed", token: "C-005" }
  ],
  referrals: [
    { id: "REF-4102", patient: "Nimali Perera", destination: "Biyagama Cardiology Unit", reason: "Specialist review", status: "Accepted", date: iso() },
    { id: "REF-4105", patient: "Ruwan Silva", destination: "Malabe Eye Clinic", reason: "Consultation", status: "Issued", date: iso() },
    { id: "REF-4097", patient: "Iresha Jayawardena", destination: "Regional Medical Clinic", reason: "Follow-up", status: "Completed", date: iso(-2) }
  ],
  specimens: [
    { id: "SP-88204", patient: "Nimali Perera", test: "Full blood count", collected: "08:42", status: "In transit", location: "Courier · Route 02", critical: false, result: "", verifier1: false, verifier2: false, ack: false },
    { id: "SP-88211", patient: "Ruwan Silva", test: "Fasting glucose", collected: "09:05", status: "Received", location: "Central Diagnostic Lab", critical: false, result: "", verifier1: false, verifier2: false, ack: false },
    { id: "SP-88192", patient: "Iresha Jayawardena", test: "Lipid profile", collected: "Yesterday", status: "Processing", location: "Bench 04", critical: false, result: "", verifier1: false, verifier2: false, ack: false },
    { id: "SP-88173", patient: "Sahan Fernando", test: "Full blood count", collected: "Yesterday", status: "Released", location: "Patient portal", critical: true, result: "Demo result · review by clinician", verifier1: true, verifier2: true, ack: true }
  ],
  prescriptions: [
    { id: "RX-6007", patient: "Nimali Perera", medicine: "Amoxicillin 500 mg", quantity: 12, dispensed: 0, instructions: "As prescribed by clinician", status: "Issued", qr: "MB-RX-opaque-6007" },
    { id: "RX-6012", patient: "Ruwan Silva", medicine: "Oral rehydration salts", quantity: 4, dispensed: 2, instructions: "As prescribed by clinician", status: "Partially dispensed", qr: "MB-RX-opaque-6012" },
    { id: "RX-6018", patient: "Iresha Jayawardena", medicine: "Insulin · demo item", quantity: 1, dispensed: 0, instructions: "Cold-chain item · verify batch", status: "On hold", qr: "MB-RX-opaque-6018" }
  ],
  batches: [
    { id: "BT-4408", medicine: "Amoxicillin 500 mg", facility: "Kaduwela Community Pharmacy", qty: 42, expiry: iso(110), temp: "Ambient", range: "Ambient", locked: false, reason: "" },
    { id: "BT-4402", medicine: "Amoxicillin 500 mg", facility: "Kaduwela Community Pharmacy", qty: 28, expiry: iso(72), temp: "Ambient", range: "Ambient", locked: false, reason: "" },
    { id: "BT-5110", medicine: "Oral rehydration salts", facility: "Malabe Community Pharmacy", qty: 68, expiry: iso(290), temp: "Ambient", range: "Ambient", locked: false, reason: "" },
    { id: "BT-7120", medicine: "Insulin · demo item", facility: "Malabe Community Pharmacy", qty: 9, expiry: iso(120), temp: "9.4°C", range: "2–8°C", locked: true, reason: "Excursion > 8°C — Locked" },
    { id: "BT-7134", medicine: "Insulin · demo item", facility: "Malabe Community Pharmacy", qty: 15, expiry: iso(150), temp: "5.2°C", range: "2–8°C", locked: false, reason: "" },
    { id: "BT-9051", medicine: "Vaccine · demo item", facility: "Regional Medical Warehouse", qty: 36, expiry: iso(84), temp: "−20°C", range: "−20°C", locked: false, reason: "" }
  ],
  requests: [
    { id: "REQ-3007", facility: "Kaduwela Community Pharmacy", lines: "Amoxicillin 500 mg × 24", status: "Under review", created: iso() },
    { id: "REQ-3001", facility: "Malabe Community Clinic", lines: "Oral rehydration salts × 30", status: "Approved", created: iso(-1) },
    { id: "REQ-2997", facility: "Biyagama Regional Clinic", lines: "Gloves · size M × 100", status: "Partially fulfilled", created: iso(-2) }
  ],
  deliveries: [
    { id: "SHP-1720", route: "Route 02 · North", courier: "K. Perera", origin: "Regional Medical Warehouse", destination: "Kaduwela Community Pharmacy", cargo: "Medicine · ambient", band: "Ambient", status: "In transit", proof: "", condition: "Carrier sealed" },
    { id: "SHP-1723", route: "Route 03 · East", courier: "M. Nadarajah", origin: "Kaduwela Primary Clinic", destination: "Central Diagnostic Lab", cargo: "Specimen · controlled", band: "2–8°C", status: "Picked up", proof: "", condition: "2–8°C carrier" },
    { id: "SHP-1715", route: "Route 01 · Central", courier: "S. Fernando", origin: "Regional Medical Warehouse", destination: "Malabe Community Clinic", cargo: "Vaccine · cold-chain", band: "2–8°C", status: "Delivered", proof: "POD-DEMO-1715", condition: "Received · 5.1°C" }
  ],
  users: [
    { id: "USR-011", name: "Dr. A. Jayasinghe", role: "Clinician", facility: "Kaduwela Primary Clinic", status: "Active" },
    { id: "USR-014", name: "N. Gunasekara", role: "Lab verifier", facility: "Central Diagnostic Lab", status: "Active" },
    { id: "USR-021", name: "R. Senanayake", role: "Pharmacist", facility: "Kaduwela Community Pharmacy", status: "Active" },
    { id: "USR-035", name: "M. Nadarajah", role: "Courier", facility: "Regional Network", status: "Active" }
  ],
  complaints: [
    { id: "CMP-1021", subject: "Appointment wait time query", facility: "Kaduwela Primary Clinic", status: "Open", date: iso() },
    { id: "CMP-1013", subject: "Delivery receipt clarification", facility: "Malabe Community Clinic", status: "In review", date: iso(-1) }
  ],
  audit: [
    { id: "AUD-9108", actor: "N. Gunasekara · Lab verifier", action: "Viewed specimen record", target: "SP-88173", time: "09:24" },
    { id: "AUD-9107", actor: "K. Perera · Courier", action: "Recorded specimen pickup", target: "SP-88204", time: "09:12" },
    { id: "AUD-9106", actor: "R. Senanayake · Pharmacist", action: "Reviewed prescription", target: "RX-6007", time: "08:58" },
    { id: "AUD-9105", actor: "Dr. A. Jayasinghe · Clinician", action: "Viewed consented encounter", target: "PT-2048", time: "08:47" }
  ],
  facilitySearch: "",
  bannerDismissed: false,
  updatedAt: new Date().toISOString()
};

const navItems = [
  { id: "overview", label: "Overview", icon: "⌂" },
  { id: "patients", label: "Patient services", icon: "♙", count: "04" },
  { id: "clinic", label: "Clinic & referrals", icon: "✚", count: "03" },
  { id: "laboratory", label: "Diagnostic laboratory", icon: "⚗", count: "04" },
  { id: "pharmacy", label: "Pharmacy dispensing", icon: "▣", count: "03" },
  { id: "warehouse", label: "Warehouse & cold-chain", icon: "▤", count: "06" },
  { id: "courier", label: "Courier logistics", icon: "➤", count: "03" },
  { id: "governance", label: "Regional governance", icon: "◈" },
  { id: "advisory", label: "Advisory intelligence", icon: "✧" },
  { id: "library", label: "Project & requirements", icon: "▧" }
];

const functionalRequirements = [
  ["FR-01", "Patient portal", "Patient", "Must", "Search participating facilities by name, service and location.", "Search returns matches with service and location fields."],
  ["FR-02", "Appointment booking", "Patient / receptionist", "Must", "Create, view, reschedule and cancel appointment requests against configured availability.", "Unique reference and status; conflicting resource/time bookings are rejected."],
  ["FR-03", "Queue management", "Reception / nurse", "Must", "Issue a queue token and show its operational status to authorised users.", "Token transitions record actor and timestamp."],
  ["FR-04", "Patient registration", "Reception", "Must", "Create and search patient records and warn about likely duplicates.", "Matching identifier/contact search shows possible duplicates before creation."],
  ["FR-05", "Consultation and referral", "Clinician", "Must", "Record structured consultation summary, test request, prescription and referral.", "Encounter links patient, clinician and date; required fields are validated."],
  ["FR-06", "Lab request and specimen", "Clinician / lab", "Must", "Track specimen collection, receipt, acceptance/rejection and processing.", "Unique specimen ID; rejection requires reason; custody events are timestamped."],
  ["FR-07", "Result verification and release", "Lab verifier", "Must", "Support draft, verified and released result states with restricted access.", "Only an authorised verifier releases a result; verifier and release time are retained."],
  ["FR-08", "Critical result acknowledgement", "Lab / authorised clinician", "Should", "Flag configured critical-result records and record alert delivery and acknowledgement.", "Authorised roles see test alert; acknowledgement records actor and time."],
  ["FR-09", "Prescription and dispensing", "Clinician / pharmacist", "Must", "Review prescriptions; record partial/full dispensing and unavailable items.", "Dispensing links prescription/product; quantity cannot exceed balance without authorised override."],
  ["FR-10", "Batch and expiry inventory", "Pharmacist / store officer", "Must", "Track product stock by facility, location, batch, expiry and quantity.", "Expired or quarantined batch cannot be selected; stock movements update balance."],
  ["FR-11", "Replenishment request", "Pharmacy / warehouse", "Should", "Submit stock requests and let authorised warehouse staff approve, reject or fulfil them.", "Request retains status, line items, quantities, decision actor and time."],
  ["FR-12", "Courier tracking", "Courier / receiver", "Should", "Record dispatch, custody hand-offs, delivery attempt and proof of receipt.", "Hand-off records sender, receiver, time and condition; failed delivery needs a reason."],
  ["FR-13", "User and role administration", "Administrator", "Must", "Create/deactivate users and assign roles and facility scope.", "Out-of-scope access is blocked; changes are audited."],
  ["FR-14", "Audit and complaint management", "Administrator", "Must", "Record significant access/changes and track logged complaints.", "Audit includes actor, action, record reference and time; complaint status is trackable."],
  ["FR-15", "Operational dashboards", "Regional admin", "Should", "Show synthetic queue, pending lab, stock, near-expiry and delivery indicators.", "Totals reconcile with synthetic records and selected date range."],
  ["FR-16", "Advisory insights", "Authorised manager", "Could", "Generate clearly labelled advisory summaries from synthetic operational data.", "Every output states advisory/mock data, input period and no clinical decision." ]
];

const nonFunctionalRequirements = [
  ["NFR-01", "Security", "Protected screens and API operations require authentication; role and facility permissions are checked server-side on every protected request."],
  ["NFR-02", "Privacy", "Public pages expose only approved facility/service/availability information. Clinical data and reports are private by default."],
  ["NFR-03", "Auditability", "Create, update, release, dispense, stock movement, permission and custody actions record user, time, action and target."],
  ["NFR-04", "Performance", "95% of common list/search requests complete within 3 seconds on the agreed prototype dataset and environment."],
  ["NFR-05", "Usability", "Core tasks have clear labels, validation and status indicators; perform representative task-based usability checks."],
  ["NFR-06", "Accessibility", "Forms have programmatic labels, keyboard controls, visible focus and sufficient contrast; target WCAG 2.2 AA where practical."],
  ["NFR-07", "Reliability", "Show explicit save errors; never show success until the server confirms persistence."],
  ["NFR-08", "Data integrity", "Use unique IDs, foreign keys, validated quantities and controlled status transitions; prevent negative stock balances."],
  ["NFR-09", "Maintainability", "Separate UI, API/controller, business service and persistence; document API contracts and test critical workflows."],
  ["NFR-10", "Language / locale", "Display date/time clearly in configured local time zone; validate Sinhala, Tamil and English needs before translation."]
];

const businessRules = [
  ["BR-01", "Patient identity", "Use a unique internal ID. Review likely duplicates before creation; never merge records automatically."],
  ["BR-02", "Consent and access", "Record purpose, scope, date/time, status and withdrawal. Restrict reports to patient and explicitly authorised care roles under validated policy."],
  ["BR-03", "Appointment", "Booking references patient, facility, service, slot and status; prevent double-booking the configured resource/time."],
  ["BR-04", "Specimen custody", "Every specimen event records ID, type, actor, time and optional condition/notes. No processing before receipt and acceptance."],
  ["BR-05", "Result lifecycle", "Draft before verification; authorised lab roles verify/release. Post-release corrections preserve original version and reason."],
  ["BR-06", "Prescription", "Record prescriber, patient, date, product, instructions and quantity. The system does not generate clinical prescriptions."],
  ["BR-07", "Inventory", "Track item, batch, location, quantity and expiry. Expired, recalled, damaged or excursion stock is blocked pending authorised disposition."],
  ["BR-08", "FEFO", "Suggest earliest-expiry valid batch where product rules permit. An override requires reason and audit."],
  ["BR-09", "Transfer", "Change stock location/ownership only after dispatch and receipt; discrepancies use an adjustment workflow."],
  ["BR-10", "AI advisory", "Label synthetic advisory output; show source period; no diagnosis or treatment instructions; require human review."]
];

const stakeholders = [
  ["Patient / caregiver", "Find facilities, request appointments, view queue, access released reports, manage consent and check medicine availability.", "Uncertainty, repeat forms and difficulty obtaining results; wants understandable status and privacy."],
  ["Reception / registration", "Register and identify patients; manage appointments, arrival and queue tokens.", "Duplicate records and incomplete details; wants fast search and duplicate warnings."],
  ["Nurse / triage", "Record arrival and basic observations; route under clinic-approved procedures.", "Missing hand-off information and unclear order; wants clear, timestamped worklists."],
  ["Clinician / doctor", "Review available history; document consultations; order tests; issue prescriptions and referrals.", "Fragmented reports; wants reliable attributable records."],
  ["Laboratory staff", "Receive requests; collect/accept/reject samples; track custody, process, verify and release reports.", "Unlabelled/delayed samples and unclear ownership; wants traceability."],
  ["Pharmacist / dispenser", "Validate prescription; check stock, batch, expiry and storage; dispense and record shortages.", "Inaccurate stock and near-expiry waste; wants safe batch-level handling."],
  ["Warehouse / inventory", "Receive, store, reserve, pick, pack, dispatch and transfer batches; record adjustments.", "Unclear stock by location/batch; wants auditable movements."],
  ["Courier / logistics", "Accept consignments; scan hand-offs; record route milestones, proof and exceptions.", "Disputed hand-offs and missed deliveries; wants simple custody records."],
  ["Facility / regional administrator", "Manage facilities, users, roles, catalogues, complaints, audit and regional reports.", "Inconsistent reports and excessive permissions; wants governance."],
  ["System administrator", "Configure access, reference data, backups, availability and security.", "Account misuse/configuration drift; wants controlled administration."]
];

const workstreams = [
  ["01", "Public Health Portal & Identity", "PUB-01–09, AUTH-01–10", "M01–M05", "5", "18"],
  ["02", "Patient Services & Digital Health Wallet", "PAT-01–17", "M06–M10", "5", "17"],
  ["03", "Clinic Triage, Consultations & Referrals", "CLN-01–22", "M11–M16", "6", "22"],
  ["04", "Diagnostic Lab & Specimen Tracking", "LAB-01–18", "M17–M21", "5", "18"],
  ["05", "Pharmacy Dispensing & Prescription Verification", "PHM-01–12", "M22–M25", "4", "12"],
  ["06", "Medical Warehouse, Cold-Chain & QR Traceability", "INV-01–13", "M26–M29", "4", "13"],
  ["07", "Cold-Chain Courier Logistics & AI Frontend", "LOG-01–10, AI-01–08", "M30–M34", "5", "18"],
  ["08", "Regional Health Admin, Privacy, Audit & QA", "ADM-01–15, Infra", "M35–M40", "6", "15"]
];

const projectSections = [
  {
    title: "1. Introduction & problem statement",
    summary: "Why a connected regional network is proposed.",
    html: `<p>Regional and semi-urban care can cross rural outpatient clinics, specialist centres, central diagnostic laboratories, community pharmacies and regional warehouses. MedBridge is proposed as a shared digital workflow with controlled information exchange, rather than a set of isolated systems.</p><p><b>Problem:</b> paper referrals and prescriptions can be lost; patients may repeat tests or travel for unavailable medicine; manual stock records can miss FEFO rotation, cold-chain excursions and local shortages. A directory or standalone clinic CRUD tool cannot coordinate appointments, referrals, specimen custody, dispensing, courier hand-offs and audit in one flow.</p><p><b>Objective:</b> deliver a demonstrable, role-based coordination prototype for the complete clinic-to-lab-to-pharmacy journey within the stated project period and zero-cash baseline.</p><p><b>Evidence note:</b> the requirements report is preliminary and evidence-informed. No interviews, site observations or real patient records were used. Proposed workflows require local validation.</p>`
  },
  {
    title: "2. Scope, workspaces & safety boundaries",
    summary: "Eight coordinated role workspaces and Phase 1 limitations.",
    html: `<p>The eight workspaces are Public & Identity; Patient; Clinic Staff; Diagnostic Lab; Pharmacist; Warehouse Manager; Cold-Chain Courier; and Regional Admin. Capabilities span facility discovery, appointment/queue, consent, encounters, e-referrals, lab custody and dual-step report sign-off, QR prescriptions, FEFO dispensing, 2–8°C / −20°C logs, courier routes and receipts, master data, complaints, audit, exports and advisory summaries.</p><p>The proposal identifies 133 responsive screens: 123 operational and 10 advisory AI UI views. Screen/workstream ownership is listed below. The Phase 1 demo uses synthetic data. AI is advisory only; it does not diagnose, prescribe, determine urgency autonomously or change clinical/stock decisions. No live clinical hardware, sensors, paid SMS/SMTP, WebSockets, blockchain or heavy container orchestration are in scope. Password recovery is administrator-verified single-use reset tokens.</p><p>It is an operational coordination demonstration, not a certified medical device. No real patient or confidential facility data should be entered.</p>`
  },
  {
    title: "3. Intelligent features & practical value",
    summary: "Ten deterministic advisory views and traceability principles.",
    html: `<ul><li><b>Demand and queue outlook:</b> seven-day essential-medicine demand and triage-load forecasts from deterministic mock fixtures.</li><li><b>Symptom clusters and duplicate-test alerts:</b> synthetic regional patterns and explainable recent-test matching; clinicians retain authority.</li><li><b>FEFO and expiry redistribution:</b> deterministic ranking of valid lots; exclude quarantined/compromised batches; coordinators decide transfers.</li><li><b>Courier routing:</b> manual multi-stop route sequencing with Ambient, 2–8°C and −20°C carrier capacity checks.</li><li><b>Opaque QR, consent and audit:</b> QR tokens reveal no patient text; cross-clinic views are consent-scoped; significant views and changes are audited.</li></ul><p>The proposal labels the ten advisory views AI-01–08, CLN-22 and LAB-18. Every component displays a “MOCK DATA” / advisory label, source period and limitations. Advisory widgets cannot alter clinical orders, stock allocation or safety locks.</p>`
  },
  {
    title: "4. Technology & UI architecture",
    summary: "Proposed stack, design tokens and system-level constraints.",
    html: `<p><b>Design:</b> Figma shared components. <b>Frontend:</b> React, TypeScript, Vite, Tailwind. <b>API:</b> Node.js, Express, Zod and REST. <b>Database:</b> PostgreSQL 16 with SQL migrations and ACID transactions. <b>Security:</b> JWT, bcrypt, RBAC and Node crypto. <b>Maps/charts:</b> Leaflet, OpenStreetMap and Recharts. QR tokens are opaque identifiers. Polling: 10 seconds for triage/referrals/cold-chain alerts; 30 seconds for warehouse/pharmacy stock. QA: Git, GitHub, Postman and Vitest. Target local ports are 5173/5000/5432; optional free-tier hosting only.</p><p><b>Visual tokens:</b> forest #0F2E2A, emerald #059669, amber #D97706, mint #F3F8F6, white surfaces, body #1E3A34, border #D1E0DA; green/safe #15803D, warning #92400E, critical #B91C1C. Plus Jakarta Sans headings, Inter body, 8 px spacing grid and 8–12 px card radii. Status meaning must use text/icons, not color alone; maintain WCAG AA contrast.</p><p>This deliverable is a front-end local demo; it does not implement the proposal’s production server-side RBAC, PostgreSQL ACID controls, API contracts, cryptographic QR or deployment stack.</p>`
  },
  {
    title: "5. Main use case: patient-to-pharmacy journey",
    summary: "A complete coordinated care path.",
    html: `<ol><li>Patient finds an open clinic and books a slot; submits a pre-visit note.</li><li>Triage staff record observations and route the patient; clinician reviews consented history and documents an encounter.</li><li>Clinician issues a closed-loop specialist referral, lab request and QR e-prescription.</li><li>Specimen gets an opaque QR label; custody events track clinic pickup to central lab intake.</li><li>Lab staff process results; two authorised verification steps precede release. Critical alerts are acknowledged by authorised clinical users.</li><li>Patient views the released report and presents the QR prescription at a pharmacy.</li><li>Pharmacist selects a valid earliest-expiring batch; excursion-locked stock is blocked. Stock needs route to warehouse and courier fulfilment.</li><li>Each hand-off, decision and exception has an actor, time and linked record reference; follow-up closes the loop.</li></ol>`
  },
  {
    title: "6. Core data model",
    summary: "Proposed entities and their links.",
    html: `<ul><li><b>Patient:</b> ID, name, minimum necessary demographics/contact, preferred language and consent references; links to appointments, encounters, tests, reports and prescriptions.</li><li><b>Facility/service:</b> ID, name/type, region, services, hours, status; owns users, queues, inventory locations and capacity.</li><li><b>Appointment/queue:</b> patient, facility, service, slot, token, status and timestamps.</li><li><b>Encounter/referral:</b> patient, clinician, time, note, test/prescription and referral destination/lifecycle.</li><li><b>Lab request/specimen/report:</b> tests, specimen identity/type, collection/custody, values/units, verifier, release and version history.</li><li><b>Medicine/batch/movement:</b> product, strength/form, lot, expiry, location, quantity, event and reason.</li><li><b>Prescription/dispensing:</b> prescriber, instructions, ordered/dispensed quantity, batch and pharmacist.</li><li><b>Shipment/custody:</b> origin/destination, consignment, courier, event/time, condition and proof.</li><li><b>User/role/audit/complaint:</b> scope, action, record reference and complaint state. Supporting tables include practitioner approvals, temperature logs, courier runs, subsidy/co-pay idempotency ledgers and retired catalog history.</li></ul>`
  },
  {
    title: "7. Clinical & supply integrity",
    summary: "Transactional safeguards and status transitions.",
    html: `<p>Prescription QR scans should atomically lock the prescription, select the earliest-expiring compliant stock in the required storage band and prevent concurrent overselling/double dispensing. Excursion batches are blocked at database validation, not just visually. Result release is hidden until dual-step sign-off. Idempotency keys protect retries against duplicate deductions or simulated charges.</p><p><b>Appointment:</b> Requested → Confirmed → Checked-in → Completed; or Cancelled / No-show. <b>Specimen:</b> Ordered → Collected → In transit → Received → Accepted / Rejected → Processing → Completed. <b>Report:</b> Draft → Verified → Released; amendments preserve versions. <b>Prescription:</b> Issued → Partially dispensed → Dispensed; or Cancelled / On hold. <b>Stock request:</b> Draft → Submitted → Under review → Approved / Rejected → Partially fulfilled / Fulfilled. <b>Delivery:</b> Prepared → Dispatched → In transit → Delivered; or Failed / Returned.</p><p>Rejection requires a reason. Handoffs capture sender/receiver, time, condition and proof. Stock adjustments and released-report corrections retain history.</p>`
  },
  {
    title: "8. Feasibility & constraints",
    summary: "Technical, operational, economic and implementation context.",
    html: `<p><b>Technical:</b> a common JS/TS stack, SQL migrations and REST polling reduce setup complexity; typed mock AI adapters isolate future ML. <b>Operational:</b> workspaces mirror familiar roles and use labels, QR reconciliation and explicit safety alerts. <b>Economic:</b> LKR 0 additional cash target using open-source tools, existing hardware and contributed effort. Production hosting, SMS, live IoT and managed services require a separate budget.</p><p>There are 40 contributors (M01–M40) across eight vertical-slice teams, with shared contracts frozen before implementation and M40 coordinating integrations/CI. Phase 1 has manual temperature logs, synthetic AI fixtures, no offline-first queue, no national integration and no live sensors. Partner systems and local SOPs must be validated before promising interoperability.</p>`
  },
  {
    title: "9. Project plan & timeline",
    summary: "Four phases from 21 December 2026 through 3 February 2027.",
    html: `<div class="timeline">${[
      ["21 Dec 2026–01 Jan 2027", "UI design & contracts · 2 weeks", "Lock scope, RBAC matrix, PostgreSQL schema, REST/Zod contracts, design tokens, Figma views and AI mock contracts."],
      ["04–15 Jan 2027", "Development · 2 weeks", "Integrate authentication/RBAC, discovery, booking, clinic/referrals, specimen QR, FEFO dispensing, excursion locks, courier handoffs, audit and mock AI."],
      ["18–22 Jan 2027", "Testing · 1 week", "Postman/Vitest, RBAC isolation, concurrent dispensing, polling/offline retry, usability and prioritised defect list."],
      ["25 Jan–03 Feb 2027", "Redevelopment & UAT · 8 working days", "Resolve defects, rerun regression, pass end-to-end clinic-to-lab-to-pharmacy UAT and deliver verified package."]
    ].map(row => `<div class="timeline-row"><div class="timeline-date">${row[0]}</div><div class="timeline-copy"><b>${row[1]}</b><small>${row[2]}</small></div></div>`).join("")}</div><p style="margin-top:10px">Contract freeze target is 01 Jan; integrated build target is 15 Jan. Monday–Friday work is assumed. Defer Phase 2–4 work rather than displace testing.</p>`
  },
  {
    title: "10. Budget & resource plan",
    summary: "Zero-cash baseline and assumptions.",
    html: `<p><b>Total cash budget: LKR 0.</b> Use existing Figma access, contributed work by 40 members, GitHub/Postman/Vitest, React/TypeScript/Vite/Tailwind, Node/Express, local PostgreSQL 16, open-source mapping/QR tools, deterministic mock fixtures and existing laptops/connectivity.</p><p>No external consultancy, paid SMS/SMTP, hardware purchases or paid API are planned. If a library/service adds fees, substitute a local/open-source option. Paid hosting, IoT probes and national registry integration are out of scope.</p>`
  },
  {
    title: "11. Deliverables & risk management",
    summary: "Planned outputs and mitigations.",
    html: `<div class="timeline">${[
      ["01 Jan 2027", "Architecture & UI design pack", "Reviewed Figma views, design tokens, RBAC matrix, schema and REST contracts."],
      ["15 Jan 2027", "Integrated prototype", "Connected clinical, QR lab, FEFO, excursion lock, courier, audit and mock AI flows."],
      ["22 Jan 2027", "Testing report", "Postman/Vitest results, RBAC/concurrency/polling checks and defect list."],
      ["03 Feb 2027", "Corrected final system", "Fixes, regression evidence, local setup guide and verified end-to-end demonstration."]
    ].map(row => `<div class="timeline-row"><div class="timeline-date">${row[0]}</div><div class="timeline-copy"><b>${row[1]}</b><small>${row[2]}</small></div></div>`).join("")}</div><div class="risk-grid section-spacer">${[
      ["40-member merge conflicts", "Vertical-slice ownership, contract freeze and PR/CI gates."],
      ["Scope creep", "Lock MVP by 01 Jan; defer ML, IoT and FHIR extensions."],
      ["Concurrent dispensing races", "PostgreSQL ACID row/batch and prescription locks plus idempotency."],
      ["Cold-chain safety bypass", "Hard-lock excursions at API/SQL layer; pair status color with text."],
      ["RBAC/privacy leakage", "Server-side permission guards, consent checks and public data masking."],
      ["Mock AI misinterpretation", "Prominent MOCK DATA banners; no operational or clinical write actions."]
    ].map(row => `<div class="risk-item"><strong>${row[0]}</strong><span>${row[1]}</span></div>`).join("")}</div><p style="margin-top:10px">Unresolved RBAC, FEFO or QR reconciliation defects must be reported before sign-off.</p>`
  },
  {
    title: "12. Evaluation, outcomes & future potential",
    summary: "Acceptance evidence, expected benefits and later phases.",
    html: `<ul><li><b>RBAC/privacy:</b> unauthorised and cross-clinic non-consented reads fail; public maps mask exact private addresses.</li><li><b>FEFO/safety:</b> earliest valid lots selected; expired/excursion batches blocked; concurrent requests never double dispense.</li><li><b>QR custody:</b> specimen pickup, receipt, dual-step sign-off and pharmacy dispense reconcile.</li><li><b>End-to-end:</b> patient → clinic → lab → pharmacy runs on local hardware with zero additional cash cost.</li><li><b>Polling/resilience:</b> 10/30-second refresh, last-updated time and clear retry state.</li><li><b>Advisory:</b> all 10 views use labelled fixtures and cannot override people or locks.</li></ul><p>Expected benefits include clearer queue visibility, released digital reports, nearby medicine lookup, fewer lost referrals and sample mix-ups, FEFO rotation and regional stock visibility. Quantified improvements need later field pilots. Phase 2: Python/FastAPI modelling; Phase 3: BLE/LoRaWAN sensors and offline-first PWA; Phase 4: HL7 FHIR R4 and national e-health ID interoperability, subject to approval.</p>`
  },
  {
    title: "13. References & key terms",
    summary: "Standards and product sources cited by the documents.",
    html: `<ul><li><a href="https://iris.who.int/bitstream/handle/10665/44665/9789241548274_eng.pdf" target="_blank" rel="noreferrer">WHO Laboratory Quality Management System handbook (2011)</a> — specimen management, transport, validation and critical-result communication.</li><li><a href="https://openlmis.org/product/features/" target="_blank" rel="noreferrer">OpenLMIS features</a> — logistics, lot-level inventory, FEFO, fulfilment and proof of delivery.</li><li><a href="https://www.gs1ca.org/pharmacy/roadmap/" target="_blank" rel="noreferrer">GS1 Canada Pharmacy Roadmap</a> — product, batch/lot and expiry barcode data.</li><li><a href="https://dhis2.org/tracker/" target="_blank" rel="noreferrer">DHIS2 Tracker</a> and <a href="https://dhis2.org/integration/" target="_blank" rel="noreferrer">integration</a> — individual records and exchange patterns.</li><li><a href="https://hl7.org/fhir/overview.html" target="_blank" rel="noreferrer">HL7 FHIR overview</a> — healthcare information exchange framework.</li><li><a href="https://www.who.int/publications/i/item/9789241550505" target="_blank" rel="noreferrer">WHO digital interventions guideline (2019)</a> — evaluate benefit, harm, feasibility and equity.</li><li><a href="https://healthit.gov/interoperability/investments/fhir/" target="_blank" rel="noreferrer">US ONC FHIR overview</a>.</li><li><a href="https://react.dev/" target="_blank" rel="noreferrer">React</a>, <a href="https://nodejs.org/en/about" target="_blank" rel="noreferrer">Node.js</a>, <a href="https://www.postgresql.org/about/" target="_blank" rel="noreferrer">PostgreSQL</a>, <a href="https://www.omg.org/spec/UML/2.5.1" target="_blank" rel="noreferrer">UML 2.5.1</a>.</li></ul><p><b>FEFO:</b> First-Expired-First-Out. <b>Excursion lock:</b> block stock exposed outside its approved storage band. <b>Closed-loop referral:</b> track Issued, Accepted, Completed, Expired. <b>Opaque QR:</b> token linked to a record without exposing patient text. <b>RBAC:</b> role-based access scoped by role, facility and consent. <b>Append-only audit:</b> chronological, non-editable event history. <b>Idempotency key:</b> prevents duplicate effects when a request retries.</p>`
  },
  {
    title: "Proposal cover, abstract & source count note",
    summary: "Project identity, promised outcomes, period and the source’s inconsistent team total.",
    html: `<p><b>Project title:</b> Regional Clinic, Diagnostic Lab & Essential Medicine Coordination Network (MedBridge). The proposal describes a role-based full-stack platform connecting rural outpatient clinics, diagnostic laboratories, community pharmacies, medical warehouses and cold-chain couriers through traceable shared workflows.</p><p><b>Abstract commitments:</b> concurrent delivery in eight autonomous workstreams; 133 responsive frontend screens (123 core operational and 10 advisory AI UI views); least-privilege RBAC and shared REST contracts; closed-loop specialist e-referrals; opaque QR specimen and e-prescription custody; FEFO batch dispensing; 2–8°C excursion locks; PostgreSQL ACID transactions; append-only audit logs; typed, labelled mock-data AI without automated diagnosis or pharmacist-lock overrides.</p><p><b>Cover metadata:</b> project period 21 December 2026–03 February 2027; target total project budget LKR 0. <b>Count discrepancy in the source:</b> the cover text says “405 team members,” but the abstract, body, workstream allocations, schedule and conclusion repeatedly say 40 contributors, M01–M40. The implementation uses the repeated 40-person / M01–M40 plan; the cover discrepancy is preserved here for confirmation rather than silently corrected.</p><p>The proposal’s Table of Contents lists sections 1–13. Each chapter and the proposal’s supplemental role, stack, budget, schedule, risk, evaluation and terminology details are represented in this library.</p>`
  },
  {
    title: "Full role workspace capability matrix",
    summary: "Detailed responsibilities assigned to all eight participant workspaces.",
    html: `<div class="table-wrap"><table class="reference-table"><thead><tr><th>Workspace / role</th><th>Capabilities described in the proposal</th><th>Key protection / hand-off</th></tr></thead><tbody>${[
      ["Public & Identity", "Browse clinic, lab and pharmacy maps/availability; view preventive advisories and helplines; register, authenticate and manage consent.", "Only approved public service and aggregate availability fields; mask private addresses and patient data."],
      ["Patient", "Book visits, track waiting queues, submit pre-visit symptom notes, see referrals and verified released reports, use QR health passes, view pharmacy holds.", "Patient access is authenticated; reports are released only after verification and governed by consent."],
      ["Clinic Staff", "Triage and route under approved procedures, record consented consultations, author QR prescriptions, order tests with duplicate alerts and manage referrals.", "No autonomous diagnosis/treatment; clinical authority remains with staff."],
      ["Diagnostic Lab", "Intake requisitions, generate opaque specimen QR labels, track courier custody, enter panels, flag critical results and obtain dual-step pathologist sign-off.", "Specimen custody is attributable; report stays hidden from patient until required sign-off."],
      ["Pharmacist", "Scan e-prescription QR; enforce FEFO batch selection; block expired/excursion stock; log dosage counselling; request replenishment.", "Eligible batch validation and quarantine locks are enforced before dispensing."],
      ["Warehouse Manager", "Manage SKU catalogues; record batch/expiry intake; reserve stock; log 2–8°C / −20°C conditions; trace QR provenance.", "Stock is facility/location/batch scoped; movements and adjustments are auditable."],
      ["Cold-Chain Courier", "View assigned multi-stop Leaflet routes, check insulated-carrier thermal capacity, scan pickup/delivery and reconcile hand-offs.", "Capture actor, time, condition and proof; Ambient, 2–8°C and −20°C compartments."],
      ["Regional Admin", "Approve staff/facilities, manage catalogues and RBAC matrices, resolve complaints, inspect audit history and export district reports.", "Least-privilege access, masked public views and append-only audit evidence."]
    ].map(row => `<tr>${row.map(col => `<td>${escapeHtml(col)}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p><b>Supporting delivery workstreams:</b> each contributor’s vertical slice includes reviewed Figma screens, React + TypeScript views, Express REST endpoints, SQL migrations and Postman/Vitest evidence. Eight teams own IDs and member ranges in the workstream table above.</p>`
  },
  {
    title: "Technical selection rationale & exact design tokens",
    summary: "Technology-by-layer, local runtime conventions and UI safety standards.",
    html: `<div class="table-wrap"><table class="reference-table"><thead><tr><th>Layer</th><th>Selected technology</th><th>Purpose / rationale stated in proposal</th></tr></thead><tbody>${[
      ["Design", "Figma", "Shared component library, responsive clinic/mobile frames and consistent tokens."],
      ["Frontend", "React, TypeScript, Vite, Tailwind CSS", "Static typing across eight parallel teams, fast builds and reusable role portals."],
      ["Backend", "Node.js, Express.js, Zod, REST APIs", "Unified JS/TS workflow, schema validation and modular routes by team."],
      ["Database", "PostgreSQL 16; SQL migrations", "ACID transactions for FEFO locks, referrals and append-only audit records."],
      ["Security", "JWT, bcrypt, RBAC, Node crypto", "Role/facility authorisation, password hashing and administrator-issued single-use reset tokens."],
      ["Maps & charts", "Leaflet, OpenStreetMap, Recharts", "Facility discovery, multi-stop courier routes and cold-chain/demand charts."],
      ["Traceability", "QR generation / scanning libraries", "Opaque references for specimens, prescriptions, referrals and warehouse batches."],
      ["Updates", "Fetch + periodic REST polling", "Firewall-friendly 10-second and 30-second refresh without WebSocket infrastructure."],
      ["QA & workflow", "Git, GitHub, Postman, Vitest", "Protected branches, PR reviews, contract regression, unit and integration checks."],
      ["Deployment", "Local Node + PostgreSQL; optional Vercel/Render free tier", "Zero-cash local ports 5173/5000/5432 with optional demo hosting."],
      ["AI boundary", "Typed TypeScript contracts + mock JSON", "Isolate deterministic Phase 1 fixtures and allow a later Python/FastAPI service."]
    ].map(row => `<tr>${row.map(col => `<td>${escapeHtml(col)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
    <div class="table-wrap section-spacer"><table class="reference-table"><thead><tr><th>Design token</th><th>HEX</th><th>Use</th></tr></thead><tbody>${[
      ["Deep forest", "#0F2E2A", "Navigation, headers, primary headings."],
      ["Clinical emerald", "#059669", "Clinical workflows, progress and primary actions."],
      ["Warm amber", "#D97706", "Brand accents, highlights and header/footer divider rules."],
      ["Mint canvas", "#F3F8F6", "Page and workspace canvas."],
      ["Surface", "#FFFFFF", "Cards, forms, tables and modals."],
      ["Body text", "#1E3A34", "Readable copy and table content."],
      ["Border", "#D1E0DA", "Dividers, table lines and input borders."],
      ["Success / safe", "#15803D", "Verified specimens, in-range cold-chain and stocked."],
      ["Warning / hold", "#92400E", "Near-expiry, pending verification and low stock."],
      ["Critical / alert", "#B91C1C", "Excursion, critical lab result and stockout."]
    ].map(row => `<tr>${row.map(col => `<td>${escapeHtml(col)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
    <p><b>Local conventions:</b> React 5173, Express 5000 and PostgreSQL 5432. Commit <code>.env.example</code> and package lockfiles, not credentials or patient seed scripts. Plus Jakarta Sans headings, Inter body, 8 px spacing grid, 8–12 px card radii and WCAG AA contrast. Never communicate status using color alone: pair color with text/icon; keep dosage units and age/ID banners prominent.</p>`
  },
  {
    title: "Use-case, model & sequence diagram descriptions",
    summary: "Text descriptions of Figures 1–4 and the relational workflow represented in them.",
    html: `<p><b>Figure 1 — proposed logical architecture:</b> public/patient and role workspaces connect through shared REST contracts and a server-enforced access model to the application, PostgreSQL records and advisory/mock-data adapter. The proposal names the architecture; the pasted text does not include a renderable image asset.</p><p><b>Figure 2 — operational use cases:</b> UML actors are outside the system boundary; their discovery, booking, consultation, referral, specimen, dispensing, warehouse, courier and regional administration actions are inside it. Actors span public/patient, clinic staff, lab, pharmacist, warehouse, courier and regional admin.</p><p><b>Figure 3 — core domain classes:</b> a patient has one or more encounters; an encounter can produce specimens/diagnostic requests and prescriptions. Prescriptions link through StockAllocation to medicine batches, preserving lot, expiry and cold-chain compliance at reservation/dispense time. Supporting relations include facilities, practitioner approvals, inter-clinic referrals, temperature logs, courier runs, simulated subsidy/co-pay ledgers, complaints and audit events, while preserving referential integrity and retired catalogue history.</p><p><b>Figure 4 — sequence:</b> clinical diagnostic order → opaque specimen QR → clinic collection → courier pickup and custody → lab intake/processing → result entry → two pathologist sign-offs → controlled release/notification → prescription QR scan → atomic FEFO batch allocation and dispense → shipment/custody reconciliation. Dashed diagram arrows are asynchronous confirmations or validation replies.</p><p><b>Sequence integrity:</b> lock prescription and candidate batch inside one transaction; require the correct storage band and earliest valid expiry; reject any active excursion lock. Idempotency keys protect simulated subsidy/co-pay ledger entries and stock deduction from retry duplication.</p>`
  },
  {
    title: "Detailed schedule, dependencies & deliverables",
    summary: "Phase gates, week-level scope, M40 schedule control and due-date evidence.",
    html: `<div class="table-wrap"><table class="reference-table"><thead><tr><th>Phase / dates</th><th>Scope and completion evidence</th></tr></thead><tbody>${[
      ["UI design & contracts · 21 Dec 2026–01 Jan 2027 · 2 weeks", "Lock scope, RBAC matrix, database schema, REST/Zod contracts, all 133 Figma screens, design tokens and mock-AI contracts."],
      ["Development · 04–15 Jan 2027 · 2 weeks", "Week 1 (04–08 Jan): JWT/RBAC, public Leaflet maps, patient booking, clinic triage/referrals, specimen QR intake, warehouse catalogue/lot intake. Week 2 (11–15 Jan): FEFO dispensing, 2–8°C quarantine, courier multi-stop QR hand-offs, admin audit/exports and 10 mock AI views. Integrated build due 15 Jan."],
      ["Testing · 18–22 Jan 2027 · 1 week", "Postman contracts, Vitest, cross-patient RBAC isolation, concurrent dispensing race tests, 10s/30s polling resilience, usability checks and prioritised defect list."],
      ["Redevelopment & UAT · 25 Jan–03 Feb 2027 · 8 working days", "Resolve defects prioritising RBAC, FEFO and QR reconciliation; rerun regression; pass end-to-end clinic-to-lab-to-pharmacy UAT; deliver final package on 03 Feb."]
    ].map(row => `<tr>${row.map(col => `<td>${escapeHtml(col)}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p><b>Schedule assumptions:</b> Monday–Friday work; no weekend work. All shared TypeScript contracts, foreign keys and route contracts freeze by 01 Jan. M40 enforces branch protection, PR review and CI; Phase 2–4 requests are deferred rather than displacing testing/defect correction.</p>
    <div class="section-title"><div><h3>Planned deliverables and evidence</h3></div></div><div class="table-wrap"><table class="reference-table"><thead><tr><th>Due</th><th>Deliverable</th><th>Contents</th></tr></thead><tbody>${[
      ["01 Jan 2027", "Architecture & UI design pack", "Reviewed 133-view Figma pack, shared tokens, RBAC matrix, PostgreSQL schema and REST contracts."],
      ["15 Jan 2027", "Integrated prototype", "Connected clinical journey, lab QR, FEFO dispense, excursion locks, courier hand-offs, admin audit and mock AI."],
      ["22 Jan 2027", "Testing report", "Postman/Vitest results, RBAC/concurrency/polling checks and prioritised defects."],
      ["03 Feb 2027", "Corrected final system", "Defect fixes, regression evidence, local setup guide and verified end-to-end demonstration."]
    ].map(row => `<tr>${row.map(col => `<td>${escapeHtml(col)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
  },
  {
    title: "Itemised zero-cash budget & resource plan",
    summary: "The proposal’s budget is LKR 0 across design, build, tools, hosting and contingency.",
    html: `<div class="table-wrap"><table class="reference-table"><thead><tr><th>Budget item</th><th>Provision</th><th>Cost (LKR)</th></tr></thead><tbody>${[
      ["UI design", "Existing free-tier Figma access, shared library/tokens.", "0"],
      ["Development work", "Contributed effort from 40 members; no salaries charged.", "0"],
      ["QA & testing", "Contributed effort using GitHub, Postman collections and Vitest.", "0"],
      ["Frontend & backend", "Local React, TypeScript, Vite, Tailwind, Node.js, Express and Zod.", "0"],
      ["Database & storage", "Local PostgreSQL 16 and SQL migrations on existing devices.", "0"],
      ["Maps & QR tooling", "Leaflet, OpenStreetMap tiles, Recharts and open-source QR packages.", "0"],
      ["AI & sample data", "Typed contracts and deterministic mock JSON; no paid AI API.", "0"],
      ["Deployment & hosting", "Local ports 5173/5000/5432; optional free-tier Vercel/Render.", "0"],
      ["Hardware", "Existing team laptops/workstations; no new purchases.", "0"],
      ["Internet & utilities", "Existing campus/personal connectivity, no project charge.", "0"],
      ["Documentation & backup", "Digital specifications, Git and local backups; no printing.", "0"],
      ["Cash contingency", "No additional cash provision.", "0"],
      ["TOTAL", "No funding requested.", "0"]
    ].map(row => `<tr>${row.map(col => `<td>${escapeHtml(col)}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p><b>Required resources:</b> contributor laptops able to run Node and PostgreSQL 16; connectivity for GitHub/Figma; open-source mapping tiles; synthetic clinical and inventory fixtures. No consultancy, paid SMS/SMTP or container cluster. Any fee-bearing dependency must be replaced with a free/local alternative. Paid cloud, fridge probes and national registry work are outside Phase 1; production hosting, SMS, live IoT and managed cloud need a separate budget.</p>`
  },
  {
    title: "Full risk register & acceptance evidence",
    summary: "Source risk-response pairs and measurable prototype sign-off areas.",
    html: `<div class="table-wrap"><table class="reference-table"><thead><tr><th>Risk</th><th>Possible effect</th><th>Planned response</th></tr></thead><tbody>${[
      ["40-member merge conflicts", "Parallel changes break shared schemas, routes or UI shell.", "M01–M40 vertical-slice ownership, contracts frozen 01 Jan, M40 PR/CI gates."],
      ["Scope creep beyond 133 screens", "Core paths miss the 15 Jan integration gate.", "Lock MVP by 01 Jan; defer Phase 2–4 ML, IoT and FHIR."],
      ["Concurrent dispensing races", "Two pharmacists allocate the same FEFO batch.", "PostgreSQL ACID row/batch and prescription locks; idempotency keys."],
      ["Cold-chain safety bypass", "Compromised insulin/vaccine reaches a patient.", "Hard-lock excursion at API/SQL layer; pair status hues with explicit text."],
      ["RBAC/privacy leakage", "Unauthorised user reads another patient’s clinical note.", "Server-side RBAC, field-level consent checks, masked public maps."],
      ["Mock AI misinterpretation", "Users mistake fixtures for live clinical advice.", "Visible MOCK DATA banners; prevent widgets from changing clinical orders or stock."]
    ].map(row => `<tr>${row.map(col => `<td>${escapeHtml(col)}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p>Sign-off is demonstrated behaviour against acceptance criteria, not dates alone. Any unresolved RBAC, FEFO-lock or specimen QR reconciliation defect is reported before sign-off.</p>
    <div class="table-wrap section-spacer"><table class="reference-table"><thead><tr><th>Evaluation area</th><th>Evidence of successful result</th></tr></thead><tbody>${[
      ["RBAC & privacy isolation", "Unauthorised and cross-clinic non-consented reads fail; public maps mask exact private addresses."],
      ["FEFO & excursion locking", "Earliest valid lots allocated; expired or 2–8°C excursion batches hard-blocked; concurrent requests never double dispense."],
      ["QR chain-of-custody", "Opaque lookup reconciles clinic intake, courier pickup/receipt, dual-step sign-off and pharmacy dispense."],
      ["End-to-end care flow", "Patient → clinic → lab → pharmacy runs reliably on local hardware with LKR 0 extra cash target."],
      ["Polling & offline resilience", "10/30-second polling, accurate last-updated time and clean retry behaviour when connectivity pauses."],
      ["Advisory AI transparency", "All 10 views render deterministic fixtures with demo labels and never override clinical/FEFO decisions."]
    ].map(row => `<tr>${row.map(col => `<td>${escapeHtml(col)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
  },
  {
    title: "Conclusion, proposal references & complete glossary",
    summary: "Expected benefits, staged expansion and definitions as stated in the proposal.",
    html: `<p><b>Conclusion:</b> MedBridge proposes one traceable digital backbone for regional clinics, laboratories, pharmacies, warehouses and couriers. Its core engineering value is closed-loop referrals, opaque specimen custody, transactional FEFO dispensing and 2–8°C excursion hard-locks inside a role-governed platform. It plans eight workstreams and 133 screens; design/contract, development, testing and final redevelopment gates end by 03 February 2027, with LKR 0 cash baseline.</p><p><b>Expected benefits:</b> patients gain queue visibility, released digital reports and nearby medicine lookup; clinics and labs reduce lost-paper and sample hand-off problems; pharmacies, warehouses and couriers gain batch rotation, excursion protection and organised hand-offs; coordinators gain district stockout and turnaround-time visibility. Actual wait-time and wastage improvements require later field measurement.</p><p><b>Future phases:</b> Phase 2 Python/FastAPI seasonal demand and wait-time modelling behind typed AI adapter; Phase 3 BLE/LoRaWAN refrigerator probes via webhooks and offline-first PWA for low-connectivity settings; Phase 4 HL7 FHIR R4 resources and national e-health IDs for hospital/public-health interoperability. Proceed only after Phase 1 validation.</p><ul><li>[1] React, <a href="https://react.dev/" target="_blank" rel="noreferrer">react.dev</a>, accessed Dec. 2026.</li><li>[2] Node.js, About Node.js, <a href="https://nodejs.org/en/about" target="_blank" rel="noreferrer">nodejs.org/en/about</a>, accessed Dec. 2026.</li><li>[3] PostgreSQL Global Development Group, About PostgreSQL, <a href="https://www.postgresql.org/about/" target="_blank" rel="noreferrer">postgresql.org/about</a>, accessed Dec. 2026.</li><li>[4] Object Management Group, Unified Modeling Language 2.5.1, Dec. 2017, <a href="https://www.omg.org/spec/UML/2.5.1" target="_blank" rel="noreferrer">omg.org/spec/UML/2.5.1</a>, accessed Dec. 2026.</li><li>[5] Shermi, “MedBridge: Regional Clinic, Diagnostic Lab & Essential Medicine Coordination Network — Project Idea Proposal,” Dec. 2026.</li></ul><p><b>Proposal terms:</b> <b>FEFO</b>, First-Expired-First-Out allocation of earliest valid expiry; <b>cold-chain excursion lock</b>, block dispensing/transfers after conditions leave configured 2–8°C or −20°C limits pending authorised clearance; <b>closed-loop e-referral</b>, Issued → Accepted → Completed / Expired tracking; <b>opaque QR provenance</b>, token link without patient-identifying text; <b>RBAC</b>, server-side role/facility/consent scoping; <b>append-only audit</b>, chronological record of clinical views, authentication and stock change; <b>deterministic mock fixture</b>, static typed JSON for Phase 1 advisory UI; <b>idempotency key</b>, prevents duplicate charges or stock deductions on request retry.</p>`
  }
];

const requirementSections = [
  {
    title: "Functional requirements (FR-01–FR-16)",
    summary: "Proposed role-based capabilities and testable acceptance conditions.",
    render: () => `<div class="table-wrap"><table class="reference-table"><thead><tr><th>ID / area</th><th>Actor / priority</th><th>Proposed requirement</th><th>Acceptance condition</th></tr></thead><tbody>${functionalRequirements.map(row => `<tr><td>${escapeHtml(row[0])}<span class="secondary-cell">${escapeHtml(row[1])}</span></td><td>${escapeHtml(row[2])}<span class="secondary-cell">${escapeHtml(row[3])}</span></td><td>${escapeHtml(row[4])}</td><td>${escapeHtml(row[5])}</td></tr>`).join("")}</tbody></table></div>`
  },
  {
    title: "Non-functional requirements (NFR-01–NFR-10)",
    summary: "Security, privacy, audit, usability, performance and reliability expectations.",
    render: () => `<div class="table-wrap"><table class="reference-table"><thead><tr><th>ID / quality</th><th>Proposed measurable expectation</th></tr></thead><tbody>${nonFunctionalRequirements.map(row => `<tr><td>${escapeHtml(row[0])}<span class="secondary-cell">${escapeHtml(row[1])}</span></td><td>${escapeHtml(row[2])}</td></tr>`).join("")}</tbody></table></div>`
  },
  {
    title: "Business rules (BR-01–BR-10)",
    summary: "Identity, consent, custody, dispensing, inventory and advisory safeguards.",
    render: () => `<div class="table-wrap"><table class="reference-table"><thead><tr><th>ID / rule</th><th>Proposed safeguard</th></tr></thead><tbody>${businessRules.map(row => `<tr><td>${escapeHtml(row[0])}<span class="secondary-cell">${escapeHtml(row[1])}</span></td><td>${escapeHtml(row[2])}</td></tr>`).join("")}</tbody></table></div>`
  },
  {
    title: "Stakeholder analysis",
    summary: "Responsibilities, information needs and expected outcomes.",
    render: () => `<div class="table-wrap"><table class="reference-table"><thead><tr><th>Stakeholder</th><th>Responsibilities / information needs</th><th>Pain points / expected outcome</th></tr></thead><tbody>${stakeholders.map(row => `<tr><td>${escapeHtml(row[0])}</td><td>${escapeHtml(row[1])}</td><td>${escapeHtml(row[2])}</td></tr>`).join("")}</tbody></table></div>`
  },
  {
    title: "Status models & control points",
    summary: "Suggested transitions across the coordinated journey.",
    html: `<div class="table-wrap"><table class="reference-table"><thead><tr><th>Workflow</th><th>Suggested states</th><th>Control point</th></tr></thead><tbody>${[
      ["Appointment", "Requested → Confirmed → Checked-in → Completed; Cancelled / No-show", "Only authorised staff confirm/check in; retain cancellation reason."],
      ["Specimen", "Ordered → Collected → In transit → Received → Accepted / Rejected → Processing → Completed", "Reject with reason; timestamp custody events."],
      ["Report", "Draft → Verified → Released; amendment creates version", "Verifier permission; released report not silently overwritten."],
      ["Prescription", "Issued → Partially dispensed → Dispensed; Cancelled / On hold", "Record quantity, batch and dispensing user."],
      ["Stock request", "Draft → Submitted → Under review → Approved / Rejected → Partially fulfilled / Fulfilled", "Decision and fulfilment are separate audited actions."],
      ["Delivery", "Prepared → Dispatched → In transit → Delivered; Failed / Returned", "Capture sender/receiver, time, condition and proof."]
    ].map(row => `<tr>${row.map(col => `<td>${escapeHtml(col)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
  },
  {
    title: "Core entities & data links",
    summary: "Minimum proposed records for a traceable workflow.",
    html: `<div class="table-wrap"><table class="reference-table"><thead><tr><th>Entity</th><th>Key data / relationships</th></tr></thead><tbody>${[
      ["Patient", "Internal ID, minimum demographics/contact, preferred language and consent references; links to appointments, encounters, tests, reports and prescriptions."],
      ["Facility / service", "ID, type, address/region, services, hours and status; owns users, queues, inventory locations and capacity."],
      ["Appointment / queue", "Patient, facility, service, slot, token, status and timestamps; may link to encounter."],
      ["Encounter / referral", "Patient, clinician, time, note, test order, destination and referral status; clinical access is restricted."],
      ["Lab request / specimen / report", "Request, tests, specimen type, collection/custody, result/units, verifier and release time; preserve report versions."],
      ["Medicine / batch / movement", "Product, form/strength, batch, expiry, location, quantity, movement type and reason; ledger reconciles stock."],
      ["Prescription / dispensing", "Prescriber, product/instructions, ordered and dispensed quantity, batch and pharmacist."],
      ["Shipment / custody event", "Origin/destination, consignment, courier, event, timestamp, condition and receipt evidence."],
      ["User / role / audit / complaint", "Role and facility scope, action, record reference, timestamp and complaint state; ordinary UI cannot edit audit history."]
    ].map(row => `<tr><td>${escapeHtml(row[0])}</td><td>${escapeHtml(row[1])}</td></tr>`).join("")}</tbody></table></div>`
  },
  {
    title: "Findings, implementation sequence & open questions",
    summary: "Requirements report recommendations for SRS validation.",
    html: `<p><b>Findings:</b> coordination across organisations is the central problem; every hand-off needs actor/time/reference/exception; safe stock visibility needs batch, location and expiry; lab result entry, verification and release are distinct; privacy boundaries differ by role; advisory intelligence must remain bounded and human-reviewed.</p><p><b>Recommended phases:</b> A) facility/service/user/role, synthetic patients, auth/permissions/audit; B) discovery, booking/queue, registration, encounter, tests, prescriptions, referrals; C) specimen custody, receipt/rejection, processing, verification/release/acknowledgement; D) product/batch/FEFO, dispensing, replenishment, warehouse transfer and courier; E) complaints, dashboards, audit and mock advisory; F) RBAC, data-integrity, accessibility, usability and workflow validation.</p><p><b>Validate with the team:</b></p><ul>${[
      "Which facility types and geographic region are in the first prototype?",
      "Do patients self-register, or do staff create records? Which minimum identifiers trigger duplicate review?",
      "Are appointment slots per clinician, service, room or facility?",
      "Which test/specimen types and report fields are represented?",
      "Who verifies/releases results and acknowledges critical alerts?",
      "Which medicine categories/storage bands are represented? When is FEFO mandatory?",
      "What counts as proof of delivery? What consent, retention and audit visibility rules apply?",
      "Which AI advisory uses are approved and which labels/disclaimers are required?"
    ].map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul><p><b>Recommendation:</b> validate one full appointment → consultation → lab → report → prescription → pharmacy/warehouse/courier → follow-up journey before expanding scope.</p>`
  },
  {
    title: "Existing-process risks & solution references",
    summary: "Indicative current-state patterns and what established solutions contribute.",
    html: `<p>Indicative paper/digital hand-offs include booking/arrival, clinical note and order, specimen collection/transport, lab processing/release, prescription/dispensing, and stock replenishment. These are patterns to investigate, not verified claims about a named facility.</p><div class="risk-grid">${[
      ["Patient and duplicate identity", "Missing identifiers can create duplicate or wrongly linked records."],
      ["Specimen custody", "Unlabelled/delayed samples and unrecorded conditions obscure ownership."],
      ["Results and critical alerts", "Reports can be misdirected or unacknowledged; clinical decisions stay with authorised professionals."],
      ["Batch and storage", "Stock balances without lot/expiry/temperature history can expose expired or compromised stock."],
      ["Transfer and delivery", "Unrecorded hand-offs create disputes and lost proof of receipt."],
      ["Consent / interoperability", "Unknown sharing rules and undefined partner interfaces require validation."]
    ].map(row => `<div class="risk-item"><strong>${row[0]}</strong><span>${row[1]}</span></div>`).join("")}</div><p style="margin-top:10px"><b>OpenLMIS:</b> logistics, lot stock, FEFO and delivery. <b>DHIS2:</b> individual tracking and dashboards. <b>HL7 FHIR:</b> reusable health data/API exchange. <b>WHO LQMS:</b> specimen and result quality practices. These are references, not proof of local regulatory compliance or ready-made MedBridge integration.</p>`
  }
];

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

function loadState() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return structuredClone(seedData);
  const parsed = JSON.parse(stored);
  const required = ["patients", "appointments", "referrals", "specimens", "prescriptions", "batches", "requests", "deliveries", "users", "complaints", "audit"];
  if (!required.every(key => Array.isArray(parsed[key]))) throw new Error("The saved demo data is incomplete. Use the clear demo data action to reset it.");
  return parsed;
}

let state;
let currentView = "overview";
let facilityFilter = "";
let modalPreviousFocus = null;
let appointmentSyncFailed = false;
try {
  state = loadState();
} catch (error) {
  state = structuredClone(seedData);
  window.setTimeout(() => toast(`Saved demo data could not be loaded: ${error.message}`, true), 0);
}

const nav = document.getElementById("primaryNav");
const content = document.getElementById("appContent");
const sidebar = document.getElementById("sidebar");
const modal = document.getElementById("modalBackdrop");

function commit(mutator, successMessage) {
  const next = structuredClone(state);
  try {
    mutator(next);
    next.updatedAt = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    state = next;
    render();

    if (successMessage) toast(successMessage);
    return true;
  } catch (error) {
    toast(`Not saved. ${error.message || "Browser storage is unavailable."}`, true);
    return false;
  }
}

function audit(data, actor, action, target) {
  data.audit.unshift({
    id: `AUD-${Math.floor(9109 + Math.random() * 8000)}`,
    actor,
    action,
    target,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  });
  data.audit = data.audit.slice(0, 30);
}

function toast(message, error = false) {
  const region = document.getElementById("toastRegion");
  const item = document.createElement("div");
  item.className = `toast${error ? " error" : ""}`;
  item.textContent = message;
  region.appendChild(item);
  window.setTimeout(() => item.remove(), 4200);
}

function statusClass(status) {
  const value = String(status).toLowerCase();
  if (["released", "completed", "delivered", "accepted", "active", "confirmed", "approved", "fulfilled"].includes(value)) return "status-green";
  if (["critical", "rejected", "failed", "on hold", "locked", "cancelled", "expired"].some(part => value.includes(part))) return "status-red";
  if (["requested", "issued", "in transit", "processing", "review", "partial", "picked up", "checked-in", "draft"].some(part => value.includes(part))) return "status-amber";
  if (["received", "verified", "submitted"].some(part => value.includes(part))) return "status-blue";
  return "status-gray";
}

function badge(status) {
  return `<span class="status ${statusClass(status)}">${escapeHtml(status)}</span>`;
}

function pageHeading(eyebrow, title, description, actions = "") {
  return `<div class="page-heading"><div><div class="eyebrow">${escapeHtml(eyebrow)}</div><h1>${escapeHtml(title)}</h1><p>${description}</p></div><div class="heading-actions">${actions}</div></div>`;
}

function card(title, body, options = {}) {
  return `<section class="card ${options.className || ""}"><div class="card-head"><div><h2>${title}</h2>${options.subtitle ? `<p>${options.subtitle}</p>` : ""}</div>${options.action || ""}</div>${body}</section>`;
}

function metric(label, value, note, icon) {
  return `<div class="card metric-card"><div class="metric-top"><span>${label}</span><span class="metric-icon">${icon}</span></div><div class="metric-value">${value}</div><div class="metric-foot">${note}</div></div>`;
}

function table(headers, rows, emptyMessage = "No matching records.") {
  return `<div class="table-wrap"><table><thead><tr>${headers.map(header => `<th>${header}</th>`).join("")}</tr></thead><tbody>${rows.length ? rows.join("") : `<tr><td colspan="${headers.length}"><div class="empty-state">${emptyMessage}</div></td></tr>`}</tbody></table></div>`;
}

function patientCell(name, id) {
  return `<span class="primary-cell">${escapeHtml(name)}</span><span class="secondary-cell">${escapeHtml(id || "Synthetic patient")}</span>`;
}

function navRender() {
  nav.innerHTML = navItems.map(item => `<button class="nav-item ${currentView === item.id ? "active" : ""}" type="button" data-view="${item.id}"><span class="nav-icon">${item.icon}</span><span>${escapeHtml(item.label)}</span>${item.count ? `<span class="nav-count">${item.count}</span>` : ""}</button>`).join("");
  document.getElementById("currentSection").textContent = navItems.find(item => item.id === currentView)?.label || "Overview";
}

function renderOverview() {
  const pendingLabs = state.specimens.filter(item => !["Released", "Completed"].includes(item.status)).length;
  const locked = state.batches.filter(item => item.locked).length;
  const activeShipments = state.deliveries.filter(item => !["Delivered", "Returned", "Failed"].includes(item.status)).length;
  const checkedIn = state.appointments.filter(item => item.status === "Checked-in").length;
  const dateLabel = now.toLocaleDateString("en", {
    weekday: "long",
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).toUpperCase();
  const appointmentRows = state.appointments.slice(0, 4).map(item => `<tr><td>${patientCell(item.patient, item.patientId)}</td><td>${escapeHtml(item.facility)}</td><td>${escapeHtml(item.time)}<span class="secondary-cell">Token ${escapeHtml(item.token)}</span></td><td>${badge(item.status)}</td><td><button class="text-link" data-action="appointment-status" data-id="${item.id}">Update</button></td></tr>`);
  const activityRows = state.audit.slice(0, 4).map(item => `<div class="activity-item"><span class="activity-mark">↗</span><div class="activity-copy"><b>${escapeHtml(item.actor.split(" · ")[0])}</b> ${escapeHtml(item.action.toLowerCase())}<span class="secondary-cell">${escapeHtml(item.target)}</span></div><span class="activity-time">${escapeHtml(item.time)}</span></div>`).join("");
  return `${pageHeading(dateLabel, "Good morning, network team", "A connected view of clinic activity, diagnostic work and essential medicine movement.", `<button class="btn btn-secondary" data-action="export">⇩ Export snapshot</button><button class="btn btn-primary" data-action="new-appointment">＋ New appointment</button>`)}
    <div class="metric-grid">
      ${metric("Appointments today", state.appointments.length, `<span class="up">${checkedIn} checked in</span> · all facilities`, "▣")}
      ${metric("Lab work in progress", pendingLabs, "Across 3 diagnostic panels", "⚗")}
      ${metric("Stock items at risk", locked + 2, `<span style="color:#b06b16;font-weight:600">${locked} excursion lock</span> · 2 near expiry`, "▤")}
      ${metric("Active deliveries", activeShipments, "Custody events updating", "➤")}
    </div>
    <div class="grid-2">
      ${card("Today's care journey", `<div class="journey">${[
        ["01", "Discover", "Facilities & availability"],
        ["02", "Book", "Appointment & queue"],
        ["03", "Consult", "Triage & referral"],
        ["04", "Collect", "Specimen custody"],
        ["05", "Verify", "Lab report release"],
        ["06", "Dispense", "FEFO-safe pharmacy"],
        ["07", "Deliver", "Warehouse & courier"]
      ].map(row => `<div class="journey-step"><span class="journey-dot">${row[0]}</span><b>${row[1]}</b><small>${row[2]}</small></div>`).join("")}</div>`, { subtitle: "One shared reference through each hand-off", action: `<button class="text-link" data-view="clinic">Open workflow →</button>` })}
      ${card("Network pulse", `<div class="card-body"><div class="bar-chart">${[
        ["Appointments", Math.min(100, state.appointments.length * 18), state.appointments.length],
        ["Lab requests", Math.min(100, state.specimens.length * 22), state.specimens.length],
        ["Stock requests", Math.min(100, state.requests.length * 25), state.requests.length],
        ["Deliveries", Math.min(100, state.deliveries.length * 27), state.deliveries.length]
      ].map(row => `<div class="bar-row"><span>${row[0]}</span><div class="bar-track"><div class="bar-fill" style="width:${row[1]}%"></div></div><span class="bar-value">${row[2]}</span></div>`).join("")}</div><p class="field-hint" style="margin:12px 0 0">Synthetic operational activity · selected range: ${escapeHtml(document.getElementById("dateRange").value)}</p></div>`, { subtitle: "Activity across participating workspaces" })}
    </div>
    <div class="grid-2">
      ${card("Appointments & queue", `<div class="table-wrap">${table(["Patient", "Facility", "Time / token", "Status", "Action"], appointmentRows)}</div>`, { subtitle: "Queue states are operational, not clinical urgency scores.", action: `<button class="text-link" data-view="patients">View all →</button>` })}
      ${card("Recent network activity", `<div class="card-body"><div class="activity-list">${activityRows || `<div class="empty-state">No activity yet.</div>`}</div></div>`, { subtitle: "Timestamped hand-offs and record events", action: `<button class="text-link" data-view="governance">Audit log →</button>` })}
    </div>
    <div class="notice-card"><strong>Safety & privacy reminder</strong><p>Use minimum necessary information, respect each patient’s consent scope, and keep clinical interpretation with authorised professionals. Public facility availability never includes patient data or exact private warehouse counts.</p></div>`;
}

let facilities = [
  { name: "Kaduwela Primary Clinic", type: "Primary clinic", location: "Kaduwela · Colombo District", services: ["General consultation", "Triage", "Lab collection"], availability: "Open · 4 slots", hours: "08:00–16:00" },
  { name: "Malabe Community Clinic", type: "Community clinic", location: "Malabe · Colombo District", services: ["Follow-up", "General consultation"], availability: "Open · 6 slots", hours: "08:30–16:30" },
  { name: "Biyagama Regional Clinic", type: "Regional clinic", location: "Biyagama · Gampaha District", services: ["General consultation", "Specialist referral"], availability: "Open · 2 slots", hours: "08:00–15:00" },
  { name: "Central Diagnostic Lab", type: "Diagnostic laboratory", location: "Colombo · Central region", services: ["Blood panels", "Specimen intake"], availability: "Receiving samples", hours: "07:00–18:00" },
  { name: "Kaduwela Community Pharmacy", type: "Community pharmacy", location: "Kaduwela · Colombo District", services: ["Prescription dispensing", "Medicine lookup"], availability: "Open · availability shown in aggregate", hours: "08:00–20:00" }
];

function renderPatients() {
  const query = facilityFilter.trim().toLowerCase();
  const found = facilities.filter(item => [item.name, item.type, item.location, item.services.join(" ")].join(" ").toLowerCase().includes(query));
  const facilityCards = found.map(item => `<div class="info-card card"><div class="info-icon">${item.type.includes("Lab") ? "⚗" : item.type.includes("Pharmacy") ? "▣" : "✚"}</div><div style="display:flex;justify-content:space-between;gap:6px;align-items:flex-start"><h3>${escapeHtml(item.name)}</h3>${badge(item.availability.split(" · ")[0])}</div><p>${escapeHtml(item.type)} · ${escapeHtml(item.location)}</p><p style="margin-top:8px"><b>Services</b> · ${escapeHtml(item.services.join(", "))}</p><p style="margin-top:5px"><b>Hours</b> · ${escapeHtml(item.hours)}</p><p style="margin-top:7px;color:#0a8060">${escapeHtml(item.availability)}</p><button class="btn btn-secondary btn-small" style="margin-top:9px" data-action="book-facility" data-facility="${escapeHtml(item.name)}">Request appointment</button></div>`).join("");
  const rows = state.appointments.map(item => `<tr><td>${patientCell(item.patient, item.patientId)}</td><td>${escapeHtml(item.facility)}<span class="secondary-cell">${escapeHtml(item.service)}</span></td><td>${escapeHtml(item.time)} <span class="secondary-cell">${item.date ? escapeHtml(item.date) : "Today"} · Queue ${escapeHtml(item.token)}</span></td><td>${badge(item.status)}</td><td><div class="table-actions"><button class="btn btn-secondary btn-small" data-action="reschedule-appointment" data-id="${item.id}" ${["Cancelled", "Completed", "No-show"].includes(item.status) ? "disabled" : ""}>Reschedule</button><button class="btn btn-secondary btn-small" data-action="appointment-status" data-id="${item.id}">Next status</button><button class="btn btn-danger btn-small" data-action="cancel-appointment" data-id="${item.id}">Cancel</button></div></td></tr>`);
  return `${pageHeading("PUBLIC DISCOVERY · PATIENT WORKSPACE", "Patient services", "Facility lookup, appointment requests, queue visibility and consent-scoped access.", `<button class="btn btn-primary" data-action="new-appointment">＋ Request appointment</button>`)}
    <div class="grid-2">
      ${card("Find a participating facility", `<div class="toolbar"><div class="search-box"><span>⌕</span><input class="input" id="facilitySearch" aria-label="Search facilities" placeholder="Search name, service or location" value="${escapeHtml(facilityFilter)}"></div><span class="field-hint">Public directory shows approved services and aggregate availability only.</span></div><div class="card-body"><div class="grid-3" style="margin:0">${facilityCards || `<div class="empty-state">No facilities match that search.</div>`}</div></div>`, { subtitle: "Synthetic locations · map discovery is represented as a privacy-safe directory." })}
      ${card("Patient privacy & consent", `<div class="card-body"><div class="notice-card"><strong>Consent scope is explicit</strong><p>Cross-clinic history and reports are restricted to the patient and authorised care roles under validated policy. This demo stores synthetic consent labels only.</p></div><div class="statline section-spacer"><span>Registered synthetic patients</span><strong>${state.patients.length}</strong></div><div class="statline"><span>Consent-scoped clinic + lab</span><strong>${state.patients.filter(item => item.consent.includes("Lab")).length}</strong></div><div class="statline"><span>Possible duplicate review</span><strong>Manual · never auto-merge</strong></div><button class="btn btn-secondary btn-small section-spacer" data-action="new-patient">＋ Register synthetic patient</button></div>`, { subtitle: "Minimum necessary access" })}
    </div>
    ${card("Appointments & queue tokens", `<div class="toolbar"><div class="filters"><button class="filter-chip ${facilityFilter === "" ? "active" : ""}" data-action="reset-facility-filter">All facilities</button><span class="field-hint">Queue changes record a demo actor and timestamp in the audit feed.</span></div></div>${table(["Patient", "Facility / service", "Time / token", "Status", "Actions"], rows)}`, { subtitle: "Appointment reference, status and operational token" })}`;
}

function renderClinic() {
  const referrals = state.referrals.map(item => `<tr><td><span class="primary-cell">${escapeHtml(item.id)}</span><span class="secondary-cell">${escapeHtml(item.date)}</span></td><td>${escapeHtml(item.patient)}</td><td>${escapeHtml(item.destination)}<span class="secondary-cell">${escapeHtml(item.reason)}</span></td><td>${badge(item.status)}</td><td><button class="btn btn-secondary btn-small" data-action="referral-next" data-id="${item.id}">Advance</button></td></tr>`);
  const queue = state.appointments.filter(item => ["Checked-in", "Confirmed", "Requested"].includes(item.status)).map(item => `<tr><td><span class="primary-cell">${escapeHtml(item.token)}</span><span class="secondary-cell">${escapeHtml(item.time)}</span></td><td>${patientCell(item.patient, item.patientId)}</td><td>${escapeHtml(item.facility)}</td><td>${badge(item.status)}</td><td><button class="btn btn-secondary btn-small" data-action="appointment-status" data-id="${item.id}">Update</button></td></tr>`);
  return `${pageHeading("CLINIC STAFF · NURSE · CLINICIAN", "Clinic & referrals", "Registration, queue hand-offs, structured encounters, lab requests and closed-loop specialist referrals.", `<button class="btn btn-secondary" data-action="new-patient">＋ Register patient</button><button class="btn btn-primary" data-action="new-referral">＋ New referral</button>`)}
    <div class="metric-grid">${metric("Queue worklist", queue.length, "Tokens with active status", "♙")}${metric("Active referrals", state.referrals.filter(item => ["Issued", "Accepted"].includes(item.status)).length, "Issued → Accepted → Completed / Expired", "↗")}${metric("Synthetic patient records", state.patients.length, "Duplicate review before creating", "▣")}${metric("Consent model", "Purpose-scoped", "Cross-clinic visibility is restricted", "◈")}</div>
    <div class="grid-2">
      ${card("Clinic queue", table(["Token", "Patient", "Facility", "Status", "Action"], queue), { subtitle: "Check-in and routing states are operational only; no autonomous triage decisions." })}
      ${card("Structured encounter starter", `<div class="card-body"><div class="notice-card"><strong>Clinical authority stays with the clinician</strong><p>This prototype does not diagnose, prescribe, score urgency or generate treatment decisions. A production encounter needs validated mandatory fields, consent checks and attributable authoring.</p></div><div class="statline section-spacer"><span>Common encounter links</span><strong>Patient · clinician · time</strong></div><div class="statline"><span>Possible clinical outputs</span><strong>Test · referral · prescription</strong></div><button class="btn btn-primary btn-small section-spacer" data-action="new-encounter">＋ Record demo encounter</button></div>`, { subtitle: "Consent-scoped encounter workflow" })}
    </div>
    ${card("Closed-loop specialist referrals", table(["Referral", "Patient", "Destination / reason", "Status", "Action"], referrals), { subtitle: "Four-state lifecycle · every transition is timestamped in the audit trail." })}`;
}

function renderLaboratory() {
  const rows = state.specimens.map(item => {
    const releaseReady = item.verifier1 && item.verifier2;
    const action = item.status === "Released" ? `<span class="field-hint">Released</span>` :
      item.status === "Received" ? `<button class="btn btn-secondary btn-small" data-action="specimen-accept" data-id="${item.id}">Accept</button>` :
      item.status === "Processing" ? `<button class="btn btn-secondary btn-small" data-action="lab-result" data-id="${item.id}">Enter result</button>` :
      item.status === "Completed" ? `<button class="btn btn-secondary btn-small" data-action="verify-result" data-id="${item.id}" data-step="${item.verifier1 ? "2" : "1"}">${item.verifier1 ? "Second sign-off" : "First sign-off"}</button>${releaseReady ? ` <button class="btn btn-primary btn-small" data-action="release-result" data-id="${item.id}">Release</button>` : ""}` :
      `<button class="btn btn-secondary btn-small" data-action="specimen-next" data-id="${item.id}">Custody update</button>`;
    return `<tr><td><span class="primary-cell">${escapeHtml(item.id)}</span><span class="secondary-cell">Opaque QR token · synthetic</span></td><td>${patientCell(item.patient, "")}</td><td>${escapeHtml(item.test)}</td><td>${escapeHtml(item.collected)}</td><td>${escapeHtml(item.location)}</td><td>${badge(item.status)}</td><td>${item.critical ? `<span class="status status-red">Critical · acknowledge</span>` : `<span class="field-hint">—</span>`}</td><td><div class="table-actions">${action}${item.critical && !item.ack ? `<button class="btn btn-danger btn-small" data-action="ack-critical" data-id="${item.id}">Acknowledge</button>` : ""}</div></td></tr>`;
  });
  return `${pageHeading("DIAGNOSTIC LAB · VERIFIER", "Diagnostic laboratory", "Requisition intake, opaque specimen IDs, custody, acceptance, processing and controlled report release.", `<button class="btn btn-primary" data-action="new-specimen">＋ Create lab request</button>`)}
    <div class="metric-grid">${metric("Specimens tracked", state.specimens.length, "Each has an opaque demo reference", "⚗")}${metric("Awaiting lab action", state.specimens.filter(item => !["Released"].includes(item.status)).length, "Receipt / processing / verification", "◷")}${metric("Dual-step sign-off", state.specimens.filter(item => item.verifier1 && item.verifier2).length, "Two demo actors required", "✓")}${metric("Critical alerts", state.specimens.filter(item => item.critical && !item.ack).length, "Acknowledgement needs actor + time", "!")}</div>
    <div class="notice-card" style="margin-bottom:13px"><strong>Laboratory quality guardrail</strong><p>Specimen processing follows receipt and acceptance. Rejection needs a reason; custody events retain actor, time and condition. Critical-result thresholds require authorised governance and software records acknowledgement only—it does not decide treatment.</p></div>
    ${card("Specimen custody & result worklist", table(["Specimen / QR", "Patient", "Test", "Collected", "Current custody", "State", "Alert", "Action"], rows), { subtitle: "Draft → verified by two reviewers → released · released reports are not silently overwritten." })}`;
}

function renderPharmacy() {
  const prescriptions = state.prescriptions.map(item => {
    const balance = item.quantity - item.dispensed;
    const action = item.status === "On hold" || item.status === "Dispensed" ? `<button class="btn btn-secondary btn-small" disabled>Unavailable</button>` : `<button class="btn btn-primary btn-small" data-action="dispense" data-id="${item.id}">Dispense ${balance}</button>`;
    return `<tr><td><span class="primary-cell">${escapeHtml(item.id)}</span><span class="secondary-cell">Opaque QR · ${escapeHtml(item.qr)}</span></td><td>${escapeHtml(item.patient)}</td><td>${escapeHtml(item.medicine)}<span class="secondary-cell">${escapeHtml(item.instructions)}</span></td><td>${item.dispensed} / ${item.quantity}</td><td>${badge(item.status)}</td><td>${action}</td></tr>`;
  });
  const batches = state.batches.filter(item => item.facility.includes("Pharmacy")).map(item => `<tr><td><span class="primary-cell">${escapeHtml(item.medicine)}</span><span class="secondary-cell">${escapeHtml(item.id)} · ${escapeHtml(item.facility)}</span></td><td>${item.qty}</td><td>${escapeHtml(item.expiry)}</td><td><span class="${item.locked ? "critical-lock" : "temperature"}">${item.locked ? escapeHtml(item.reason) : `✓ ${escapeHtml(item.temp)} · ${escapeHtml(item.range)}`}</span></td><td>${badge(item.locked ? "Locked" : item.qty < 20 ? "Low stock" : "Available")}</td></tr>`);
  return `${pageHeading("PHARMACIST · DISPENSER", "Pharmacy dispensing", "QR prescription review, partial/full dispensing and batch-level stock safeguards.", `<button class="btn btn-secondary" data-view="warehouse">Request replenishment →</button>`)}
    <div class="grid-2">
      ${card("Prescription worklist", table(["Prescription / QR", "Patient", "Medicine / directions", "Dispensed", "Status", "Action"], prescriptions), { subtitle: "Demo fixture prescriptions only; the system never creates clinical prescriptions." })}
      ${card("Dispensing safety checks", `<div class="card-body"><div class="notice-card"><strong>FEFO suggestion · earliest valid expiry first</strong><p>Only valid, in-date, non-quarantined stock is eligible. A permitted override needs an authorised reason and an audit event.</p></div><div class="statline section-spacer"><span>Storage bands represented</span><strong>Ambient · 2–8°C · −20°C</strong></div><div class="statline"><span>Excursion-locked batches</span><strong style="color:var(--red)">${state.batches.filter(item => item.locked).length} · blocked</strong></div><div class="statline"><span>Quantity integrity</span><strong>No negative stock</strong></div></div>`, { subtitle: "Batch lock cannot be overridden in this demo." })}
    </div>
    ${card("Pharmacy stock by batch", table(["Product / batch / location", "Qty", "Expiry", "Storage / lock", "Availability"], batches), { subtitle: "Batch balances reconcile after each successful demo dispense." })}`;
}

function renderWarehouse() {
  const batches = state.batches.map(item => `<tr><td><span class="primary-cell">${escapeHtml(item.medicine)}</span><span class="secondary-cell">${escapeHtml(item.id)} · ${escapeHtml(item.facility)}</span></td><td>${item.qty}</td><td>${escapeHtml(item.expiry)}</td><td><span class="${item.locked ? "critical-lock" : "temperature"}">${item.locked ? escapeHtml(item.reason) : `${escapeHtml(item.temp)} · ${escapeHtml(item.range)}`}</span></td><td>${badge(item.locked ? "Quarantined" : item.qty < 20 ? "Low stock" : "Available")}</td><td><button class="btn btn-secondary btn-small" data-action="temperature" data-id="${item.id}">Log temp</button></td></tr>`);
  const requests = state.requests.map(item => `<tr><td><span class="primary-cell">${escapeHtml(item.id)}</span><span class="secondary-cell">${escapeHtml(item.created)}</span></td><td>${escapeHtml(item.facility)}</td><td>${escapeHtml(item.lines)}</td><td>${badge(item.status)}</td><td><button class="btn btn-secondary btn-small" data-action="request-next" data-id="${item.id}">Review</button></td></tr>`);
  return `${pageHeading("WAREHOUSE MANAGER · INVENTORY", "Warehouse & cold-chain", "Batch/lot intake, expiry, location, thermal logs, excursion quarantine and facility replenishment.", `<button class="btn btn-primary" data-action="new-request">＋ New restock request</button>`)}
    <div class="metric-grid">${metric("Tracked batches", state.batches.length, "Location + lot + expiry", "▤")}${metric("Quarantined", state.batches.filter(item => item.locked).length, "Hard-blocked from dispensing", "!")}${metric("Requests to review", state.requests.filter(item => ["Submitted", "Under review"].includes(item.status)).length, "Approval and fulfilment separate", "↻")}${metric("Storage bands", "3", "Ambient · 2–8°C · −20°C", "❄")}</div>
    <div class="notice-card" style="margin-bottom:13px"><strong>Cold-chain excursion lock</strong><p>Insulin and vaccine demo lots outside their configured temperature band are quarantined. Record readings and route disposition to an authorised human; this front-end demo cannot clear quarantine.</p></div>
    <div class="grid-2">
      ${card("Inventory by batch & location", table(["Product / lot / location", "Qty", "Expiry", "Temperature / disposition", "State", "Action"], batches), { subtitle: "Stock changes must reconcile through movements; no negative balances." })}
      ${card("Facility restock requests", table(["Request", "Facility", "Lines", "Status", "Action"], requests), { subtitle: "Submitted → reviewed → approved/rejected → fulfilled" })}
    </div>`;
}

function renderCourier() {
  const rows = state.deliveries.map(item => `<tr><td><span class="primary-cell">${escapeHtml(item.id)}</span><span class="secondary-cell">${escapeHtml(item.route)}</span></td><td>${escapeHtml(item.courier)}</td><td>${escapeHtml(item.origin)}<span class="secondary-cell">to ${escapeHtml(item.destination)}</span></td><td>${escapeHtml(item.cargo)}<span class="secondary-cell">Band ${escapeHtml(item.band)}</span></td><td>${badge(item.status)}</td><td>${escapeHtml(item.condition)}<span class="secondary-cell">${item.proof ? `Proof ${escapeHtml(item.proof)}` : "No proof recorded"}</span></td><td><button class="btn btn-secondary btn-small" data-action="delivery-next" data-id="${item.id}">${item.status === "Delivered" ? "View" : "Scan hand-off"}</button></td></tr>`);
  return `${pageHeading("COLD-CHAIN COURIER · RECEIVER", "Courier logistics", "Assigned consignments, manual multi-stop routing, QR custody scans, carrier thermal checks and delivery evidence.", `<button class="btn btn-primary" data-action="new-delivery">＋ Create consignment</button>`)}
    <div class="grid-2">
      ${card("Today's route · manual sequence", `<div class="card-body"><div class="advisory-banner"><span class="mock-tag">ROUTE DEMO</span><span>Route suggestions are illustrative. Dispatcher confirms carrier capacity and stop order.</span></div><div class="route-line"><span class="route-pin">1</span><div class="route-stop"><b>Regional Medical Warehouse</b><small>Pickup · Ambient and 2–8°C cargo lanes</small></div><span class="field-hint">08:15</span></div><div class="route-line"><span class="route-pin">2</span><div class="route-stop"><b>Kaduwela Primary Clinic</b><small>Specimen pickup · 2–8°C compartment checked</small></div><span class="field-hint">09:00</span></div><div class="route-line"><span class="route-pin">3</span><div class="route-stop"><b>Central Diagnostic Lab</b><small>Specimen intake · receiver acknowledgment</small></div><span class="field-hint">10:10</span></div><div class="route-line"><span class="route-pin">4</span><div class="route-stop"><b>Kaduwela Community Pharmacy</b><small>Medicine drop · delivery evidence required</small></div><span class="field-hint">11:00</span></div><p class="field-hint" style="margin:12px 0 0">Leaflet / OpenStreetMap live route display is outside this no-dependency local demo.</p></div>`, { subtitle: "Multi-stop route and SLA checkpoints" })}
      ${card("Thermal capacity & custody", `<div class="card-body"><div class="statline"><span>Ambient compartment</span><strong>Available</strong></div><div class="statline"><span>2–8°C compartment</span><strong>Capacity check required</strong></div><div class="statline"><span>−20°C compartment</span><strong>Capacity check required</strong></div><div class="statline"><span>Handoff evidence</span><strong>Sender · receiver · time · condition</strong></div><div class="notice-card section-spacer"><strong>Failed delivery requires a reason</strong><p>Do not mark delivered without a proof-of-receipt reference and recorded condition. Keep opaque QR tokens free of patient details.</p></div></div>`, { subtitle: "Manual phase 1 thermal entries" })}
    </div>
    ${card("Consignments & custody status", table(["Consignment / route", "Courier", "Origin / destination", "Cargo / band", "State", "Condition / proof", "Action"], rows), { subtitle: "Every hand-off updates a timestamped custody record." })}`;
}

function renderGovernance() {
  const users = state.users.map(item => `<tr><td><span class="primary-cell">${escapeHtml(item.name)}</span><span class="secondary-cell">${escapeHtml(item.id)}</span></td><td>${escapeHtml(item.role)}</td><td>${escapeHtml(item.facility)}</td><td>${badge(item.status)}</td><td><button class="btn btn-secondary btn-small" data-action="toggle-user" data-id="${item.id}">${item.status === "Active" ? "Deactivate" : "Activate"}</button></td></tr>`);
  const auditRows = state.audit.map(item => `<tr><td>${escapeHtml(item.time)}</td><td>${escapeHtml(item.actor)}</td><td>${escapeHtml(item.action)}</td><td>${escapeHtml(item.target)}</td><td><span class="status status-gray">Append-only demo</span></td></tr>`);
  const complaints = state.complaints.map(item => `<tr><td><span class="primary-cell">${escapeHtml(item.id)}</span><span class="secondary-cell">${escapeHtml(item.date)}</span></td><td>${escapeHtml(item.subject)}</td><td>${escapeHtml(item.facility)}</td><td>${badge(item.status)}</td><td><button class="btn btn-secondary btn-small" data-action="complaint-next" data-id="${item.id}">Update</button></td></tr>`);
  return `${pageHeading("REGIONAL ADMIN · PRIVACY · AUDIT", "Regional governance", "Facility-scoped roles, approved users, complaints, audit review and synthetic operational exports.", `<button class="btn btn-danger" data-action="reset-demo">Reset demo data</button><button class="btn btn-secondary" data-action="export">⇩ Export district snapshot</button><button class="btn btn-primary" data-action="new-user">＋ Add demo user</button>`)}
    <div class="grid-2">${card("User & role administration", table(["User", "Role", "Facility scope", "Status", "Action"], users), { subtitle: "Prototype controls only; actual role enforcement must be server-side." })}
      ${card("Governance checklist", `<div class="card-body">${[
        ["Least privilege", "Separate patient, clinical, lab, pharmacy, courier and admin visibility."],
        ["Consent review", "Purpose/scope, status, time and withdrawal are policy decisions to validate."],
        ["Audit history", "Record login, sensitive view, release, dispense, stock and custody events."],
        ["Complaints", "Track owner and state; do not expose unrelated clinical details."]
      ].map((row, i) => `<div class="activity-item"><span class="activity-mark">${["◈", "✓", "↗", "✉"][i]}</span><div class="activity-copy"><b>${row[0]}</b><span class="secondary-cell">${row[1]}</span></div></div>`).join("")}</div>`, { subtitle: "Requirements for eventual SRS sign-off" })}
    </div>
    <div class="grid-2">${card("Append-only audit review", table(["Time", "Actor", "Action", "Record reference", "Integrity"], auditRows), { subtitle: "This browser demo simulates event history; it is not tamper-proof." })}
      ${card("Complaint worklist", table(["Complaint", "Subject", "Facility", "Status", "Action"], complaints), { subtitle: "Log, assign and track operational feedback." })}
    </div>
    <div class="notice-card"><strong>Security boundary</strong><p>This local front-end has no authentication server and no server-enforced RBAC. Do not treat role labels, hidden UI or browser storage as access control. Production requires authenticated API routes, facility/consent guards, secure persistence and append-only audit controls.</p></div>`;
}

function renderAdvisory() {
  const stockCount = state.batches.reduce((sum, item) => sum + item.qty, 0);
  return `${pageHeading("ADVISORY INTELLIGENCE · AUTHORISED MANAGER", "Operational intelligence", "Illustrative patterns from fixed synthetic fixtures—human review required; no clinical decisions.", `<span class="mock-tag">MOCK DATA ONLY</span>`)}
    <div class="advisory-banner"><span class="mock-tag">ADVISORY</span><span>These cards do not diagnose, prescribe, determine clinical urgency, reserve inventory or override a pharmacist safety lock.</span></div>
    <div class="grid-3">
      ${card("7-day medicine demand outlook", `<div class="card-body"><div class="statline"><span>Oral rehydration salts</span><strong>↑ 12% · fixture</strong></div><div class="progress-track"><span style="width:68%"></span></div><div class="statline section-spacer"><span>Essential antibiotic category</span><strong>Stable · fixture</strong></div><div class="progress-track"><span style="width:46%;background:#76b99f"></span></div><p class="field-hint section-spacer">Input period: synthetic seven-day scenario · refresh is illustrative.</p></div>`, { subtitle: "Deterministic mock fixture · no ordering action" })}
      ${card("Triage queue load forecast", `<div class="card-body"><div class="statline"><span>Kaduwela Primary Clinic</span><strong>Moderate · mock</strong></div><div class="progress-track"><span style="width:57%;background:#d6a64e"></span></div><div class="statline section-spacer"><span>Malabe Community Clinic</span><strong>Routine · mock</strong></div><div class="progress-track"><span style="width:31%;background:#76b99f"></span></div><p class="field-hint section-spacer">Not a patient urgency score. Routing remains with staff.</p></div>`, { subtitle: "Human review required" })}
      ${card("Stock expiry redistribution hints", `<div class="card-body"><div class="notice-card"><strong>Demo hint · ${state.batches.filter(item => !item.locked).length} eligible batches</strong><p>Review earliest-expiry valid stock at low-turnover locations for an authorised manual transfer. This fixture does not create a stock movement.</p></div><div class="statline section-spacer"><span>Total synthetic units</span><strong>${stockCount}</strong></div><div class="statline"><span>Excluded excursion/quarantine</span><strong style="color:var(--red)">${state.batches.filter(item => item.locked).length} batches</strong></div></div>`, { subtitle: "Explainable FEFO pattern · no automatic action" })}
    </div>
    <div class="grid-2">
      ${card("Symptom cluster map · illustrative", `<div class="card-body"><div class="bar-chart">${[["Kaduwela · synthetic", 64, 8], ["Malabe · synthetic", 42, 5], ["Biyagama · synthetic", 28, 3]].map(row => `<div class="bar-row"><span>${row[0]}</span><div class="bar-track"><div class="bar-fill" style="width:${row[1]}%;background:#957fc5"></div></div><span class="bar-value">${row[2]}</span></div>`).join("")}</div><p class="field-hint" style="margin-top:12px">No real patient locations or case counts. Use aggregate synthetic fixtures only.</p></div>`, { subtitle: "Illustrative regional pattern · no diagnosis" })}
      ${card("Duplicate-test alert explanation", `<div class="card-body"><div class="notice-card"><strong>Possible recent duplicate · rule rationale</strong><p>Same synthetic patient reference + identical test type within the configured demo window. Review the existing request/report before creating another order.</p></div><div class="statline section-spacer"><span>Matched fixture</span><strong>Full blood count · recent</strong></div><div class="statline"><span>Action</span><strong>Clinician decides</strong></div></div>`, { subtitle: "Explainable match; never blocks clinician authority" })}
    </div>
    <p class="field-hint">Additional advisory concepts in source scope: referral bottleneck summaries; courier SLA and thermal-capacity checks; demand and queue forecasts. All require explicit input period and “MOCK DATA” labeling.</p>`;
}

function renderLibrary() {
  const workstreamRows = workstreams.map(row => `<tr><td>${escapeHtml(row[0])}</td><td>${escapeHtml(row[1])}</td><td>${escapeHtml(row[2])}</td><td>${escapeHtml(row[3])}</td><td>${escapeHtml(row[4])}</td><td>${escapeHtml(row[5])}</td></tr>`);
  const projectMarkup = projectSections.map((section, index) => `<details class="accordion" ${index === 0 ? "open" : ""}><summary><span class="accordion-title">${escapeHtml(section.title)}</span><span class="accordion-summary">${escapeHtml(section.summary)}</span></summary><div class="accordion-content rich-copy">${section.html}</div></details>`).join("");
  const requirementsMarkup = requirementSections.map((section, index) => `<details class="accordion" ${index === 0 ? "open" : ""}><summary><span class="accordion-title">${escapeHtml(section.title)}</span><span class="accordion-summary">${escapeHtml(section.summary)}</span></summary><div class="accordion-content rich-copy">${section.render ? section.render() : section.html}</div></details>`).join("");
  return `${pageHeading("REFERENCE LIBRARY · SOURCE CONTENT", "Project & requirements", "A navigable coverage library consolidating the supplied proposal and individual requirements report.", `<button class="btn btn-secondary" data-action="export">⇩ Export demo summary</button>`)}
    <div class="advisory-banner"><span class="mock-tag">SCOPE NOTE</span><span>Source requirements are proposals to validate with stakeholders. This prototype is not a production health system and does not claim regulatory approval.</span></div>
    <div class="metric-grid">${metric("Role workspaces", "8", "Public, patient, clinic, lab, pharmacy, warehouse, courier, admin", "◈")}${metric("Planned screen scope", "133", "123 operational + 10 advisory UI screens", "▧")}${metric("Contributors in proposal", "40", "M01–M40 across eight teams", "♙")}${metric("Cash budget baseline", "LKR 0", "Existing resources & open-source tools", "₨")}</div>
    ${card("Workstream ownership in proposal", table(["Team", "Module / workstream", "Screen IDs", "Member IDs", "Members", "Screens"], workstreamRows), { subtitle: "40 team members in M01–M40 and 133 planned views across eight workstreams." })}
    <div class="section-title"><div><h2>Project proposal · 13 chapters + complete detail appendices</h2><p>Original chapter summaries plus detailed workspaces, diagrams, stack, design tokens, schedule, itemised budget, risks, evaluation, sources and glossary.</p></div></div>${projectMarkup}
    <div class="section-title"><div><h2>Requirements report · operational baseline</h2><p>Stakeholders, acceptance conditions, quality attributes, rules, status models, data model and recommendations.</p></div></div>${requirementsMarkup}
    <div class="card" style="padding:14px;margin-top:12px"><div class="eyebrow">DOCUMENT BASIS</div><div class="rich-copy"><p><b>Source 1:</b> MedBridge Individual Requirements Gathering Report · research dated 26 December 2026 · Phase 1 operational prototype. <b>Source 2:</b> MedBridge Regional Clinic, Diagnostic Lab & Essential Medicine Coordination Network Project Proposal · project period 21 December 2026 to 03 February 2027.</p><p>The requirements report says the separate proposal was not included in the materials available to its author; these two supplied documents are consolidated here, while local workflows, patient identity, consent, retention, safety rules and applicable law still need formal validation. No real patient information was supplied or seeded.</p></div></div>`;
}

const renderers = {
  overview: renderOverview,
  patients: renderPatients,
  clinic: renderClinic,
  laboratory: renderLaboratory,
  pharmacy: renderPharmacy,
  warehouse: renderWarehouse,
  courier: renderCourier,
  governance: renderGovernance,
  advisory: renderAdvisory,
  library: renderLibrary
};

function render() {
  navRender();
  content.innerHTML = renderers[currentView]();
  const banner = document.querySelector(".safety-banner");
  banner.hidden = !!state.bannerDismissed;
  document.getElementById("lastUpdated").textContent = `Demo data · updated ${new Date(state.updatedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} · saved in this browser`;
  document.getElementById("alertCount").textContent = String(state.specimens.filter(item => item.critical && !item.ack).length + state.batches.filter(item => item.locked).length + state.requests.filter(item => item.status === "Under review").length);
}

function appointmentFromApi(item) {
  const patient = state.patients.find(entry => entry.id === item.patientId);
  const facility = facilities.find(entry => entry.name === item.facilityName || entry.name === item.facilityId);
  return {
    id: item.id,
    patientId: item.patientId,
    patient: item.patientName || patient?.name || item.patientId,
    facility: item.facilityName || facility?.name || item.facilityId,
    service: item.service,
    date: item.date,
    time: item.time,
    status: item.status,
    token: item.token
  };
}

async function syncAppointmentsFromApi() {
  try {
    const response = await fetch("/api/appointments");
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || `API returned ${response.status}.`);
    if (!Array.isArray(payload.data)) throw new Error("The appointments API returned an invalid response.");
    const appointments = payload.data.map(appointmentFromApi);
    if (JSON.stringify(appointments) !== JSON.stringify(state.appointments)) {
      commit(data => { data.appointments = appointments; }, "");
    }
    appointmentSyncFailed = false;
  } catch (error) {
    if (!appointmentSyncFailed) {
      toast(`Appointments could not be loaded from the database. ${error.message || "Check the backend connection."}`, true);
      appointmentSyncFailed = true;
    }
  }
}

async function syncFacilitiesFromApi() {
  try {
    const response = await fetch("/api/facilities");
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || `API returned ${response.status}.`);
    if (!Array.isArray(payload.data)) throw new Error("The facilities API returned an invalid response.");
    facilities = payload.data.map(item => ({
      id: item.id,
      name: item.name,
      type: item.type,
      location: item.region,
      services: item.services,
      availability: item.availability,
      hours: "Contact facility for hours"
    }));
    if (currentView === "patients") render();
  } catch (error) {
    toast(`Facilities could not be loaded from the database. ${error.message || "Check the backend connection."}`, true);
  }
}

async function submitAppointmentForm(form) {
  if (!form.reportValidity()) return;
  const formAction = form.dataset.formAction;
  const values = Object.fromEntries(new FormData(form).entries());
  let url = "/api/appointments";
  let method = "POST";
  let body;

  if (formAction === "appointment") {
    const patient = state.patients.find(item => item.name === values.patient);
    const facility = facilities.find(item => item.name === values.facility);
    if (!patient || !facility) return toast("Choose a valid synthetic patient and facility.", true);
    body = {
      patientId: patient.id,
      patientName: patient.name,
      facilityId: facility.id,
      service: values.service,
      date: values.date,
      time: values.time
    };
  } else if (formAction.startsWith("reschedule:")) {
    method = "PATCH";
    url += `/${encodeURIComponent(formAction.split(":")[1])}`;
    body = { date: values.date, time: values.time, reason: values.reason };
  } else if (formAction.startsWith("cancel:")) {
    method = "PATCH";
    url += `/${encodeURIComponent(formAction.split(":")[1])}`;
    body = { status: "Cancelled", cancellationReason: values.reason };
  } else {
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) submitButton.disabled = true;
  try {
    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || `API returned ${response.status}.`);
    const appointment = appointmentFromApi(payload.data);
    const saved = commit(data => {
      const index = data.appointments.findIndex(item => item.id === appointment.id);
      if (index >= 0) data.appointments[index] = appointment;
      else data.appointments.unshift(appointment);
      const action = formAction === "appointment"
        ? "Created appointment in PostgreSQL"
        : formAction.startsWith("cancel:")
          ? `Cancelled appointment · ${values.reason}`
          : `Rescheduled appointment · ${values.reason}`;
      audit(data, "Demo receptionist", action, appointment.id);
    }, "Appointment saved to PostgreSQL.");
    if (saved) closeModal();
  } catch (error) {
    if (submitButton) submitButton.disabled = false;
    toast(`Appointment was not saved. ${error.message || "Check the API connection."}`, true);
  }
}

async function patchAppointmentOnServer(id, body, successMessage, auditAction) {
  try {
    const response = await fetch(`/api/appointments/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || `API returned ${response.status}.`);
    const appointment = appointmentFromApi(payload.data);
    commit(data => {
      const index = data.appointments.findIndex(item => item.id === id);
      if (index < 0) throw new Error("The appointment is no longer in the current worklist.");
      data.appointments[index] = appointment;
      audit(data, "Demo receptionist", auditAction, id);
    }, successMessage);
  } catch (error) {
    toast(`Appointment was not updated. ${error.message || "Check the API connection."}`, true);
  }
}

function setView(view) {
  if (!renderers[view]) return;
  currentView = view;
  sidebar.classList.remove("open");
  document.querySelector(".mobile-overlay")?.classList.remove("active");
  render();

  content.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openModal(title, body) {
  modalPreviousFocus = document.activeElement;
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalContent").innerHTML = body;
  modal.hidden = false;
  modal.querySelector("input,select,textarea,button")?.focus();
}

function closeModal() {
  modal.hidden = true;
  document.getElementById("modalContent").innerHTML = "";
  modalPreviousFocus?.focus?.();
}

function modalForm(fields, submitLabel, action) {
  const fieldMarkup = fields.map(field => `<div class="field ${field.full ? "full" : ""}"><label for="field-${field.name}">${escapeHtml(field.label)}</label>${field.type === "select" ? `<select class="select" id="field-${field.name}" name="${field.name}" ${field.required ? "required" : ""}>${field.options.map((option, index) => `<option value="${escapeHtml(option)}" ${field.default === option || (!field.default && index === 0) ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}</select>` : field.type === "textarea" ? `<textarea class="textarea" id="field-${field.name}" name="${field.name}" placeholder="${escapeHtml(field.placeholder || "")}" ${field.required ? "required" : ""}></textarea>` : `<input class="input" id="field-${field.name}" name="${field.name}" type="${field.type || "text"}" value="${escapeHtml(field.default || "")}" placeholder="${escapeHtml(field.placeholder || "")}" ${field.required ? "required" : ""} ${field.min ? `min="${field.min}"` : ""}>`}${field.hint ? `<span class="field-hint">${escapeHtml(field.hint)}</span>` : ""}</div>`).join("");
  return `<form id="actionForm" data-form-action="${action}"><div class="form-grid">${fieldMarkup}</div><div class="form-actions"><button class="btn btn-secondary" type="button" data-action="close-modal">Cancel</button><button class="btn btn-primary" type="submit">${escapeHtml(submitLabel)}</button></div></form>`;
}

function nextAppointmentStatus(item) {
  const transitions = { Requested: "Confirmed", Confirmed: "Checked-in", "Checked-in": "Completed" };
  return transitions[item.status] || null;
}

function handleAction(button) {
  const action = button.dataset.action;
  const id = button.dataset.id;
  const find = (collection, key = "id") => state[collection].find(item => item[key] === id);
  if (action === "close-modal") return closeModal();
  if (action === "reset-facility-filter") { facilityFilter = ""; return render(); }
  if (action === "new-appointment" || action === "book-facility") {
    const facility = button.dataset.facility || facilities[0].name;
    return openModal("Request an appointment", modalForm([
      { name: "patient", label: "Synthetic patient", type: "select", options: state.patients.map(item => item.name), required: true },
      { name: "facility", label: "Facility / service", type: "select", options: facilities.map(item => item.name), required: true, default: facility },
      { name: "service", label: "Service", type: "select", options: ["General consultation", "Follow-up", "Lab review", "Lab collection"], required: true },
      { name: "time", label: "Requested time", type: "time", required: true },
      { name: "date", label: "Date", type: "date", required: true, hint: "The PostgreSQL API rejects overlapping facility/time bookings." }
    ], "Create request", "appointment"));
  }
  if (action === "new-patient") return openModal("Register synthetic patient", modalForm([
    { name: "name", label: "Patient display name", required: true, hint: "Use synthetic demo names only." },
    { name: "age", label: "Age", type: "number", min: "0", required: true },
    { name: "facility", label: "Facility", type: "select", options: facilities.filter(item => item.type.includes("clinic")).map(item => item.name), required: true },
    { name: "language", label: "Preferred language", type: "select", options: ["Sinhala", "Tamil", "English"] },
    { name: "consent", label: "Demo consent scope", type: "select", options: ["Clinic only", "Clinic + Lab"] }
  ], "Register patient", "patient"));
  if (action === "new-referral") return openModal("Create demo referral", modalForm([
    { name: "patient", label: "Synthetic patient", type: "select", options: state.patients.map(item => item.name), required: true },
    { name: "destination", label: "Destination", type: "text", placeholder: "e.g. Regional specialist clinic", required: true },
    { name: "reason", label: "Referral purpose", type: "text", placeholder: "Operational summary only", required: true }
  ], "Issue referral", "referral"));
  if (action === "new-encounter") return openModal("Record demo encounter", modalForm([
    { name: "patient", label: "Synthetic patient", type: "select", options: state.patients.map(item => item.name), required: true },
    { name: "clinician", label: "Clinician display name", placeholder: "Demo clinician", required: true },
    { name: "summary", label: "Encounter note", type: "textarea", placeholder: "Synthetic operational note only", required: true, full: true }
  ], "Save encounter", "encounter"));
  if (action === "new-specimen") return openModal("Create lab request & specimen", modalForm([
    { name: "patient", label: "Synthetic patient", type: "select", options: state.patients.map(item => item.name), required: true },
    { name: "test", label: "Test requested", type: "select", options: ["Full blood count", "Fasting glucose", "Lipid profile", "Other demo panel"], required: true },
    { name: "specimen", label: "Specimen type", type: "select", options: ["Blood · synthetic", "Urine · synthetic", "Other · synthetic"], required: true },
    { name: "collector", label: "Collector", placeholder: "Demo lab / clinic staff", required: true }
  ], "Create request", "specimen"));
  if (action === "new-request") return openModal("Create replenishment request", modalForm([
    { name: "facility", label: "Requesting facility", type: "select", options: ["Kaduwela Community Pharmacy", "Malabe Community Clinic", "Biyagama Regional Clinic"], required: true },
    { name: "medicine", label: "Product", type: "select", options: [...new Set(state.batches.map(item => item.medicine))], required: true },
    { name: "quantity", label: "Quantity requested", type: "number", min: "1", required: true },
    { name: "reason", label: "Request note", placeholder: "Synthetic operational context", required: true }
  ], "Submit request", "request"));
  if (action === "new-delivery") return openModal("Create demo consignment", modalForm([
    { name: "courier", label: "Courier", placeholder: "Demo courier name", required: true },
    { name: "origin", label: "Origin", placeholder: "Dispatch facility", required: true },
    { name: "destination", label: "Destination", placeholder: "Receiving facility", required: true },
    { name: "cargo", label: "Cargo / storage band", type: "select", options: ["Medicine · Ambient", "Specimen · 2–8°C", "Vaccine · 2–8°C", "Frozen item · −20°C"], required: true }
  ], "Create consignment", "delivery"));
  if (action === "new-user") return openModal("Add demo user", modalForm([
    { name: "name", label: "Display name", required: true },
    { name: "role", label: "Role", type: "select", options: ["Reception", "Nurse", "Clinician", "Lab technician", "Lab verifier", "Pharmacist", "Warehouse manager", "Courier", "Regional admin"] },
    { name: "facility", label: "Facility scope", type: "select", options: ["Kaduwela Primary Clinic", "Malabe Community Clinic", "Central Diagnostic Lab", "Kaduwela Community Pharmacy", "Regional Medical Warehouse", "Regional Network"] }
  ], "Add demo user", "user"));
  if (action === "appointment-status") {
    const item = find("appointments");
    if (!item) return;
    const next = nextAppointmentStatus(item);
    if (!next) return toast(`Appointment ${id} is already in a terminal state.`, true);
    return patchAppointmentOnServer(id, { status: next }, `Appointment ${id} updated to ${next}.`, `Changed appointment to ${next}`);
  }
  if (action === "cancel-appointment") {
    const item = find("appointments");
    if (!item) return;
    return openModal("Cancel appointment", modalForm([{ name: "reason", label: "Cancellation reason", placeholder: "Required for the audit trail", required: true }], "Confirm cancellation", `cancel:${id}`));
  }
  if (action === "reschedule-appointment") {
    const item = find("appointments");
    if (!item || ["Cancelled", "Completed", "No-show"].includes(item.status)) {
      return toast("This appointment cannot be rescheduled.", true);
    }
    return openModal("Reschedule appointment", modalForm([
      { name: "date", label: "New date", type: "date", required: true, default: item.date || "" },
      { name: "time", label: "New time", type: "time", required: true, default: item.time },
      { name: "reason", label: "Reschedule reason", required: true, placeholder: "Required for the audit trail" }
    ], "Save reschedule", `reschedule:${id}`));
  }
  if (action === "referral-next") {
    const item = find("referrals");
    if (!item) return;
    const next = { Issued: "Accepted", Accepted: "Completed", Completed: "Expired", Expired: "Expired" }[item.status];
    return commit(data => {
      const target = data.referrals.find(entry => entry.id === id);
      target.status = next;
      audit(data, "Demo clinic user", `Referral moved to ${next}`, id);
    }, `Referral ${id} moved to ${next}.`);
  }
  if (action === "specimen-accept") return commit(data => {
    const item = data.specimens.find(entry => entry.id === id);
    item.status = "Accepted";
    item.location = "Central Diagnostic Lab · intake";
    audit(data, "Demo lab technician", "Accepted specimen", id);
  }, `Specimen ${id} accepted.`);
  if (action === "specimen-next") {
    const item = find("specimens");
    if (!item) return;
    const next = { Ordered: "Collected", Collected: "In transit", "In transit": "Received", Received: "Accepted", Accepted: "Processing", Processing: "Completed" }[item.status];
    if (!next) return toast("No further custody transition is available.", true);
    return commit(data => {
      const target = data.specimens.find(entry => entry.id === id);
      target.status = next;
      target.location = next === "In transit" ? "Courier · custody scan" : next === "Received" ? "Central Diagnostic Lab" : target.location;
      audit(data, "Demo custody actor", `Specimen ${next.toLowerCase()}`, id);
    }, `Specimen ${id} updated to ${next}.`);
  }
  if (action === "lab-result") return openModal("Enter synthetic lab result", modalForm([
    { name: "result", label: "Result summary", type: "textarea", placeholder: "Demo result only; no real clinical values", required: true, full: true },
    { name: "critical", label: "Flag configured critical alert?", type: "select", options: ["No", "Yes · demo alert"] }
  ], "Save draft result", `lab:${id}`));
  if (action === "verify-result") {
    const item = find("specimens");
    if (!item || item.status !== "Completed") return toast("Complete specimen processing before verification.", true);
    const step = item.verifier1 ? 2 : 1;
    return openModal(`Pathologist sign-off · step ${step} of 2`, modalForm([
      { name: "verifier", label: "Authorised demo verifier", required: true },
      { name: "note", label: "Verification note", placeholder: "Confirm the synthetic report version", required: true }
    ], `Record step ${step}`, `verify:${id}:${step}`));
  }
  if (action === "release-result") {
    const item = find("specimens");
    if (!item?.verifier1 || !item?.verifier2) return toast("Two separate demo verification steps are required before release.", true);
    return commit(data => {
      const target = data.specimens.find(entry => entry.id === id);
      target.status = "Released";
      target.location = "Authorised patient portal";
      audit(data, "Demo lab verifier", "Released verified report", id);
    }, `Verified report ${id} released to authorised demo view.`);
  }
  if (action === "ack-critical") return commit(data => {
    const item = data.specimens.find(entry => entry.id === id);
    item.ack = true;
    audit(data, "Demo authorised clinician", "Acknowledged critical-result alert", id);
  }, `Critical-result alert for ${id} acknowledged.`);
  if (action === "dispense") {
    const rx = find("prescriptions");
    if (!rx) return;
    const remaining = rx.quantity - rx.dispensed;
    const today = iso();
    const eligible = state.batches.filter(batch => batch.medicine === rx.medicine && !batch.locked && batch.qty > 0 && batch.expiry >= today).sort((a, b) => a.expiry.localeCompare(b.expiry));
    const chosen = eligible[0];
    if (!chosen) return toast("No valid, non-quarantined batch is available. Stock remains unchanged.", true);
    if (remaining <= 0) return toast("This prescription has no remaining quantity.", true);
    return commit(data => {
      const prescription = data.prescriptions.find(item => item.id === id);
      const batch = data.batches.find(item => item.id === chosen.id);
      const amount = Math.min(remaining, batch.qty);
      batch.qty -= amount;
      prescription.dispensed += amount;
      prescription.status = prescription.dispensed >= prescription.quantity ? "Dispensed" : "Partially dispensed";
      audit(data, "Demo pharmacist", `Dispensed ${amount} using FEFO batch ${batch.id}`, id);
    }, `Dispensed from earliest-expiry valid batch ${chosen.id}.`);
  }
  if (action === "temperature") {
    const batch = find("batches");
    if (!batch) return;
    return openModal("Record cold-chain temperature", modalForm([
      { name: "temperature", label: `Reading · expected ${batch.range}`, placeholder: "e.g. 5.2°C", required: true },
      { name: "actor", label: "Recording officer", placeholder: "Demo warehouse officer", required: true }
    ], "Record reading", `temperature:${id}`));
  }
  if (action === "request-next") {
    const item = find("requests");
    const next = { "Under review": "Approved", Submitted: "Under review", Approved: "Partially fulfilled", "Partially fulfilled": "Fulfilled", Draft: "Submitted", Rejected: "Rejected", Fulfilled: "Fulfilled" }[item?.status];
    if (!item || next === item.status) return toast("No further request transition is available.", true);
    return commit(data => {
      data.requests.find(entry => entry.id === id).status = next;
      audit(data, "Demo warehouse officer", `Stock request ${next.toLowerCase()}`, id);
    }, `Request ${id} moved to ${next}.`);
  }
  if (action === "delivery-next") {
    const item = find("deliveries");
    if (!item) return;
    if (item.status === "Failed") {
      return openModal("Record failed delivery reason", modalForm([
        { name: "reason", label: "Failure reason", required: true, placeholder: "e.g. receiver unavailable" }
      ], "Record failure", `delivery-failure:${id}`));
    }
    if (item.status === "Returned") return toast("Returned consignments require a warehouse return entry.", true);
    if (item.status === "Delivered") return toast(`Proof of delivery: ${item?.proof || "not available"}.`);
    const next = { Prepared: "Dispatched", Dispatched: "In transit", "In transit": "Delivered", "Picked up": "In transit" }[item.status];
    if (next === "Delivered") {
      return openModal("Confirm delivery & proof", modalForm([
        { name: "proof", label: "Proof-of-receipt reference", placeholder: "e.g. POD-DEMO-1724", required: true },
        { name: "receiver", label: "Receiving person / role", placeholder: "Demo receiver", required: true },
        { name: "condition", label: "Condition / thermal reading", placeholder: "e.g. sealed · 5.4°C", required: true }
      ], "Record delivery", `delivery:${id}`));
    }
    return commit(data => {
      data.deliveries.find(entry => entry.id === id).status = next;
      audit(data, "Demo courier", `Consignment ${next.toLowerCase()}`, id);
    }, `Consignment ${id} updated to ${next}.`);
  }
  if (action === "toggle-user") return commit(data => {
    const user = data.users.find(entry => entry.id === id);
    user.status = user.status === "Active" ? "Inactive" : "Active";
    audit(data, "Demo regional admin", `${user.status === "Active" ? "Activated" : "Deactivated"} demo user`, id);
  }, "Demo user status updated.");
  if (action === "complaint-next") {
    const item = find("complaints");
    const next = item?.status === "Open" ? "In review" : item?.status === "In review" ? "Resolved" : "Open";
    return commit(data => {
      data.complaints.find(entry => entry.id === id).status = next;
      audit(data, "Demo regional admin", `Complaint moved to ${next}`, id);
    }, `Complaint ${id} moved to ${next}.`);
  }
  if (action === "export") return exportSnapshot();
  if (action === "reset-demo") return openModal("Reset synthetic demo data", `<div class="notice-card"><strong>This clears this browser’s demo changes.</strong><p>Appointments, custody events, dispensing, temperature logs, users and audit entries return to their original synthetic fixtures. No real data should be stored here.</p></div><div class="form-actions"><button class="btn btn-secondary" type="button" data-action="close-modal">Keep current data</button><button class="btn btn-danger" type="button" data-action="confirm-reset-demo">Reset demo data</button></div>`);
  if (action === "confirm-reset-demo") {
    try {
      const clean = structuredClone(seedData);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
      state = clean;
      facilityFilter = "";
      closeModal();
      render();
      toast("Synthetic demo data reset to its original state.");
    } catch (error) {
      toast(`Demo data was not reset. ${error.message || "Browser storage is unavailable."}`, true);
    }
  }
}

function exportSnapshot() {
  const snapshot = {
    exportedAt: new Date().toISOString(),
    environment: "Synthetic demo data only",
    notice: "Not production data. This export contains synthetic records.",
    counts: {
      patients: state.patients.length,
      appointments: state.appointments.length,
      specimens: state.specimens.length,
      prescriptions: state.prescriptions.length,
      batches: state.batches.length,
      deliveries: state.deliveries.length,
      stockRequests: state.requests.length,
      auditEvents: state.audit.length
    },
    operationalStatuses: {
      appointments: state.appointments,
      specimens: state.specimens,
      batchLocks: state.batches.filter(item => item.locked),
      deliveries: state.deliveries
    }
  };
  const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "medbridge-synthetic-demo-snapshot.json";
  link.click();
  URL.revokeObjectURL(url);
  toast("Synthetic snapshot exported.");
}

function submitForm(form) {
  const formAction = form.dataset.formAction;
  const values = Object.fromEntries(new FormData(form).entries());
  if (!form.reportValidity()) return false;
  if (formAction.startsWith("reschedule:")) {
    const id = formAction.split(":")[1];
    return commit(data => {
      const item = data.appointments.find(entry => entry.id === id);
      const conflict = data.appointments.some(entry =>
        entry.id !== id &&
        entry.facility === item.facility &&
        entry.date === values.date &&
        entry.time === values.time &&
        !["Cancelled", "No-show", "Completed"].includes(entry.status)
      );
      if (conflict) throw new Error("That facility and time is already booked. Choose another slot.");
      item.date = values.date;
      item.time = values.time;
      audit(data, "Demo receptionist", `Rescheduled appointment · ${values.reason}`, id);
    }, "Appointment rescheduled and the audit trail updated.");
  }
  if (formAction.startsWith("cancel:")) {
    const id = formAction.split(":")[1];
    return commit(data => {
      const item = data.appointments.find(entry => entry.id === id);
      item.status = "Cancelled";
      audit(data, "Demo receptionist", `Cancelled appointment · ${values.reason}`, id);
    }, "Appointment cancelled and demo reason audited.");
  }
  if (formAction.startsWith("lab:")) {
    const id = formAction.split(":")[1];
    return commit(data => {
      const item = data.specimens.find(entry => entry.id === id);
      item.result = values.result;
      item.critical = values.critical.startsWith("Yes");
      item.status = "Completed";
      audit(data, "Demo lab technician", "Saved draft result", id);
    }, "Synthetic result saved as an unverified draft.");
  }
  if (formAction.startsWith("verify:")) {
    const [, id, step] = formAction.split(":");
    const item = state.specimens.find(entry => entry.id === id);
    if (step === "2" && !item?.verifier1) return toast("First sign-off is required before second review.", true);
    return commit(data => {
      const target = data.specimens.find(entry => entry.id === id);
      if (step === "1") {
        target.verifier1 = values.verifier;
        target.status = "Completed";
      } else {
        if (target.verifier1 === values.verifier) throw new Error("Second sign-off must be a different demo reviewer.");
        target.verifier2 = values.verifier;
      }
      audit(data, values.verifier, `Recorded pathologist sign-off step ${step}`, id);
    }, `Verification step ${step} recorded. Report remains restricted until release.`);
  }
  if (formAction.startsWith("temperature:")) {
    const id = formAction.split(":")[1];
    const batch = state.batches.find(entry => entry.id === id);
    const reading = parseFloat(values.temperature.replace(/[−–]/g, "-").replace(",", "."));
    if (!Number.isFinite(reading)) return toast("Enter a numeric temperature reading.", true);
    const outside = batch.range === "2–8°C"
      ? reading < 2 || reading > 8
      : batch.range === "−20°C"
        ? reading !== -20
        : false;
    return commit(data => {
      const target = data.batches.find(entry => entry.id === id);
      target.temp = values.temperature;
      if (outside) {
        target.locked = true;
        target.reason = `Excursion ${reading}°C outside ${target.range} — Locked`;
      }
      audit(data, values.actor, outside ? "Logged temperature excursion · batch locked" : "Logged in-range temperature", id);
    }, outside ? "Out-of-band reading recorded. Batch is locked from normal dispensing." : "Temperature reading recorded.");
  }
  if (formAction.startsWith("delivery:")) {
    const id = formAction.split(":")[1];
    return commit(data => {
      const item = data.deliveries.find(entry => entry.id === id);
      item.status = "Delivered";
      item.proof = values.proof;
      item.condition = `${values.condition} · received by ${values.receiver}`;
      audit(data, values.receiver, "Recorded delivery proof and custody receipt", id);
    }, "Delivery and proof of receipt recorded.");
  }
  if (formAction.startsWith("delivery-failure:")) {
    const id = formAction.split(":")[1];
    return commit(data => {
      const item = data.deliveries.find(entry => entry.id === id);
      item.condition = `Failed · ${values.reason}`;
      audit(data, "Demo courier", `Recorded failed delivery · ${values.reason}`, id);
    }, "Delivery failure reason audited.");
  }
  return commit(data => {
    if (formAction === "appointment") {
      const patient = data.patients.find(item => item.name === values.patient);
      const reference = `APT-${7800 + Math.floor(Math.random() * 999)}`;
      const token = `${values.facility.includes("Malabe") ? "B" : values.facility.includes("Biyagama") ? "C" : "A"}-${String(data.appointments.length + 15).padStart(3, "0")}`;
      const conflict = data.appointments.some(item =>
        item.facility === values.facility &&
        item.date === values.date &&
        item.time === values.time &&
        !["Cancelled", "No-show", "Completed"].includes(item.status)
      );
      if (conflict) throw new Error("That facility and time is already booked. Choose another slot.");
      data.appointments.unshift({ id: reference, patient: values.patient, patientId: patient?.id || "PT-DEMO", facility: values.facility, service: values.service, time: values.time, date: values.date, status: "Requested", token });
      audit(data, "Demo patient / receptionist", "Created appointment request", reference);
    } else if (formAction === "patient") {
      const existing = data.patients.some(item => item.name.toLowerCase() === values.name.trim().toLowerCase());
      if (existing) throw new Error("Possible duplicate name found. Review the existing synthetic record before creating another.");
      const id = `PT-${2100 + data.patients.length}`;
      data.patients.push({ id, name: values.name.trim(), age: Number(values.age), facility: values.facility, language: values.language, consent: values.consent, created: "Today" });
      audit(data, "Demo receptionist", "Registered synthetic patient", id);
    } else if (formAction === "referral") {
      const id = `REF-${4100 + data.referrals.length + 8}`;
      data.referrals.unshift({ id, patient: values.patient, destination: values.destination, reason: values.reason, status: "Issued", date: iso() });
      audit(data, "Demo clinician", "Issued closed-loop referral", id);
    } else if (formAction === "encounter") {
      const id = `ENC-${5200 + data.audit.length}`;
      audit(data, values.clinician, `Saved synthetic encounter for ${values.patient}: ${values.summary}`, id);
    } else if (formAction === "specimen") {
      const id = `SP-${88300 + data.specimens.length}`;
      const possibleDuplicate = data.specimens.find(item =>
        item.patient === values.patient &&
        item.test === values.test &&
        !["Rejected", "Released", "Completed"].includes(item.status)
      );
      if (possibleDuplicate) {
        throw new Error(`Possible duplicate test: ${values.test} already has specimen ${possibleDuplicate.id}. Review before creating another request.`);
      }
      data.specimens.unshift({ id, patient: values.patient, test: values.test, collected: "Not collected", status: "Ordered", location: values.collector, critical: false, result: "", verifier1: false, verifier2: false, ack: false, specimenType: values.specimen });
      audit(data, values.collector, "Created lab request and opaque specimen ID", id);
    } else if (formAction === "request") {
      const id = `REQ-${3010 + data.requests.length}`;
      data.requests.unshift({ id, facility: values.facility, lines: `${values.medicine} × ${values.quantity}`, status: "Submitted", created: iso(), reason: values.reason });
      audit(data, "Demo pharmacy user", "Submitted replenishment request", id);
    } else if (formAction === "delivery") {
      const id = `SHP-${1730 + data.deliveries.length}`;
      const band = values.cargo.includes("2–8°C") ? "2–8°C" : values.cargo.includes("−20°C") ? "−20°C" : "Ambient";
      data.deliveries.unshift({ id, route: "New · manual route", courier: values.courier, origin: values.origin, destination: values.destination, cargo: values.cargo, band, status: "Prepared", proof: "", condition: "Carrier check required" });
      audit(data, values.courier, "Prepared new consignment", id);
    } else if (formAction === "user") {
      const id = `USR-${String(40 + data.users.length).padStart(3, "0")}`;
      data.users.push({ id, name: values.name, role: values.role, facility: values.facility, status: "Active" });
      audit(data, "Demo regional admin", `Created demo user role ${values.role}`, id);
    }
  }, "Demo record saved in this browser.");
}

document.addEventListener("click", event => {
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) {
    event.preventDefault();
    setView(viewButton.dataset.view);
    return;
  }
  const actionButton = event.target.closest("[data-action]");
  if (actionButton) handleAction(actionButton);
});

document.addEventListener("submit", event => {
  if (event.target.id !== "actionForm") return;
  event.preventDefault();
  const formAction = event.target.dataset.formAction;
  if (["appointment"].includes(formAction) || formAction.startsWith("cancel:") || formAction.startsWith("reschedule:")) {
    void submitAppointmentForm(event.target);
    return;
  }
  if (submitForm(event.target) !== false) closeModal();
});

document.addEventListener("input", event => {
  if (event.target.id === "facilitySearch") {
    facilityFilter = event.target.value;
    const selectionStart = event.target.selectionStart;
    render();
    const replacement = document.getElementById("facilitySearch");
    replacement?.focus();
    replacement?.setSelectionRange(selectionStart, selectionStart);
  }
});

document.getElementById("dismissBanner").addEventListener("click", () => {
  commit(data => { data.bannerDismissed = true; }, "");
});
document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.getElementById("menuToggle").addEventListener("click", () => {
  sidebar.classList.toggle("open");
  document.querySelector(".mobile-overlay")?.classList.toggle("active");
});
document.getElementById("dateRange").addEventListener("change", render);

const overlay = document.createElement("div");
overlay.className = "mobile-overlay";
overlay.addEventListener("click", () => {
  sidebar.classList.remove("open");
  overlay.classList.remove("active");
});
document.body.appendChild(overlay);

render();
void syncFacilitiesFromApi();
void syncAppointmentsFromApi();
window.setInterval(() => {
  if (["overview", "patients", "clinic"].includes(currentView)) {
    void syncAppointmentsFromApi();
  }
}, 10_000);

export {};

