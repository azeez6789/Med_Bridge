import type { Facility } from "../types/index.js";
import { database } from "../config/database.js";

const facilities: Facility[] = [
  {
    id: "FAC-KAD-01",
    name: "Kaduwela Primary Clinic",
    type: "Primary clinic",
    region: "Kaduwela · Colombo District",
    services: ["General consultation", "Triage", "Lab collection"],
    availability: "Open · 4 slots",
  },
  {
    id: "FAC-MAL-01",
    name: "Malabe Community Clinic",
    type: "Community clinic",
    region: "Malabe · Colombo District",
    services: ["Follow-up", "General consultation"],
    availability: "Open · 6 slots",
  },
  {
    id: "FAC-BIY-01",
    name: "Biyagama Regional Clinic",
    type: "Regional clinic",
    region: "Biyagama · Gampaha District",
    services: ["General consultation", "Specialist referral"],
    availability: "Open · 2 slots",
  },
  {
    id: "FAC-LAB-01",
    name: "Central Diagnostic Lab",
    type: "Diagnostic laboratory",
    region: "Colombo · Central region",
    services: ["Blood panels", "Specimen intake"],
    availability: "Receiving samples",
  },
  {
    id: "FAC-PHM-01",
    name: "Kaduwela Community Pharmacy",
    type: "Community pharmacy",
    region: "Kaduwela · Colombo District",
    services: ["Prescription dispensing", "Medicine lookup"],
    availability: "Open · aggregate availability only",
  },
];

export function listFacilities(query = ""): Facility[] {
  const search = query.trim().toLocaleLowerCase();
  if (!search) return facilities;

  return facilities.filter((facility) =>
    [facility.name, facility.type, facility.region, ...facility.services]
      .join(" ")
      .toLocaleLowerCase()
      .includes(search),
  );
}

export function hasFacility(facilityId: string): boolean {
  return facilities.some((facility) => facility.id === facilityId);
}

export async function listDatabaseFacilities(query = ""): Promise<Facility[]> {
  const search = query.trim();
  const result = await database.query(
    `SELECT id, code, name, facility_type, region, services
     FROM facilities
     WHERE is_active = TRUE
       AND ($1 = '' OR
         name ILIKE '%' || $1 || '%' OR
         facility_type ILIKE '%' || $1 || '%' OR
         region ILIKE '%' || $1 || '%' OR
         COALESCE(services::text, '') ILIKE '%' || $1 || '%')
     ORDER BY name`,
    [search],
  );

  return result.rows.map((row) => ({
    id: row.code,
    name: row.name,
    type: row.facility_type,
    region: row.region,
    services: Array.isArray(row.services) ? row.services : [],
    availability: "Open · public availability",
  }));
}

export async function hasDatabaseFacility(facilityId: string): Promise<boolean> {
  const result = await database.query(
    "SELECT 1 FROM facilities WHERE (code = $1 OR id::text = $1) AND is_active = TRUE",
    [facilityId],
  );
  return (result.rowCount ?? 0) > 0;
}
