import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace coordinateDistribution {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    channel: {
      displayName: 'Channel';
      multiplicity: false;
      nullable: false;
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shippedQuantity: {
      displayName: 'ShippedQuantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    targetRegion: {
      displayName: 'TargetRegion';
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
   * Initiate distribution coordination for a book title to a target channel and region. Approval-gated under Phase 2.
   */
  export interface Params {
    readonly channel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shippedQuantity: ActionParam.PrimitiveType<'integer'>;

    readonly targetRegion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate distribution coordination for a book title to a target channel and region. Approval-gated under Phase 2.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: coordinateDistribution.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<coordinateDistribution.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate distribution coordination for a book title to a target channel and region. Approval-gated under Phase 2.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} channel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"integer">} shippedQuantity
 * @param {ActionParam.PrimitiveType<"string">} targetRegion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface coordinateDistribution extends ActionDefinition<coordinateDistribution.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'coordinateDistribution';
    description: 'Initiate distribution coordination for a book title to a target channel and region. Approval-gated under Phase 2.';
    displayName: 'Coordinate Distribution';
    modifiedEntities: {
      DistributionCoordination: {
        created: true;
        modified: false;
      };
    };
    parameters: coordinateDistribution.ParamsDefinition;
    rid: 'ri.action.coordinate-distribution';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'coordinate-distribution';

    signatures: coordinateDistribution.Signatures;
  };
  apiName: 'coordinateDistribution';
  type: 'action';
  unsanitizedApiName: 'coordinate-distribution';
  osdkMetadata: typeof $osdkMetadata;
}

export const coordinateDistribution: coordinateDistribution = {
  apiName: 'coordinateDistribution',
  type: 'action',
  unsanitizedApiName: 'coordinate-distribution',
  osdkMetadata: $osdkMetadata,
};
