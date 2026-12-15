import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeValueTrend {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    diffMagnitude: {
      displayName: 'DiffMagnitude';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    dvfValue: {
      displayName: 'DvfValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    observedAt: {
      displayName: 'ObservedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    trendDirection: {
      displayName: 'TrendDirection';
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
   * Calculates a new value trend observation using DVF values and diff methods for a building.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly diffMagnitude: ActionParam.PrimitiveType<'double'>;

    readonly dvfValue: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly observedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly trendDirection: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Calculates a new value trend observation using DVF values and diff methods for a building.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeValueTrend.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeValueTrend.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Calculates a new value trend observation using DVF values and diff methods for a building.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} diffMagnitude
 * @param {ActionParam.PrimitiveType<"double">} dvfValue
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [observedAt]
 * @param {ActionParam.PrimitiveType<"string">} trendDirection
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeValueTrend extends ActionDefinition<computeValueTrend.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeValueTrend';
    description: 'Calculates a new value trend observation using DVF values and diff methods for a building.';
    displayName: 'Compute Value Trend';
    modifiedEntities: {
      ValueTrendRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: computeValueTrend.ParamsDefinition;
    rid: 'ri.action.compute-value-trend';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-value-trend';

    signatures: computeValueTrend.Signatures;
  };
  apiName: 'computeValueTrend';
  type: 'action';
  unsanitizedApiName: 'compute-value-trend';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeValueTrend: computeValueTrend = {
  apiName: 'computeValueTrend',
  type: 'action',
  unsanitizedApiName: 'compute-value-trend',
  osdkMetadata: $osdkMetadata,
};
