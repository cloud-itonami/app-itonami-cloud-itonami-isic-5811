<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-isic-5811 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-581-v1`
- **Display Name**: ISIC-5811 Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `isic5811ToRepositoryAnchor` -> `gov.RepositoryAnchor`, `isic5811ToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 8 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `Isic5811SchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (ISIC-5811).
- `Isic5811ConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.SangyoKeizaiBunrui.
- `Isic5811CrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting ISIC-5811 concepts to external registries.
- `Isic5811Receipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for ISIC-5811.
