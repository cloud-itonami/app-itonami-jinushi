<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-jinushi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-jinushi-v1`
- **Display Name**: Jinushi Land Ownership Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `jinushiLandOwnershipToRepositoryAnchor` -> `gov.RepositoryAnchor`, `jinushiLandOwnershipToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `LandParcel` (PK: `entityId`) — A geospatial land parcel record ingested from NYC PLUTO, OSM, or WDQS sources and reconciled against ownership registries.
- `BuildingStructure` (PK: `entityId`) — A building footprint or structure record derived from OSM or NYC PLUTO, linked to its parent land parcel.
- `JurisdictionZone` (PK: `entityId`) — A geographic or regulatory jurisdiction zone (borough, council district, community board) used to scope parcel and building records.
- `ValueTrendRecord` (PK: `entityId`) — A computed value-trend data point for a land parcel, derived from DVF (deed transfer) values and market signals.
- `SocialSignal` (PK: `entityId`) — A social media or public signal related to land ownership, used as a corroborating input for reconciliation confidence.
- `CompanyLink` (PK: `entityId`) — A link between a land parcel and a corporate entity, derived from deed records or corporate registry lookups.
