<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/sqrt-space-kv — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-sqrt-space-kv-v1`
- **Display Name**: Sqrt-Space KV Cache Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `sqrtSpaceKvToRepositoryAnchor` -> `gov.RepositoryAnchor`, `sqrtSpaceKvToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 20 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ResidencyPolicy` (PK: `entityId`) — A configuration governing how KV cache entries are paged between device and host memory using sqrt-space mapping.
- `CostModel` (PK: `entityId`) — A predictive model estimating decode latency and memory overhead as a function of context length and residency ratio.
- `AttentionKernel` (PK: `entityId`) — An implementation of the sqrt-space attention mechanism in a specific language runtime (Python or Rust).
- `BenchmarkRun` (PK: `entityId`) — A single measured benchmark execution on specific hardware with a specific model and context configuration.
- `PublicationArtifact` (PK: `entityId`) — A publishable output such as the arXiv paper, HuggingFace model card, or ADR document.
- `GoldenFixture` (PK: `entityId`) — A reference output used for byte-identical regression testing across Python and Rust implementations.
