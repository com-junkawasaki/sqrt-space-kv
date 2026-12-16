import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objResidencyPolicy = defineObject({
  apiName: "ResidencyPolicy",
  displayName: "Residency Policy",
  pluralDisplayName: "Residency Policys",
  description: "A configuration governing how KV cache entries are paged between device and host memory using sqrt-space mapping.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    sqrtExponent: dbl(),
    pagingEnabled: bool(),
    residentBudgetBytes: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCostModel = defineObject({
  apiName: "CostModel",
  displayName: "Cost Model",
  pluralDisplayName: "Cost Models",
  description: "A predictive model estimating decode latency and memory overhead as a function of context length and residency ratio.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelFamily: str(),
    baseDecodeMs: dbl(),
    slowdownFactor: dbl(),
    memoryOverheadRatio: dbl(),
    calibratedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttentionKernel = defineObject({
  apiName: "AttentionKernel",
  displayName: "Attention Kernel",
  pluralDisplayName: "Attention Kernels",
  description: "An implementation of the sqrt-space attention mechanism in a specific language runtime (Python or Rust).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    languageRuntime: str(),
    sourceFilePath: str(),
    goldenTestPassing: bool(),
    lastModified: ts(),
    testCoveragePercent: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBenchmarkRun = defineObject({
  apiName: "BenchmarkRun",
  displayName: "Benchmark Run",
  pluralDisplayName: "Benchmark Runs",
  description: "A single measured benchmark execution on specific hardware with a specific model and context configuration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hardwarePlatform: str(),
    modelName: str(),
    contextLengthTokens: int(),
    decodeThroughputTps: dbl(),
    peakResidentMemoryMiB: dbl(),
    runTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationArtifact = defineObject({
  apiName: "PublicationArtifact",
  displayName: "Publication Artifact",
  pluralDisplayName: "Publication Artifacts",
  description: "A publishable output such as the arXiv paper, HuggingFace model card, or ADR document.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactType: str(),
    filePath: str(),
    publicationStatus: str(),
    versionTag: str(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGoldenFixture = defineObject({
  apiName: "GoldenFixture",
  displayName: "Golden Fixture",
  pluralDisplayName: "Golden Fixtures",
  description: "A reference output used for byte-identical regression testing across Python and Rust implementations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fixturePath: str(),
    checksumSha256: str(),
    tokenCount: int(),
    byteIdenticalVerified: bool(),
    lastValidated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPolicyGovernsBenchmark = defineLink({
  apiName: "policyGovernsBenchmark",
  one: {
    object: objResidencyPolicy,
    metadata: {
      apiName: "governedBenchmarkRuns",
      displayName: "governedBenchmarkRuns",
      pluralDisplayName: "governedBenchmarkRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBenchmarkRun,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCostModelCalibratesKernel = defineLink({
  apiName: "costModelCalibratesKernel",
  one: {
    object: objCostModel,
    metadata: {
      apiName: "calibratedKernels",
      displayName: "calibratedKernels",
      pluralDisplayName: "calibratedKernels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttentionKernel,
    metadata: {
      apiName: "calibratingCostModel",
      displayName: "calibratingCostModel",
      pluralDisplayName: "calibratingCostModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKernelValidatedByFixture = defineLink({
  apiName: "kernelValidatedByFixture",
  one: {
    object: objAttentionKernel,
    metadata: {
      apiName: "validatedFixtures",
      displayName: "validatedFixtures",
      pluralDisplayName: "validatedFixtures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGoldenFixture,
    metadata: {
      apiName: "validatingKernel",
      displayName: "validatingKernel",
      pluralDisplayName: "validatingKernel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBenchmarkSupportsArtifact = defineLink({
  apiName: "benchmarkSupportsArtifact",
  one: {
    object: objBenchmarkRun,
    metadata: {
      apiName: "supportingBenchmarks",
      displayName: "supportingBenchmarks",
      pluralDisplayName: "supportingBenchmarks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationArtifact,
    metadata: {
      apiName: "supportedArtifact",
      displayName: "supportedArtifact",
      pluralDisplayName: "supportedArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFixtureAnchorsBenchmark = defineLink({
  apiName: "fixtureAnchorsBenchmark",
  one: {
    object: objGoldenFixture,
    metadata: {
      apiName: "anchoredBenchmarkRuns",
      displayName: "anchoredBenchmarkRuns",
      pluralDisplayName: "anchoredBenchmarkRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBenchmarkRun,
    metadata: {
      apiName: "anchoringFixture",
      displayName: "anchoringFixture",
      pluralDisplayName: "anchoringFixture",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "sqrtSpaceKvToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "sqrtSpaceKvGovernedRecords",
      displayName: "sqrtSpaceKvGovernedRecords",
      pluralDisplayName: "sqrtSpaceKvGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResidencyPolicy,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "sqrtSpaceKvToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "sqrtSpaceKvDomainItems",
      displayName: "sqrtSpaceKvDomainItems",
      pluralDisplayName: "sqrtSpaceKvDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResidencyPolicy,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPromoteResidencyPolicy = defineCreateObjectAction({
  objectType: objResidencyPolicy,
  apiName: "promote-residency-policy",
  displayName: "Promote Residency Policy",
  description: "Promote a residency policy from experimental to production status, enabling it to govern benchmark runs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    sqrtExponent: reqDbl(),
    pagingEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecalibrateCostModel = defineCreateObjectAction({
  objectType: objCostModel,
  apiName: "recalibrate-cost-model",
  displayName: "Recalibrate Cost Model",
  description: "Trigger a recalibration of the cost model against the latest benchmark measurements to update slowdown and memory overhead estimates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelFamily: reqStr(),
    baseDecodeMs: reqDbl(),
    slowdownFactor: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateAttentionKernel = defineCreateObjectAction({
  objectType: objAttentionKernel,
  apiName: "validate-attention-kernel",
  displayName: "Validate Attention Kernel",
  description: "Run golden regression tests against the attention kernel and update the goldenTestPassing and testCoveragePercent properties.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    languageRuntime: reqStr(),
    sourceFilePath: reqStr(),
    goldenTestPassing: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishBenchmarkRun = defineCreateObjectAction({
  objectType: objBenchmarkRun,
  apiName: "publish-benchmark-run",
  displayName: "Publish Benchmark Run",
  description: "Mark a benchmark run as ready for inclusion in publication artifacts, linking it to the corresponding arXiv paper or model card.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hardwarePlatform: reqStr(),
    modelName: reqStr(),
    contextLengthTokens: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveGoldenFixture = defineCreateObjectAction({
  objectType: objGoldenFixture,
  apiName: "archive-golden-fixture",
  displayName: "Archive Golden Fixture",
  description: "Archive a golden fixture when it is no longer needed for active regression testing, preserving it for historical reproducibility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fixturePath: reqStr(),
    checksumSha256: reqStr(),
    tokenCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
