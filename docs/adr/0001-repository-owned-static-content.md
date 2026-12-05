---
status: accepted
---

# Repository-owned static content over live platform sync

Although this site is built as a fully automated showcase for SoFa, all editorial content for the four Chapters (LinkedIn career milestones, SoFa pitch, MobyGames credits, and Patreon messaging) is stored statically as typed data inside the repository rather than scraped or synced live from external platforms. LinkedIn actively blocks scraping and lacks a simple personal-profile API, while MobyGames and Patreon require credentials and rate-limit handling; keeping automation strictly in the SoFa build-test-deploy pipeline eliminates runtime breakage and secret management while leaving room to add API enrichment later.

## Considered Options

- **Live scraping / API sync for all four platforms**: Rejected due to LinkedIn anti-scraping restrictions, credential overhead, and fragile external dependencies.
- **Hybrid static + live GitHub/MobyGames API enrichment**: Deferred past v1 so the initial SoFa testbed focuses on end-to-end delivery reliability without external API flakiness.
