import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestParcel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    landAreaSqft: {
      displayName: 'LandAreaSqft';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    osmId: {
      displayName: 'OsmId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ownerType: {
      displayName: 'OwnerType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    parcelBbl: {
      displayName: 'ParcelBbl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    useCode: {
      displayName: 'UseCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    wdqsUri: {
      displayName: 'WdqsUri';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Ingest a new land parcel record from NYC PLUTO, OSM, or WDQS source data, computing initial confidence and setting reconciliation status to false.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly landAreaSqft?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly osmId: ActionParam.PrimitiveType<'string'>;

    readonly ownerType?: ActionParam.PrimitiveType<'string'> | null;

    readonly parcelBbl: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly useCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wdqsUri: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a new land parcel record from NYC PLUTO, OSM, or WDQS source data, computing initial confidence and setting reconciliation status to false.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestParcel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestParcel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest a new land parcel record from NYC PLUTO, OSM, or WDQS source data, computing initial confidence and setting reconciliation status to false.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [landAreaSqft]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} osmId
 * @param {ActionParam.PrimitiveType<"string">} [ownerType]
 * @param {ActionParam.PrimitiveType<"string">} parcelBbl
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [useCode]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wdqsUri
 */
export interface ingestParcel extends ActionDefinition<ingestParcel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestParcel';
    description: 'Ingest a new land parcel record from NYC PLUTO, OSM, or WDQS source data, computing initial confidence and setting reconciliation status to false.';
    displayName: 'Ingest Parcel';
    modifiedEntities: {
      LandParcel: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestParcel.ParamsDefinition;
    rid: 'ri.action.ingest-parcel';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-parcel';

    signatures: ingestParcel.Signatures;
  };
  apiName: 'ingestParcel';
  type: 'action';
  unsanitizedApiName: 'ingest-parcel';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestParcel: ingestParcel = {
  apiName: 'ingestParcel',
  type: 'action',
  unsanitizedApiName: 'ingest-parcel',
  osdkMetadata: $osdkMetadata,
};
