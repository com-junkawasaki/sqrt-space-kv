export const REPO_FULL_NAME = "com-junkawasaki/sqrt-space-kv" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-sqrt-space-kv-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.sqrtspacekv" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiSqrtSpaceKv" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sqrt-Space KV Cache Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the sqrt-space-kv memory-capability technique enabling LLM decode with sub-linear KV residency, covering residency policies, cost models, attention kernels, benchmark runs, and publicatio" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "sqrtSpaceKvToRepositoryAnchor",
    "fromObject": "ResidencyPolicy",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "sqrtSpaceKvToCanonicalParent",
    "fromObject": "ResidencyPolicy",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 20 as const;
export const SDK_PACKAGE_NAME = "@itonami/sqrt-space-kv-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResidencyPolicy": "entityId",
  "CostModel": "entityId",
  "AttentionKernel": "entityId",
  "BenchmarkRun": "entityId",
  "PublicationArtifact": "entityId",
  "GoldenFixture": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "promote-residency-policy": {
    "objectType": "ResidencyPolicy",
    "primaryKey": "entityId"
  },
  "recalibrate-cost-model": {
    "objectType": "CostModel",
    "primaryKey": "entityId"
  },
  "validate-attention-kernel": {
    "objectType": "AttentionKernel",
    "primaryKey": "entityId"
  },
  "publish-benchmark-run": {
    "objectType": "BenchmarkRun",
    "primaryKey": "entityId"
  },
  "archive-golden-fixture": {
    "objectType": "GoldenFixture",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
