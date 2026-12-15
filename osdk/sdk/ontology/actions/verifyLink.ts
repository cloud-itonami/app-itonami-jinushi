import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyLink {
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    linkedAt: {
      displayName: 'LinkedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    linkedEntityName: {
      displayName: 'LinkedEntityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    linkStrength: {
      displayName: 'LinkStrength';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Triggers the verify method to validate a company link against external registry sources.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly linkedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly linkedEntityName: ActionParam.PrimitiveType<'string'>;

    readonly linkStrength: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers the verify method to validate a company link against external registry sources.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyLink.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyLink.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers the verify method to validate a company link against external registry sources.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} [linkedAt]
 * @param {ActionParam.PrimitiveType<"string">} linkedEntityName
 * @param {ActionParam.PrimitiveType<"double">} linkStrength
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyLink extends ActionDefinition<verifyLink.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyLink';
    description: 'Triggers the verify method to validate a company link against external registry sources.';
    displayName: 'Verify Company Link';
    modifiedEntities: {
      CompanyLink: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyLink.ParamsDefinition;
    rid: 'ri.action.verify-link';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-link';

    signatures: verifyLink.Signatures;
  };
  apiName: 'verifyLink';
  type: 'action';
  unsanitizedApiName: 'verify-link';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyLink: verifyLink = {
  apiName: 'verifyLink',
  type: 'action',
  unsanitizedApiName: 'verify-link',
  osdkMetadata: $osdkMetadata,
};
