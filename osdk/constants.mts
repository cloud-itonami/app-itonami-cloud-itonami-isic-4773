export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4773" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-477-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.specialtyretailops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4773" as const;
export const ONTOLOGY_DISPLAY_NAME = "Specialty Retail Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4773 specialty retail store operations covering merchandise, transactions, staffing, vendor supply, and quality governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/specialty-retail-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SpecialtyMerchandise": "entityId",
  "SalesTransaction": "entityId",
  "FloorStaffMember": "entityId",
  "VendorSupplyOrder": "entityId",
  "QualityConcernFlag": "entityId",
  "StoreShiftSchedule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-sales-transaction": {
    "objectType": "SalesTransaction",
    "primaryKey": "entityId"
  },
  "raise-quality-concern": {
    "objectType": "QualityConcernFlag",
    "primaryKey": "entityId"
  },
  "place-vendor-supply-order": {
    "objectType": "VendorSupplyOrder",
    "primaryKey": "entityId"
  },
  "assign-floor-staff-shift": {
    "objectType": "StoreShiftSchedule",
    "primaryKey": "entityId"
  },
  "resolve-quality-concern": {
    "objectType": "QualityConcernFlag",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
