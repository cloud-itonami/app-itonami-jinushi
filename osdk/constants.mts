export const REPO_FULL_NAME = "cloud-itonami/app-itonami-jinushi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-jinushi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.jinushilandownership" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiJinushi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Jinushi Land Ownership Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for world land-ownership acquisition, reconciliation, and jurisdictional coverage tracking across parcels, buildings, and social signals." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/jinushi-land-ownership-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LandParcel": "entityId",
  "BuildingStructure": "entityId",
  "JurisdictionZone": "entityId",
  "SocialSignal": "entityId",
  "ValueTrendRecord": "entityId",
  "CompanyLink": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-parcel": {
    "objectType": "LandParcel",
    "primaryKey": "entityId"
  },
  "reconcile-parcel": {
    "objectType": "LandParcel",
    "primaryKey": "entityId"
  },
  "emit-datom": {
    "objectType": "SocialSignal",
    "primaryKey": "entityId"
  },
  "verify-link": {
    "objectType": "CompanyLink",
    "primaryKey": "entityId"
  },
  "compute-value-trend": {
    "objectType": "ValueTrendRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
