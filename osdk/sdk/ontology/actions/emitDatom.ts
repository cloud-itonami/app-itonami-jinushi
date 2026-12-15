import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitDatom {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    emittedAt: {
      displayName: 'EmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    relevanceScore: {
      displayName: 'RelevanceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    signalType: {
      displayName: 'SignalType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stateMachineState: {
      displayName: 'StateMachineState';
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
   * Emits a processed social signal as a datom via the datom_emit method for downstream consumption.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly relevanceScore: ActionParam.PrimitiveType<'double'>;

    readonly signalType: ActionParam.PrimitiveType<'string'>;

    readonly stateMachineState: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Emits a processed social signal as a datom via the datom_emit method for downstream consumption.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitDatom.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitDatom.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Emits a processed social signal as a datom via the datom_emit method for downstream consumption.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [emittedAt]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} relevanceScore
 * @param {ActionParam.PrimitiveType<"string">} signalType
 * @param {ActionParam.PrimitiveType<"string">} stateMachineState
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitDatom extends ActionDefinition<emitDatom.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitDatom';
    description: 'Emits a processed social signal as a datom via the datom_emit method for downstream consumption.';
    displayName: 'Emit Datom';
    modifiedEntities: {
      SocialSignal: {
        created: true;
        modified: false;
      };
    };
    parameters: emitDatom.ParamsDefinition;
    rid: 'ri.action.emit-datom';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-datom';

    signatures: emitDatom.Signatures;
  };
  apiName: 'emitDatom';
  type: 'action';
  unsanitizedApiName: 'emit-datom';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitDatom: emitDatom = {
  apiName: 'emitDatom',
  type: 'action',
  unsanitizedApiName: 'emit-datom',
  osdkMetadata: $osdkMetadata,
};
