import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-jinushi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLandParcel = defineObject({
  apiName: "LandParcel",
  displayName: "Land Parcel",
  pluralDisplayName: "Land Parcels",
  description: "A geospatial land parcel record ingested from raw acquisition artifacts (OSM, NYC PLUTO, WDQS) and reconciled into canonical form.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    coverageScore: dbl(),
    ownerType: str(),
    ingestedAt: ts(),
    isReconciled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuildingStructure = defineObject({
  apiName: "BuildingStructure",
  displayName: "Building Structure",
  pluralDisplayName: "Building Structures",
  description: "A building footprint or structure record derived from OSM buildings or NYC PLUTO sources.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    footprintArea: dbl(),
    buildingHeight: dbl(),
    sourceDataset: str(),
    confidenceLevel: dbl(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionZone = defineObject({
  apiName: "JurisdictionZone",
  displayName: "Jurisdiction Zone",
  pluralDisplayName: "Jurisdiction Zones",
  description: "A geographic or administrative jurisdiction zone used to scope parcel and building ingestion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneCode: str(),
    meshId: str(),
    parcelCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialSignal = defineObject({
  apiName: "SocialSignal",
  displayName: "Social Signal",
  pluralDisplayName: "Social Signals",
  description: "A social post or signal ingested via the social method and processed through the state machine for ownership intelligence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signalType: str(),
    stateMachineState: str(),
    relevanceScore: dbl(),
    emittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValueTrendRecord = defineObject({
  apiName: "ValueTrendRecord",
  displayName: "Value Trend Record",
  pluralDisplayName: "Value Trend Records",
  description: "A computed value trend observation derived from DVF values and diff methods for property valuation tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dvfValue: dbl(),
    trendDirection: str(),
    diffMagnitude: dbl(),
    observedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompanyLink = defineObject({
  apiName: "CompanyLink",
  displayName: "Company Link",
  pluralDisplayName: "Company Links",
  description: "An entity link between a land parcel or building and a corporate entity, established via the company_link method.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    linkedEntityName: str(),
    linkStrength: dbl(),
    isVerified: bool(),
    linkedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkParcelInZone = defineLink({
  apiName: "parcelInZone",
  one: {
    object: objJurisdictionZone,
    metadata: {
      apiName: "parcels",
      displayName: "parcels",
      pluralDisplayName: "parcels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLandParcel,
    metadata: {
      apiName: "zone",
      displayName: "zone",
      pluralDisplayName: "zone",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBuildingOnParcel = defineLink({
  apiName: "buildingOnParcel",
  one: {
    object: objLandParcel,
    metadata: {
      apiName: "buildings",
      displayName: "buildings",
      pluralDisplayName: "buildings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildingStructure,
    metadata: {
      apiName: "parcel",
      displayName: "parcel",
      pluralDisplayName: "parcel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSignalForParcel = defineLink({
  apiName: "signalForParcel",
  one: {
    object: objLandParcel,
    metadata: {
      apiName: "signals",
      displayName: "signals",
      pluralDisplayName: "signals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialSignal,
    metadata: {
      apiName: "parcel",
      displayName: "parcel",
      pluralDisplayName: "parcel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTrendForBuilding = defineLink({
  apiName: "trendForBuilding",
  one: {
    object: objBuildingStructure,
    metadata: {
      apiName: "trends",
      displayName: "trends",
      pluralDisplayName: "trends",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValueTrendRecord,
    metadata: {
      apiName: "building",
      displayName: "building",
      pluralDisplayName: "building",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCompanyLinkedToParcel = defineLink({
  apiName: "companyLinkedToParcel",
  one: {
    object: objLandParcel,
    metadata: {
      apiName: "companyLinks",
      displayName: "companyLinks",
      pluralDisplayName: "companyLinks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompanyLink,
    metadata: {
      apiName: "parcel",
      displayName: "parcel",
      pluralDisplayName: "parcel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestParcel = defineCreateObjectAction({
  objectType: objLandParcel,
  apiName: "ingest-parcel",
  displayName: "Ingest Parcel",
  description: "Creates or updates a LandParcel record from raw acquisition artifacts via the ingest method pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    coverageScore: reqDbl(),
    ownerType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcileParcel = defineCreateObjectAction({
  objectType: objLandParcel,
  apiName: "reconcile-parcel",
  displayName: "Reconcile Parcel",
  description: "Runs the reconcile method to verify and merge parcel records against jurisdictional and building sources.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    coverageScore: reqDbl(),
    ownerType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitDatom = defineCreateObjectAction({
  objectType: objSocialSignal,
  apiName: "emit-datom",
  displayName: "Emit Datom",
  description: "Emits a processed social signal as a datom via the datom_emit method for downstream consumption.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalType: reqStr(),
    stateMachineState: reqStr(),
    relevanceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyLink = defineCreateObjectAction({
  objectType: objCompanyLink,
  apiName: "verify-link",
  displayName: "Verify Company Link",
  description: "Triggers the verify method to validate a company link against external registry sources.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    linkedEntityName: reqStr(),
    linkStrength: reqDbl(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeValueTrend = defineCreateObjectAction({
  objectType: objValueTrendRecord,
  apiName: "compute-value-trend",
  displayName: "Compute Value Trend",
  description: "Calculates a new value trend observation using DVF values and diff methods for a building.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dvfValue: reqDbl(),
    trendDirection: reqStr(),
    diffMagnitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
