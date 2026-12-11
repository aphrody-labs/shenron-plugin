<div align="center">

# Shenron — Open Dragon Ball Plugin & Public MCP

**Zero-dependency Dragon Ball encyclopedia, canon arbiter, trilingual lexicon, public REST API, and Streamable HTTP MCP for [dragonballfr.com](https://dragonballfr.com).**

Works on **Claude Web**, **Claude Desktop**, **Gemini Web**, **Claude Code**, **Cursor**, **Codex**, and **Antigravity CLI (`agy`)** — **no Bun, no Rust, no local binaries, and no git repo required.**

[![Release](https://img.shields.io/github/v/release/aphrody-labs/shenron-plugin?label=release&color=d97706)](https://github.com/aphrody-labs/shenron-plugin/releases/latest)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/runtime-zero--deps-10b981.svg)](#works-everywhere-zero-dependencies)
[![Skills](https://img.shields.io/badge/skills-11-10b981.svg)](#open-skills-11)
[![Sub-Agents](https://img.shields.io/badge/sub--agents-7-6366f1.svg)](#sub-agents-7)
[![MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP-f59e0b.svg)](https://dragonballfr.com/.well-known/mcp.json)
[![Docs](https://img.shields.io/badge/docs-docs.dragonballfr.com-111827.svg)](https://docs.dragonballfr.com)

[Works Everywhere](#works-everywhere-zero-dependencies) · [Open vs Dev Plugin](#open-plugin-vs-dev-plugin) · [Live DB Coverage](#live-database--rag-coverage) · [Skills](#open-skills-11) · [Sub-Agents](#sub-agents-7) · [Public API & SDK](#public-rest-api--sdk) · [Public MCP](#public-streamable-http-mcp)

</div>

---

## Works Everywhere (Zero Dependencies)

No Bun, no Node, no Rust, no local binary, and no API key required for public read-only Dragon Ball access.

### 1. Claude Web (claude.ai) & Claude Desktop — Remote MCP Connector

Connect directly to the public Streamable HTTP MCP server:

- **MCP Server URL:** `https://dragonballfr.com/mcp`
- **Authentication:** None (public read-only Dragon Ball tools, `CORS: *`)

In **Claude Desktop** (`claude_desktop_config.json`), **Cursor**, **Windsurf**, or **Codex**:

```json
{
  "mcpServers": {
    "shenron": {
      "type": "http",
      "url": "https://dragonballfr.com/mcp"
    }
  }
}
```

### 2. Claude Web Projects, Gemini Web Gems & ChatGPT (Zero Setup)

Download or attach the single self-contained knowledge file directly — no tools or runtime needed:

- **Direct download:** [`SHENRON-KNOWLEDGE.md`](https://github.com/aphrody-labs/shenron-plugin/releases/latest/download/SHENRON-KNOWLEDGE.md) (or raw file: [`SHENRON-KNOWLEDGE.md`](SHENRON-KNOWLEDGE.md))
- Includes the complete site architecture, live database coverage, 5-tier canon doctrine, verified public REST API endpoints, verified public MCP tools, and `@aphrody/shenron-client` SDK guide.
- Offline Markdown/JSON snapshots in `skills/*/references/` (`faits.md`, `doctrine.md`, `lexique-canonique.md`) can also be uploaded directly without running any script.

### 3. Claude Code (Plugin Marketplace)

```bash
claude plugin marketplace add aphrody-labs/shenron-plugin
claude plugin install shenron@shenron
```

### 4. Antigravity CLI (`agy`)

```bash
mkdir -p ~/.shenron-plugin && \
  curl -fsSL https://github.com/aphrody-labs/shenron-plugin/releases/latest/download/shenron-plugin-v1.4.7.tar.gz | \
  tar -xz -C ~/.shenron-plugin && \
  agy plugin install ~/.shenron-plugin/shenron
```

### 5. Turnkey Bun Setup & TypeScript / Edge SDK (Mandatory for Local Agents)

> **Rule for local/CLI AI agents**: install **Bun** first before running any local SDK script or tooling. Never use `node`, `npm`, `yarn`, or `pnpm`. (Web-only hosts like Claude Web and Gemini Web need no local install.)

```bash
# macOS / Linux (installs Bun if missing, then adds the SDK)
command -v bun >/dev/null 2>&1 || curl -fsSL https://bun.sh/install | bash
export PATH="$HOME/.bun/bin:$PATH"
bun --version && bun add @aphrody/shenron-client

# Windows (PowerShell):
# powershell -c "irm bun.sh/install.ps1 | iex"
# bun add @aphrody/shenron-client
```

---

## Open Plugin vs Dev Plugin

| Edition | Repository | Dependencies | Scope |
| --- | --- | --- | --- |
| **Open Plugin** *(this repo)* | [aphrody-labs/shenron-plugin](https://github.com/aphrody-labs/shenron-plugin) | **Zero** (pure Markdown/JSON + remote HTTP MCP) | Claude Web, Claude Desktop, Gemini Web, Claude Code, Cursor, Codex, `agy` — public Dragon Ball universe, wiki, manga, databooks, canon, lexicon, REST API & MCP |
| **Dev Plugin** | [aphrody-labs/shenron](https://github.com/aphrody-labs/shenron/tree/main/plugin) | Bun + optional `shenron-mcp` stdio binary | Monorepo contributors, codebase/design contracts, authenticated admin ops, local LLM gateway & corpus harvester |

---

## Live Database & RAG Coverage

Backed by **PostgreSQL 18 (`pgvector`) + Redis 8** on `api.dragonballfr.com` and Cloudflare Workers + R2 across `dragonballfr.com`, `tv.dragonballfr.com`, `docs.dragonballfr.com`, and `cdn.dragonballfr.com`.

| Domain | Live Records | Public Page | API / MCP Entrypoint |
| --- | ---: | --- | --- |
| **Anime Episodes (9 Series)** | **881** | [tv.dragonballfr.com](https://tv.dragonballfr.com/) | `GET /api/episodes` · `GET https://api.dragonballfr.com/api/v1/series` |
| **Movies, Specials & OVAs** | **28** | [tv.dragonballfr.com/movies](https://tv.dragonballfr.com/movies) | `GET /api/movies` |
| **Characters** | **683** | [dragonballfr.com/wiki/characters](https://dragonballfr.com/wiki/characters) | `GET /api/public/wiki/characters` · `dragonball.wiki_get` |
| **Sagas** | **41** | [dragonballfr.com/wiki/sagas](https://dragonballfr.com/wiki/sagas) | `GET /api/public/wiki/sagas` · `dragonball.wiki_list` |
| **Manga Volumes / Chapters** | **329** / **979** | [dragonballfr.com/wiki/manga](https://dragonballfr.com/wiki/manga) | `GET /api/manga` · `dragonball.manga_catalog` |
| **Official Databooks & Guides** | **448** | [dragonballfr.com/wiki/databooks](https://dragonballfr.com/wiki/databooks) | `GET /api/databooks` · `dragonball.databooks_search` |
| **Video Games** | **70** | [dragonballfr.com/wiki/games](https://dragonballfr.com/wiki/games) | `GET /api/public/wiki/games` |
| **Editorial Timeline Events** | **32** | [dragonballfr.com/timeline](https://dragonballfr.com/timeline) | `GET /api/timeline` · `dragonball.timeline` |
| **Official Indexed Sources** | **28** | [dragonballfr.com/sources/dragon-ball](https://dragonballfr.com/sources/dragon-ball) | `GET https://api.dragonballfr.com/api/v1/sources` · `dragonball.sources` |
| **Public Site Pages** | **113** | [dragonballfr.com/wiki](https://dragonballfr.com/wiki) | Full page map in [`references/architecture-site.md`](references/architecture-site.md) |

**9 Indexed Anime Series:** `DB` (153), `DBZ` (291), `DBZ_KAI` (97), `DBZ_KAI_FINAL` (70), `DBGT` (64), `DBS` (131), `SDBH` (48), `DB_DAIMA` (20), `DBS_BEERUS` (7).

**Offline Embedded Snapshots (Readable Without Bun or Network):**
- [`skills/dragon-ball/references/faits.md`](skills/dragon-ball/references/faits.md) (`faits.json`, rev `3b23ca81`, `2026-11-16`): **29** techniques, **40** official power levels, **5** multipliers, **3** zeni records, **8** proven Japanese spellings, **16** locations/items, **8** derived publications, **68** Akira Toriyama quotes.
- [`skills/dragon-ball-canon/references/doctrine.md`](skills/dragon-ball-canon/references/doctrine.md): **49** deterministic canon rules across 5 tiers (`CANON_ABSOLU`, `CANON_SUPERVISE`, `EXTENSION_OFFICIELLE`, `NON_CANON_DERIVE`, `APOCRYPHE_FANON`).
- [`skills/dragon-ball-japonais/references/lexique-canonique.md`](skills/dragon-ball-japonais/references/lexique-canonique.md) (`lexique-canonique.json`, rev `6ad93e79`, `2026-11-13`): **772** canonical Japanese / French / English Dragon Ball terms.

---

## Open Skills (11)

| Skill | Mode | Purpose |
| --- | --- | --- |
| [`dragon-ball`](skills/dragon-ball/SKILL.md) | Offline + Live | Sourced Dragon Ball facts (`faits.md` + live RAG/Wiki/Databooks/Manga) |
| [`dragon-ball-canon`](skills/dragon-ball-canon/SKILL.md) | Offline + Live | Deterministic 5-tier canon arbiter (`doctrine.md` + `/api/canon`) |
| [`dragon-ball-japonais`](skills/dragon-ball-japonais/SKILL.md) | Offline + Live | 772-term canonical Japanese/French/English lexicon & translation |
| [`dragon-ball-chronologie`](skills/dragon-ball-chronologie/SKILL.md) | Live | Timelines (`manga-canon`, `anime-toei`, `movies-dbz`, `xenoverse`), eras, sagas & battles |
| [`dragon-ball-tv-manga`](skills/dragon-ball-tv-manga/SKILL.md) | Live | 9 anime series (881 eps), 28 movies, Crunchyroll offers, 329 manga volumes, 448 databooks, 70 games |
| [`dragon-ball-api`](skills/dragon-ball-api/SKILL.md) | Live | Public REST API (`dragonballfr.com` / `api.dragonballfr.com`), OpenAPI 3.1 & `@aphrody/shenron-client` |
| [`dragon-ball-mcp`](skills/dragon-ball-mcp/SKILL.md) | Live | Streamable HTTP MCP (`https://dragonballfr.com/mcp`) setup & JSON-RPC 2.0 usage |
| [`databooks-ocr`](skills/databooks-ocr/SKILL.md) | Offline | Visual transcription of Japanese Dragon Ball databook scans into JSONL |
| [`toriyama-svg`](skills/toriyama-svg/SKILL.md) | Offline | Measured Toriyama-style vector assets, geometry & icons |
| [`toei-animation`](skills/toei-animation/SKILL.md) | Hybrid | Original sourced Dragon Ball animation workflows |
| [`source-of-truth`](skills/source-of-truth/SKILL.md) | Offline + Live | Snapshot provenance & drift verification (`references/instantane.json`) |

---

## Sub-Agents (7)

| Sub-Agent | File | Responsibility |
| --- | --- | --- |
| `dbfr-wiki` | [`agents/dbfr-wiki.md`](agents/dbfr-wiki.md) | Drafts and fact-checks Dragon Ball encyclopedia profiles from manga & databooks |
| `dbfr-canon` | [`agents/dbfr-canon.md`](agents/dbfr-canon.md) | Arbitrates canonicity with tier, score, Toriyama interviews & databook plates |
| `dbfr-chronologie` | [`agents/dbfr-chronologie.md`](agents/dbfr-chronologie.md) | Resolves timelines, watch/reading order, eras, sagas, battles & variants |
| `dbfr-tv-manga` | [`agents/dbfr-tv-manga.md`](agents/dbfr-tv-manga.md) | Researches the 9 anime series, 28 movies, Crunchyroll offers, manga & databooks |
| `dbfr-api-mcp` | [`agents/dbfr-api-mcp.md`](agents/dbfr-api-mcp.md) | Guides external agents and developers through REST API, OpenAPI 3.1, SDK & MCP |
| `dbfr-traducteur` | [`agents/dbfr-traducteur.md`](agents/dbfr-traducteur.md) | Translates Japanese Dragon Ball material using the 772-term attested lexicon |
| `dbfr-ocr` | [`agents/dbfr-ocr.md`](agents/dbfr-ocr.md) | Transcribes and audits Japanese databook scans offline without guessing |

---

## Public REST API & SDK

Docs: **[docs.dragonballfr.com](https://docs.dragonballfr.com)** · OpenAPI 3.1: **[dragonballfr.com/api/openapi.json](https://dragonballfr.com/api/openapi.json)** · Public DB Catalog: **[dragonballfr.com/api/catalog/db](https://dragonballfr.com/api/catalog/db)** · Protocols: **[api.dragonballfr.com/api/v1/protocols](https://api.dragonballfr.com/api/v1/protocols)** · TV Gallery: **[tv.dragonballfr.com/gallery](https://tv.dragonballfr.com/gallery)**

```ts
import { createShenronClient } from "@aphrody/shenron-client";

const client = createShenronClient({ baseUrl: "https://dragonballfr.com", locale: "en" });
const goku = await client.wiki.get("characters", "son-goku");
const canon = await client.canon.check("Broly");
```

Cross-platform CLI (Windows / macOS / Linux — zero `curl` required):

```bash
bunx @aphrody-labs/shenron-client health
bunx @aphrody-labs/shenron-client context character son-goku
bunx @aphrody-labs/shenron-client compose character son-goku --layout sheet --embed --out goku-sheet.svg
```

See [`references/api-rest.md`](references/api-rest.md), [`references/cdn-media.md`](references/cdn-media.md), [`references/client-sdk.md`](references/client-sdk.md), and [`references/architecture-site.md`](references/architecture-site.md).

---

## Public Streamable HTTP MCP

Endpoint: **`https://dragonballfr.com/mcp`** · Discovery: **[dragonballfr.com/.well-known/mcp.json](https://dragonballfr.com/.well-known/mcp.json)** · **[dragonballfr.com/api/mcp/card](https://dragonballfr.com/api/mcp/card)**

See [`references/mcp-tools.md`](references/mcp-tools.md) for the complete verified catalogue of public read-only Dragon Ball MCP tools.

---

## License

[Apache-2.0](LICENSE)
