export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4711" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-471-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityretailops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4711" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Retail Operations" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISIC Rev.5 4711 community retail operations covering SKU management, inventory tracking, point-of-sale transactions, and replenishment for independent grocers and cooperatives." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-retail-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductSku": "entityId",
  "InventoryLot": "entityId",
  "PointOfSaleTransaction": "entityId",
  "ReplenishmentOrder": "entityId",
  "RegulatoryAssessment": "entityId",
  "RetailOperator": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-new-sku": {
    "objectType": "ProductSku",
    "primaryKey": "entityId"
  },
  "adjust-inventory-count": {
    "objectType": "InventoryLot",
    "primaryKey": "entityId"
  },
  "post-sale-transaction": {
    "objectType": "PointOfSaleTransaction",
    "primaryKey": "entityId"
  },
  "submit-replenishment-order": {
    "objectType": "ReplenishmentOrder",
    "primaryKey": "entityId"
  },
  "run-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "entityId"
  },
  "deactivate-operator": {
    "objectType": "RetailOperator",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
