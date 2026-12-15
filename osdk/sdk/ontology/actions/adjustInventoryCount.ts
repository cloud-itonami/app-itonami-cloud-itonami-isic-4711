import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace adjustInventoryCount {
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
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastCountedAt: {
      displayName: 'LastCountedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    quantityOnHand: {
      displayName: 'QuantityOnHand';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    reorderPoint: {
      displayName: 'ReorderPoint';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    skuRef: {
      displayName: 'SkuRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    storageZone: {
      displayName: 'StorageZone';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Update the physical quantity on hand for an inventory lot after a stocktake.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastCountedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly quantityOnHand: ActionParam.PrimitiveType<'integer'>;

    readonly reorderPoint?: ActionParam.PrimitiveType<'integer'> | null;

    readonly skuRef: ActionParam.PrimitiveType<'string'>;

    readonly storageZone?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the physical quantity on hand for an inventory lot after a stocktake.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: adjustInventoryCount.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<adjustInventoryCount.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the physical quantity on hand for an inventory lot after a stocktake.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiryDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCountedAt]
 * @param {ActionParam.PrimitiveType<"integer">} quantityOnHand
 * @param {ActionParam.PrimitiveType<"integer">} [reorderPoint]
 * @param {ActionParam.PrimitiveType<"string">} skuRef
 * @param {ActionParam.PrimitiveType<"string">} [storageZone]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface adjustInventoryCount extends ActionDefinition<adjustInventoryCount.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'adjustInventoryCount';
    description: 'Update the physical quantity on hand for an inventory lot after a stocktake.';
    displayName: 'Adjust Inventory Count';
    modifiedEntities: {
      InventoryLot: {
        created: true;
        modified: false;
      };
    };
    parameters: adjustInventoryCount.ParamsDefinition;
    rid: 'ri.action.adjust-inventory-count';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'adjust-inventory-count';

    signatures: adjustInventoryCount.Signatures;
  };
  apiName: 'adjustInventoryCount';
  type: 'action';
  unsanitizedApiName: 'adjust-inventory-count';
  osdkMetadata: typeof $osdkMetadata;
}

export const adjustInventoryCount: adjustInventoryCount = {
  apiName: 'adjustInventoryCount',
  type: 'action',
  unsanitizedApiName: 'adjust-inventory-count',
  osdkMetadata: $osdkMetadata,
};
