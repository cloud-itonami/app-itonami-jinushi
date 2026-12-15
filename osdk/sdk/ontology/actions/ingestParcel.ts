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
    coverageScore: {
      displayName: 'CoverageScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    ingestedAt: {
      displayName: 'IngestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isReconciled: {
      displayName: 'IsReconciled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ownerType: {
      displayName: 'OwnerType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates or updates a LandParcel record from raw acquisition artifacts via the ingest method pipeline.
   */
  export interface Params {
    readonly coverageScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isReconciled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly ownerType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a LandParcel record from raw acquisition artifacts via the ingest method pipeline.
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
 * Creates or updates a LandParcel record from raw acquisition artifacts via the ingest method pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} coverageScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [ingestedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [isReconciled]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} ownerType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestParcel extends ActionDefinition<ingestParcel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestParcel';
    description: 'Creates or updates a LandParcel record from raw acquisition artifacts via the ingest method pipeline.';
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
