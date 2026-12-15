export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5811" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-581-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bookpublishingoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5811" as const;
export const ONTOLOGY_DISPLAY_NAME = "Book Publishing Back-Office Ontology" as const;
export const ONTOLOGY_SUMMARY = "Coordination-only ontology for book publishing back-office operations governed by a structured oversight pipeline: proposal → advise → govern → decide → commit|hold|escalate." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/book-publishing-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BookTitle": "entityId",
  "ProductionRecord": "entityId",
  "ProductionOperation": "entityId",
  "DistributionCoordination": "entityId",
  "ContentConcernFlag": "entityId",
  "GovernanceDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-record": {
    "objectType": "ProductionRecord",
    "primaryKey": "entityId"
  },
  "schedule-production-operation": {
    "objectType": "ProductionOperation",
    "primaryKey": "entityId"
  },
  "coordinate-distribution": {
    "objectType": "DistributionCoordination",
    "primaryKey": "entityId"
  },
  "flag-content-concern": {
    "objectType": "ContentConcernFlag",
    "primaryKey": "entityId"
  },
  "verify-book-title": {
    "objectType": "BookTitle",
    "primaryKey": "entityId"
  },
  "record-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
