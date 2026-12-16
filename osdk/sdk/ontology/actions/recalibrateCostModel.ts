import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recalibrateCostModel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    baseDecodeMs: {
      displayName: 'BaseDecodeMs';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    calibratedAt: {
      displayName: 'CalibratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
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
    memoryOverheadRatio: {
      displayName: 'MemoryOverheadRatio';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    modelFamily: {
      displayName: 'ModelFamily';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    slowdownFactor: {
      displayName: 'SlowdownFactor';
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
   * Trigger a recalibration of the cost model against the latest benchmark measurements to update slowdown and memory overhead estimates.
   */
  export interface Params {
    readonly baseDecodeMs: ActionParam.PrimitiveType<'double'>;

    readonly calibratedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly memoryOverheadRatio?: ActionParam.PrimitiveType<'double'> | null;

    readonly modelFamily: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly slowdownFactor: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a recalibration of the cost model against the latest benchmark measurements to update slowdown and memory overhead estimates.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recalibrateCostModel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recalibrateCostModel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a recalibration of the cost model against the latest benchmark measurements to update slowdown and memory overhead estimates.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} baseDecodeMs
 * @param {ActionParam.PrimitiveType<"timestamp">} [calibratedAt]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [memoryOverheadRatio]
 * @param {ActionParam.PrimitiveType<"string">} modelFamily
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} slowdownFactor
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recalibrateCostModel extends ActionDefinition<recalibrateCostModel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recalibrateCostModel';
    description: 'Trigger a recalibration of the cost model against the latest benchmark measurements to update slowdown and memory overhead estimates.';
    displayName: 'Recalibrate Cost Model';
    modifiedEntities: {
      CostModel: {
        created: true;
        modified: false;
      };
    };
    parameters: recalibrateCostModel.ParamsDefinition;
    rid: 'ri.action.recalibrate-cost-model';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'recalibrate-cost-model';

    signatures: recalibrateCostModel.Signatures;
  };
  apiName: 'recalibrateCostModel';
  type: 'action';
  unsanitizedApiName: 'recalibrate-cost-model';
  osdkMetadata: typeof $osdkMetadata;
}

export const recalibrateCostModel: recalibrateCostModel = {
  apiName: 'recalibrateCostModel',
  type: 'action',
  unsanitizedApiName: 'recalibrate-cost-model',
  osdkMetadata: $osdkMetadata,
};
