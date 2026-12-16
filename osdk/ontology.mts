import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLandParcel = defineObject({
  apiName: "LandParcel",
  displayName: "Land Parcel",
  pluralDisplayName: "Land Parcels",
  description: "A geospatial land parcel record ingested from NYC PLUTO, OSM, or WDQS sources and reconciled against ownership registries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    parcelBbl: str(),
    osmId: str(),
    wdqsUri: str(),
    landAreaSqft: dbl(),
    useCode: str(),
    ownerType: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuildingStructure = defineObject({
  apiName: "BuildingStructure",
  displayName: "Building Structure",
  pluralDisplayName: "Building Structures",
  description: "A building footprint or structure record derived from OSM or NYC PLUTO, linked to its parent land parcel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    osmId: str(),
    plutoBin: str(),
    footprintAreaSqft: dbl(),
    grossFloorArea: dbl(),
    storyCount: int(),
    yearBuilt: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionZone = defineObject({
  apiName: "JurisdictionZone",
  displayName: "Jurisdiction Zone",
  pluralDisplayName: "Jurisdiction Zones",
  description: "A geographic or regulatory jurisdiction zone (borough, council district, community board) used to scope parcel and building records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneCode: str(),
    zoneName: str(),
    zoneType: str(),
    coveragePct: dbl(),
    lastCoverageCheck: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValueTrendRecord = defineObject({
  apiName: "ValueTrendRecord",
  displayName: "Value Trend Record",
  pluralDisplayName: "Value Trend Records",
  description: "A computed value-trend data point for a land parcel, derived from DVF (deed transfer) values and market signals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trendDirection: str(),
    dvfValue: dbl(),
    dvfPerSqft: dbl(),
    observationDate: ts(),
    computedAt: ts(),
    isAnomalous: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialSignal = defineObject({
  apiName: "SocialSignal",
  displayName: "Social Signal",
  pluralDisplayName: "Social Signals",
  description: "A social media or public signal related to land ownership, used as a corroborating input for reconciliation confidence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourcePlatform: str(),
    signalText: str(),
    signalTimestamp: ts(),
    relevanceScore: dbl(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompanyLink = defineObject({
  apiName: "CompanyLink",
  displayName: "Company Link",
  pluralDisplayName: "Company Links",
  description: "A link between a land parcel and a corporate entity, derived from deed records or corporate registry lookups.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    companyName: str(),
    companyType: str(),
    registrationNumber: str(),
    linkedAt: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkParcelContainsBuilding = defineLink({
  apiName: "parcelContainsBuilding",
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

export const linkParcelInZone = defineLink({
  apiName: "parcelInZone",
  one: {
    object: objLandParcel,
    metadata: {
      apiName: "zones",
      displayName: "zones",
      pluralDisplayName: "zones",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionZone,
    metadata: {
      apiName: "parcel",
      displayName: "parcel",
      pluralDisplayName: "parcel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkParcelHasValueTrend = defineLink({
  apiName: "parcelHasValueTrend",
  one: {
    object: objLandParcel,
    metadata: {
      apiName: "valueTrends",
      displayName: "valueTrends",
      pluralDisplayName: "valueTrends",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValueTrendRecord,
    metadata: {
      apiName: "parcel",
      displayName: "parcel",
      pluralDisplayName: "parcel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkParcelLinkedToCompany = defineLink({
  apiName: "parcelLinkedToCompany",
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

export const linkSocialSignalCorroborates = defineLink({
  apiName: "socialSignalCorroborates",
  one: {
    object: objSocialSignal,
    metadata: {
      apiName: "corroboratedParcels",
      displayName: "corroboratedParcels",
      pluralDisplayName: "corroboratedParcels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLandParcel,
    metadata: {
      apiName: "socialSignal",
      displayName: "socialSignal",
      pluralDisplayName: "socialSignal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "jinushiLandOwnershipToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "jinushiLandOwnershipGovernedRecords",
      displayName: "jinushiLandOwnershipGovernedRecords",
      pluralDisplayName: "jinushiLandOwnershipGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLandParcel,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "jinushiLandOwnershipToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "jinushiLandOwnershipDomainItems",
      displayName: "jinushiLandOwnershipDomainItems",
      pluralDisplayName: "jinushiLandOwnershipDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLandParcel,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestParcel = defineCreateObjectAction({
  objectType: objLandParcel,
  apiName: "ingest-parcel",
  displayName: "Ingest Parcel",
  description: "Ingest a new land parcel record from NYC PLUTO, OSM, or WDQS source data, computing initial confidence and setting reconciliation status to false.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    parcelBbl: reqStr(),
    osmId: reqStr(),
    wdqsUri: reqStr(),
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
  description: "Reconcile a land parcel across multiple data sources, computing a confidence score and updating the reconciled flag and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    parcelBbl: reqStr(),
    osmId: reqStr(),
    wdqsUri: reqStr(),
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
  description: "Compute a new value-trend data point for a land parcel using DVF values and market signals, flagging anomalies.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trendDirection: reqStr(),
    dvfValue: reqDbl(),
    dvfPerSqft: reqDbl(),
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
  displayName: "Verify Link",
  description: "Verify a company-to-parcel link against corporate registry sources, updating the verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    companyName: reqStr(),
    companyType: reqStr(),
    registrationNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitDatom = defineCreateObjectAction({
  objectType: objLandParcel,
  apiName: "emit-datom",
  displayName: "Emit Datom",
  description: "Emit a datom (entity-attribute-value triple) for a reconciled land parcel into the downstream datom store for graph traversal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    parcelBbl: reqStr(),
    osmId: reqStr(),
    wdqsUri: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
