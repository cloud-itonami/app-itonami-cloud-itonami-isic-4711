import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4711 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProductSku = defineObject({
  apiName: "ProductSku",
  displayName: "Product SKU",
  pluralDisplayName: "Product SKUs",
  description: "A stock-keeping unit representing a single sellable product with barcode, pricing, and category metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eanBarcode: str(),
    productName: str(),
    categoryCode: str(),
    unitPrice: dbl(),
    isPerishable: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInventoryLot = defineObject({
  apiName: "InventoryLot",
  displayName: "Inventory Lot",
  pluralDisplayName: "Inventory Lots",
  description: "A batch of physical stock for a given SKU with quantity, expiry, and storage location tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skuRef: str(),
    quantityOnHand: int(),
    expiryDate: ts(),
    storageZone: str(),
    reorderPoint: int(),
    lastCountedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPointOfSaleTransaction = defineObject({
  apiName: "PointOfSaleTransaction",
  displayName: "Point-of-Sale Transaction",
  pluralDisplayName: "Point-of-Sale Transactions",
  description: "A completed sale event recording line items, payment method, and regulatory compliance status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transactionTimestamp: ts(),
    totalAmount: dbl(),
    paymentMethod: str(),
    isRegulatoryCompliant: bool(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReplenishmentOrder = defineObject({
  apiName: "ReplenishmentOrder",
  displayName: "Replenishment Order",
  pluralDisplayName: "Replenishment Orders",
  description: "A purchase order or restock commitment triggered when inventory falls below the reorder point.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skuRef: str(),
    orderQuantity: int(),
    supplierName: str(),
    status: str(),
    expectedDelivery: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "A per-jurisdiction consumer-protection and unit-pricing compliance evaluation for a product or transaction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    assessmentTimestamp: ts(),
    complianceScore: dbl(),
    isCompliant: bool(),
    violationDetails: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRetailOperator = defineObject({
  apiName: "RetailOperator",
  displayName: "Retail Operator",
  pluralDisplayName: "Retail Operators",
  description: "An individual or entity authorized to operate the retail business, manage inventory, and process transactions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    role: str(),
    isActive: bool(),
    certifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSkuHasInventoryLot = defineLink({
  apiName: "skuHasInventoryLot",
  one: {
    object: objProductSku,
    metadata: {
      apiName: "inventoryLots",
      displayName: "inventoryLots",
      pluralDisplayName: "inventoryLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryLot,
    metadata: {
      apiName: "productSku",
      displayName: "productSku",
      pluralDisplayName: "productSku",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTransactionContainsSku = defineLink({
  apiName: "transactionContainsSku",
  one: {
    object: objPointOfSaleTransaction,
    metadata: {
      apiName: "lineItems",
      displayName: "lineItems",
      pluralDisplayName: "lineItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductSku,
    metadata: {
      apiName: "transactions",
      displayName: "transactions",
      pluralDisplayName: "transactions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReplenishmentForSku = defineLink({
  apiName: "replenishmentForSku",
  one: {
    object: objReplenishmentOrder,
    metadata: {
      apiName: "replenishmentOrders",
      displayName: "replenishmentOrders",
      pluralDisplayName: "replenishmentOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductSku,
    metadata: {
      apiName: "productSku",
      displayName: "productSku",
      pluralDisplayName: "productSku",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentCoversTransaction = defineLink({
  apiName: "assessmentCoversTransaction",
  one: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPointOfSaleTransaction,
    metadata: {
      apiName: "transaction",
      displayName: "transaction",
      pluralDisplayName: "transaction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorExecutedTransaction = defineLink({
  apiName: "operatorExecutedTransaction",
  one: {
    object: objRetailOperator,
    metadata: {
      apiName: "executedTransactions",
      displayName: "executedTransactions",
      pluralDisplayName: "executedTransactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPointOfSaleTransaction,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterNewSku = defineCreateObjectAction({
  objectType: objProductSku,
  apiName: "register-new-sku",
  displayName: "Register New SKU",
  description: "Create a new product SKU record with barcode validation and initial pricing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eanBarcode: reqStr(),
    productName: reqStr(),
    categoryCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdjustInventoryCount = defineCreateObjectAction({
  objectType: objInventoryLot,
  apiName: "adjust-inventory-count",
  displayName: "Adjust Inventory Count",
  description: "Update the physical quantity on hand for an inventory lot after a stocktake.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    skuRef: reqStr(),
    quantityOnHand: reqInt(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPostSaleTransaction = defineCreateObjectAction({
  objectType: objPointOfSaleTransaction,
  apiName: "post-sale-transaction",
  displayName: "Post Sale Transaction",
  description: "Record a completed point-of-sale transaction and trigger regulatory compliance checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transactionTimestamp: reqTs(),
    totalAmount: reqDbl(),
    paymentMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitReplenishmentOrder = defineCreateObjectAction({
  objectType: objReplenishmentOrder,
  apiName: "submit-replenishment-order",
  displayName: "Submit Replenishment Order",
  description: "Create and submit a restock order when inventory falls below the reorder point.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    skuRef: reqStr(),
    orderQuantity: reqInt(),
    supplierName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "run-regulatory-assessment",
  displayName: "Run Regulatory Assessment",
  description: "Execute a jurisdiction-specific consumer-protection and unit-pricing compliance evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    assessmentTimestamp: reqTs(),
    complianceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateOperator = defineCreateObjectAction({
  objectType: objRetailOperator,
  apiName: "deactivate-operator",
  displayName: "Deactivate Operator",
  description: "Revoke an operator's active status and prevent further transaction processing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    role: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
