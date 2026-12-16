import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteResidencyPolicy {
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pagingEnabled: {
      displayName: 'PagingEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    policyName: {
      displayName: 'PolicyName';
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
    residentBudgetBytes: {
      displayName: 'ResidentBudgetBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sqrtExponent: {
      displayName: 'SqrtExponent';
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
   * Promote a residency policy from experimental to production status, enabling it to govern benchmark runs.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pagingEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly policyName: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly residentBudgetBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sqrtExponent: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promote a residency policy from experimental to production status, enabling it to govern benchmark runs.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteResidencyPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteResidencyPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promote a residency policy from experimental to production status, enabling it to govern benchmark runs.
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
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"boolean">} pagingEnabled
 * @param {ActionParam.PrimitiveType<"string">} policyName
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [residentBudgetBytes]
 * @param {ActionParam.PrimitiveType<"double">} sqrtExponent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteResidencyPolicy extends ActionDefinition<promoteResidencyPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteResidencyPolicy';
    description: 'Promote a residency policy from experimental to production status, enabling it to govern benchmark runs.';
    displayName: 'Promote Residency Policy';
    modifiedEntities: {
      ResidencyPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteResidencyPolicy.ParamsDefinition;
    rid: 'ri.action.promote-residency-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-residency-policy';

    signatures: promoteResidencyPolicy.Signatures;
  };
  apiName: 'promoteResidencyPolicy';
  type: 'action';
  unsanitizedApiName: 'promote-residency-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteResidencyPolicy: promoteResidencyPolicy = {
  apiName: 'promoteResidencyPolicy',
  type: 'action',
  unsanitizedApiName: 'promote-residency-policy',
  osdkMetadata: $osdkMetadata,
};
