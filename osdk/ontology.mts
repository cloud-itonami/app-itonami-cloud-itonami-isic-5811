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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-5811 under ADR-2608130100 and ADR-0093.",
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

export const objBookTitle = defineObject({
  apiName: "BookTitle",
  displayName: "Book Title",
  pluralDisplayName: "Book Titles",
  description: "A registered book title under contract, verified in the store before any proposal may commit or escalate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    isbn: str(),
    authorName: str(),
    isVerified: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionRecord = defineObject({
  apiName: "ProductionRecord",
  displayName: "Production Record",
  pluralDisplayName: "Production Records",
  description: "A logged record of a book production event, approval-gated under Phase 1 rollout.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordType: str(),
    quantity: int(),
    loggedAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionOperation = defineObject({
  apiName: "ProductionOperation",
  displayName: "Production Operation",
  pluralDisplayName: "Production Operations",
  description: "A scheduled production operation tied to a book title, available under Phase 2 rollout.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    scheduledDate: ts(),
    estimatedCost: dbl(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDistributionCoordination = defineObject({
  apiName: "DistributionCoordination",
  displayName: "Distribution Coordination",
  pluralDisplayName: "Distribution Coordinations",
  description: "A coordination record for distributing a book title to retail or wholesale channels.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    channel: str(),
    targetRegion: str(),
    shippedQuantity: int(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContentConcernFlag = defineObject({
  apiName: "ContentConcernFlag",
  displayName: "Content Concern Flag",
  pluralDisplayName: "Content Concern Flags",
  description: "A flag raised to indicate a content concern requiring editorial review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severity: str(),
    raisedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A decision record produced by the Governor after structured oversight of a proposal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    confidenceScore: dbl(),
    decidedAt: ts(),
    governorPhase: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTitleHasProductionRecords = defineLink({
  apiName: "titleHasProductionRecords",
  one: {
    object: objBookTitle,
    metadata: {
      apiName: "productionRecords",
      displayName: "productionRecords",
      pluralDisplayName: "productionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionRecord,
    metadata: {
      apiName: "title",
      displayName: "title",
      pluralDisplayName: "title",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTitleHasProductionOperations = defineLink({
  apiName: "titleHasProductionOperations",
  one: {
    object: objBookTitle,
    metadata: {
      apiName: "productionOperations",
      displayName: "productionOperations",
      pluralDisplayName: "productionOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionOperation,
    metadata: {
      apiName: "title",
      displayName: "title",
      pluralDisplayName: "title",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTitleHasDistributionCoordination = defineLink({
  apiName: "titleHasDistributionCoordination",
  one: {
    object: objBookTitle,
    metadata: {
      apiName: "distributionCoordination",
      displayName: "distributionCoordination",
      pluralDisplayName: "distributionCoordination",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDistributionCoordination,
    metadata: {
      apiName: "title",
      displayName: "title",
      pluralDisplayName: "title",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTitleHasContentConcernFlags = defineLink({
  apiName: "titleHasContentConcernFlags",
  one: {
    object: objBookTitle,
    metadata: {
      apiName: "contentConcernFlags",
      displayName: "contentConcernFlags",
      pluralDisplayName: "contentConcernFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContentConcernFlag,
    metadata: {
      apiName: "title",
      displayName: "title",
      pluralDisplayName: "title",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalYieldsGovernanceDecision = defineLink({
  apiName: "proposalYieldsGovernanceDecision",
  one: {
    object: objProductionRecord,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "sourceRecord",
      displayName: "sourceRecord",
      pluralDisplayName: "sourceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogProductionRecord = defineCreateObjectAction({
  objectType: objProductionRecord,
  apiName: "log-production-record",
  displayName: "Log Production Record",
  description: "Log a new book production event against a verified title. Approval-gated under Phase 1.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordType: reqStr(),
    quantity: reqInt(),
    loggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleProductionOperation = defineCreateObjectAction({
  objectType: objProductionOperation,
  apiName: "schedule-production-operation",
  displayName: "Schedule Production Operation",
  description: "Schedule a production operation for a book title. Approval-gated under Phase 2.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    scheduledDate: reqTs(),
    estimatedCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateDistribution = defineCreateObjectAction({
  objectType: objDistributionCoordination,
  apiName: "coordinate-distribution",
  displayName: "Coordinate Distribution",
  description: "Initiate distribution coordination for a book title to a target channel and region. Approval-gated under Phase 2.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    channel: reqStr(),
    targetRegion: reqStr(),
    shippedQuantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagContentConcern = defineCreateObjectAction({
  objectType: objContentConcernFlag,
  apiName: "flag-content-concern",
  displayName: "Flag Content Concern",
  description: "Raise a content concern flag on a book title for editorial review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severity: reqStr(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyBookTitle = defineCreateObjectAction({
  objectType: objBookTitle,
  apiName: "verify-book-title",
  displayName: "Verify Book Title",
  description: "Mark a book title as registered and verified in the store, satisfying the HARD governor check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    isbn: reqStr(),
    authorName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "record-governance-decision",
  displayName: "Record Governance Decision",
  description: "Record the Governor's decision (commit, hold, or escalate) on a proposal after structured oversight.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    confidenceScore: reqDbl(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
