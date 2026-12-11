# Shenron — Standalone Dragon Ball Knowledge Pack (Claude Web, Gemini Web, ChatGPT & Desktop)

> **Zero dependencies**: upload this single file into **Claude Web Projects**, **Gemini Web Gems**, **Claude Desktop**, or **ChatGPT**. No Bun, no CLI, no local binaries, and no git repo required.
>
> - Public Website: https://dragonballfr.com · TV: https://tv.dragonballfr.com
> - Public REST API & OpenAPI 3.1: https://docs.dragonballfr.com · https://dragonballfr.com/api/openapi.json
> - Public Streamable HTTP MCP (No Auth, CORS `*`): https://dragonballfr.com/mcp · Card: https://dragonballfr.com/.well-known/mcp.json
> - Complete Machine-Readable JSON Export: https://github.com/aphrody-labs/shenron-plugin/releases/latest/download/dragon-ball-complete.json
> - Open Plugin Repo: https://github.com/aphrody-labs/shenron-plugin
> - Dev / Maintainer Plugin: https://github.com/aphrody-labs/shenron/tree/main/plugin

## Grounding & Evidence Rules

1. **Never invent Dragon Ball facts.** Tag every claim as `established (snapshot)`, `established (live)`, or `unestablished` and cite a primary source (manga volume/chapter, Shueisha databook plate, Akira Toriyama interview, or `dragonballfr.com` URL).
2. **Source hierarchy**: Akira Toriyama's 42-volume manga > official Shueisha databooks (*Daizenshuu*, *Chouzenshuu*, *Super Exciting Guide*) & Toriyama interviews > anime & movies > video games. **Fandom wikis are strictly forbidden.**
3. Keep manga, anime, movie, and video game continuities distinct.

---

# Shenron Architecture, Database & Public Page Map

Standalone architectural reference for **dragonballfr.com** — everything an external developer or AI agent needs to understand the platform without cloning the Shenron repository.

## Production Surfaces

| Surface | Hostname | Runtime & Role |
| --- | --- | --- |
| **Main Web App & Wiki** | `https://dragonballfr.com` | Cloudflare Worker (`shenron-site`, vinext + Hyperdrive) serving all wiki, manga, databooks, canon, timeline, search, and public edge API routes |
| **TV & Episodes Portal** | `https://tv.dragonballfr.com` | Dedicated Dragon Ball anime, movies, and timeline streaming interface |
| **Native Rust API & MCP** | `https://api.dragonballfr.com` | Unified Rust server (`shenron-api` + `shenron-mcp`) on `n3` behind Cloudflare Tunnel, backed by **PostgreSQL 18 (`pgvector`)** and **Redis 8** |
| **API & SDK Docs** | `https://docs.dragonballfr.com` | Cloudflare Workers Static Assets (`shenron-docs`) built from MDX to JSX + live `/openapi.json` |
| **Immutable Media CDN** | `https://cdn.dragonballfr.com` | Cloudflare Worker (`shenron-cdn`) backed by Cloudflare R2 (images, covers, plates, assets, `CORS: *`) |
| **Public Streamable HTTP MCP** | `https://dragonballfr.com/mcp` | Remote MCP server (`/.well-known/mcp.json`, `/api/mcp/card`) exposing public read-only Dragon Ball tools with `CORS: *` |

## Live PostgreSQL 18 Catalog (`GET https://api.dragonballfr.com/api/public/vfs/info`)

| Dataset | Live Records | API / Page |
| --- | ---: | --- |
| Anime Episodes (9 series) | **881** | `/api/episodes` · `https://tv.dragonballfr.com/` |
| Movies, TV Specials & OVAs | **28** | `/api/movies` · `https://tv.dragonballfr.com/movies` |
| Wiki Characters | **683** | `/api/public/wiki/characters` · `https://dragonballfr.com/wiki/characters` |
| Sagas | **41** | `/api/public/wiki/sagas` · `https://dragonballfr.com/wiki/sagas` |
| Manga Volumes / Chapters | **329** / **979** | `/api/manga` · `https://dragonballfr.com/wiki/manga` |
| Official Databooks & Guides | **448** | `/api/databooks` · `https://dragonballfr.com/wiki/databooks` |
| Video Games | **70** | `/api/public/wiki/games` · `https://dragonballfr.com/wiki/games` |
| Editorial Timeline Events | **32** | `/api/timeline` · `https://dragonballfr.com/timeline` |
| Official Indexed External Sources | **28** | `/api/v1/sources` · `https://dragonballfr.com/sources/dragon-ball` |

## Public Website Page Map (`dragonballfr.com`)

### Encyclopedia & Lore
- `/wiki` — Encyclopedia hub
- `/wiki/characters`, `/wiki/characters/[slug]` — 683 character profiles
- `/wiki/sagas`, `/wiki/sagas/[slug]` — 41 sagas
- `/wiki/arcs`, `/wiki/arcs/[slug]` — Story arcs
- `/wiki/transformations`, `/wiki/transformations/[slug]` — Forms and transformations
- `/wiki/techniques`, `/wiki/techniques/[slug]` — Combat techniques & Ki arts
- `/wiki/races`, `/wiki/races/[slug]` — Species & races
- `/wiki/items`, `/wiki/items/[slug]` — Artifacts, Dragon Balls, items
- `/wiki/locations`, `/wiki/locations/[slug]` — Planets, realms, universes
- `/wiki/dragons` — Eternal Dragons (Shenron, Porunga, Super Shenron, etc.)
- `/wiki/power-levels` — Official sourced power levels (Scouters & guides)
- `/wiki/canon` — Deterministic Dragon Ball canon arbiter & doctrine
- `/wiki/search` — Full wiki search

### Books, Interviews & Creators
- `/wiki/manga`, `/wiki/manga/volume/[id]`, `/wiki/manga/[id]` — 329 volumes, 979 chapters
- `/wiki/databooks`, `/wiki/databooks/[id]` — 448 official databooks, artbooks & guides (`/databooks` redirects 308 here)
- `/wiki/interviews`, `/wiki/interviews/[slug]`, `/wiki/toriyama` — Akira Toriyama & staff interviews
- `/wiki/contributors`, `/wiki/contributors/[slug]`, `/wiki/staff` — Authors, editors, animators, composers, voice actors
- `/wiki/music`, `/wiki/games`, `/wiki/cards`, `/wiki/gifs` — Music, 70 video games, cards, GIFs

### Anime, Movies & Timeline
- `https://tv.dragonballfr.com/` — Anime hub across all 9 series (`/episodes` redirects 308 here)
- `https://tv.dragonballfr.com/movies` — 28 movies, OVAs & TV specials
- `https://tv.dragonballfr.com/timeline` & `https://dragonballfr.com/timeline` — Official chronological order

### RAG, Sources & Community
- `/ask` — Grounded Dragon Ball Q&A
- `/sources`, `/sources/dragon-ball`, `/sources/dragon-ball/[sourceId]` — 28 official indexed sources
- `/news`, `/leaderboard`, `/rankings`, `/tierlists`, `/stats`, `/catalog`

---

# Dragon Ball Universe Compendium (Verified from Shenron DB & Snapshots)

Generated directly from live PostgreSQL 18 (`api.dragonballfr.com`) and Shenron's sourced embedded snapshots (`faits.json` rev `3b23ca81`, `lexique-canonique.json` rev `6ad93e79`).

## Unified Canonical Timeline (Age 737 - Age 784)

| Year | Canonical Event | Saga |
| --- | --- | --- |
| **Age 737** | Birth of Kakarotto (Son Goku) and destruction of Planet Vegeta | Bardock / Saiyans |
| **Age 749** | Bulma meets Son Goku at Mount Paozu | Dragon Ball Hunt |
| **Age 753** | 22nd Tenkaichi Budokai and defeat of King Piccolo | Piccolo Daimao |
| **Age 761** | Arrival of Raditz on Earth | Saiyans |
| **Age 762** | Battle on Namek and awakening of Super Saiyan | Namek / Frieza |
| **Age 767** | Cell Games and Son Gohan Super Saiyan 2 | Androids / Cell |
| **Age 774** | Awakening and defeat of Majin Buu via Genkidama | Majin Buu |
| **Age 778** | Awakening of God of Destruction Beerus | Battle of Gods / `DBS_BEERUS` |
| **Age 784** | 28th Tenkaichi Budokai and Goku departing with Uub | Original Manga Epilogue |

## All 9 Indexed Anime Series (881 Episodes)

| Code | Slug | Episodes |
| --- | --- | ---: |
| `DBS_BEERUS` | `dragon-ball-super-beerus` | 7 |
| `DB_DAIMA` | `dragon-ball-daima` | 20 |
| `DB` | `dragon-ball` | 153 |
| `DBZ` | `dragon-ball-z` | 291 |
| `DBZ_KAI` | `dragon-ball-z-kai` | 97 |
| `DBZ_KAI_FINAL` | `dragon-ball-z-kai-final-chapters` | 70 |
| `DBGT` | `dragon-ball-gt` | 64 |
| `DBS` | `dragon-ball-super` | 131 |
| `SDBH` | `super-dragon-ball-heroes` | 48 |

## Indexed Movies, Specials & OVAs (28)

- **La Légende de Shenron** — `https://tv.dragonballfr.com/movies`
- **Le Château du démon** — `https://tv.dragonballfr.com/movies`
- **L'Aventure mystique** — `https://tv.dragonballfr.com/movies`
- **À la poursuite de Garlic** — `https://tv.dragonballfr.com/movies`
- **Le Robot des glaces** — `https://tv.dragonballfr.com/movies`
- **Le Combat fratricide** — `https://tv.dragonballfr.com/movies`
- **Dragon Ball Z : Bardock — Le Père de Goku** — `https://tv.dragonballfr.com/movies`
- **La Menace de Namek** — `https://tv.dragonballfr.com/movies`
- **La Revanche de Cooler** — `https://tv.dragonballfr.com/movies`
- **Cent mille guerriers de métal** — `https://tv.dragonballfr.com/movies`
- **L'Offensive des cyborgs** — `https://tv.dragonballfr.com/movies`
- **L'Histoire de Trunks** — `https://tv.dragonballfr.com/movies`
- **Broly le super guerrier** — `https://tv.dragonballfr.com/movies`
- **Les Mercenaires de l'espace** — `https://tv.dragonballfr.com/movies`
- **Le Plan d'anéantissement des Saïyens** — `https://tv.dragonballfr.com/movies`
- **Rivaux dangereux** — `https://tv.dragonballfr.com/movies`
- **Attaque Super Warrior !** — `https://tv.dragonballfr.com/movies`
- **Fusions** — `https://tv.dragonballfr.com/movies`
- **L'Attaque du dragon** — `https://tv.dragonballfr.com/movies`
- **L'Armée du Ruban Rouge** — `https://tv.dragonballfr.com/movies`
- **Dragon Ball GT : Cent ans après** — `https://tv.dragonballfr.com/movies`
- **Salut ! Son Gokû et ses amis sont de retour !!** — `https://tv.dragonballfr.com/movies`
- **Dragon Ball : Le Plan d'anéantissement des Super Saïyens** — `https://tv.dragonballfr.com/movies`
- **Dragon Ball: Episode of Bardock** — `https://tv.dragonballfr.com/movies`
- **Dragon Ball Z: Battle of Gods** — `https://tv.dragonballfr.com/movies`
- **Dragon Ball Z : La Résurrection de 'F'** — `https://tv.dragonballfr.com/movies`
- **Dragon Ball Super: Broly** — `https://tv.dragonballfr.com/movies`
- **Dragon Ball Super: Super Hero** — `https://tv.dragonballfr.com/movies`

## Indexed Sagas (41)

- **Saga de Pilaf**
- **Saga Saiyan**
- **Saga Black Star Dragon Balls**
- **Saga Battle of Gods**
- **Saga Daima**
- **Super Dragon Ball Heroes**
- **Récit de Jump Force**
- **Dragon Ball Z: The Real 4-D at Super Tenkaichi Budokai**
- **Saga 21e Tenkaichi Budôkai**
- **Saga Baby**
- **Saga Résurrection F**
- **Saga Bardock**
- **Saga de la Planète Prison**
- **Saga Armée du Red Ribbon**
- **Saga Namek**
- **Saga Super C-17**
- **Saga Univers 6**
- **Saga de la Création de l’Univers**
- **Saga Baba la Voyante**
- **Saga Dragons Maléfiques**
- **Saga Trunks du Futur (Black Goku)**
- **Saga Freezer**
- **Saga de la Nouvelle Guerre spatio-temporelle**
- **Saga 22e Tournoi (Tenshinhan)**
- **Saga Retour sur Terre**
- **Saga Survie de l'Univers**
- **Saga de la Mission Big Bang**
- **Saga Piccolo Daimaô**
- **Saga Cyborg**
- **Saga Broly**
- **Saga de la Kaïoshin du Temps**
- **Saga 23e Tenkaichi Budôkai**
- **Saga Cell**
- **Saga Moro**
- **Saga Patrouille Galactique**
- **Saga Great Saiyaman**
- **Saga Granolah le survivant**
- **Saga Majin Boo**
- **Saga Super Hero**
- **Saga Black Freezer**
- **Salut ! Son Gokû et ses amis sont de retour !! (OAV 2008)**

## Official Power Levels (40 Sourced Records in `faits.json`)

| Subject | Value | Source |
| --- | --- | --- |
| Fermier au fusil | 5 | Manga Ch. 195 |
| Son Goku | 334 | Manga Ch. 199 |
| Piccolo | 322 | Manga Ch. 199 |
| Piccolo | 1440 | Manga Ch. 201 |
| Son Goku | 924 | Manga Ch. 201 |
| Son Gohan | 1307 | Manga Ch. 203 |
| Raditz | 1500 | Daizenshuu 7 (1200 Manga) |
| Saibaiman | 1200 | Manga Ch. 214 |
| Krilin | 1770 | Daizenshuu 7 |
| Yamcha | 1480 | Daizenshuu 7 |
| Tenshinhan | 1830 | Daizenshuu 7 |
| Chaozu | 610 | Daizenshuu 7 |
| Piccolo | 3500 | Daizenshuu 7 |
| Nappa | 4000 | Daizenshuu 7 |
| Son Goku | 5000 | Manga Ch. 222 |
| Son Goku | 8000 | Manga Ch. 224 |
| Son Goku | 24000 | Manga Ch. 229 / Daizenshuu 7 |
| Son Goku | 32000 | Manga Ch. 231 / Daizenshuu 7 |
| Vegeta | 18000 | Manga Ch. 228 / Daizenshuu 7 |
| Vegeta | 180000 | Manga Ch. 233 / Daizenshuu 7 |
| Vegeta | 24000 | Manga Ch. 249 |
| Kiwi | 18000 | Manga Ch. 249 |
| Dodoria | 22000 | Daizenshuu 7 |
| Zarbon | 23000 | Daizenshuu 7 |
| Vegeta | 30000 | Manga Ch. 265 |
| Guerriers Nameks | 3000 | Manga Ch. 253 |
| Nail | 42000 | Manga Ch. 286 |
| Son Goku | 90000 | Manga Ch. 279 / Daizenshuu 7 |
| Son Goku | 180000 | Manga Ch. 284 |
| Capitaine Ginyu | 120000 | Manga Ch. 284 |
| Freezer | 530000 | Manga Ch. 286 |
| Freezer | 1000000 | Manga Ch. 296 (plus d'un million) |
| Piccolo | 1200000 | Daizenshuu 7 |
| Vegeta | 2500000 | Daizenshuu 7 |
| Son Goku | 3000000 | Daizenshuu 7 |
| Son Goku | 30000000 | Daizenshuu 7 |
| Son Goku | 60000000 | Daizenshuu 7 |
| Freezer | 60000000 | Daizenshuu 7 |
| Freezer | 120000000 | Daizenshuu 7 |
| Son Goku | 150000000 | Daizenshuu 7 (p. 83) |

## Official Techniques (29 Sourced Records in `faits.json`)

| Name | Japanese / Reading | Source |
| --- | --- | --- |
| Kamehameha | かめはめ波 | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Super Kamehameha | 超かめはめ波 | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Genkidama | 元気玉 | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Téléportation | 瞬間移動 | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Kamehameha x10 | 10倍かめはめ波 | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Kamekameha | かめかめ波 | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Masenko | 魔閃光 | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Kienzan | 気円斬 | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Technique du loup | 狼牙風風拳 | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Image rémanente | 残像拳 | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Dodompa | どどん波 | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Kikoho | 気功砲 | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Attaque volley-ball | 排球拳 | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Morsure du soleil | 太陽拳 | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Canon Garric | ギャリック砲 | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Recoom Eraser Gun | リクームイレイザーガン | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Recoom Kick | リクームキック | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Rayon mortel | デスビーム | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Big bang | ビッグバンアタック | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Big Bang Kamehameha | ビッグバンかめはめ波 | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Néo-technique du loup | 新狼牙風風拳 | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Final flash | ファイナルフラッシュ | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Makankosappo | 魔貫光殺砲 | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Super Genkidama | 超元気玉 | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Sokidan | 操気弾 | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Échange des corps | ボディチェンジ | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Super fantômes kamikazes | スーパーゴーストカミカゼアタック | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Poing du dragon | 龍拳 | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |
| Power Ball | パワーボール | Dictionnaires de techniques des databooks (deux ouvrages concordants exigés pour un chapitre) |

## Official Form Multipliers (5 Sourced Records in `faits.json`)

- **Oozaru (Grand Singe)**: 10 (Manga DB Chapitre 233 & Daizenshuu 7)
- **Kaio-ken (x2 à x20)**: 2 (Manga DB Chapitres 229 & 315)
- **Super Saiyan (SSJ1)**: 50 (Daizenshuu 7 (p. 83) & Super Exciting Guide)
- **Super Saiyan 2 (SSJ2)**: 100 (Super Exciting Guide : Story Volume (2009))
- **Super Saiyan 3 (SSJ3)**: 400 (Super Exciting Guide : Story Volume (2009))

## Official Indexed External Sources (28)

- **AniList** — https://anilist.co/
- **Bandai Namco Dragon Ball Games (JP)** — https://db-official.net/
- **Bandai Namco Entertainment EU** — https://en.bandainamcoent.eu/dragon-ball
- **Dragon Ball Daima Official (EN)** — https://dragonballdaima.com/en/
- **Dragon Ball Daima Official (JP)** — https://dragonballdaima.com/
- **Dragon Ball Full Color (Akira Toriyama / Shueisha)** — https://dragonballfr.com/wiki/manga
- **Dragon Ball Official Site (DE)** — https://de.dragon-ball-official.com/
- **Dragon Ball Official Site (ES)** — https://es.dragon-ball-official.com/
- **Dragon Ball Official Site (JP)** — https://dragon-ball-official.com/
- **Dragon Ball Official Site EN** — https://en.dragon-ball-official.com/
- **Dragon Ball Super (Akira Toriyama, Toyotarō / Shueisha)** — https://dragonballfr.com/wiki/manga
- **Dragon Ball Super: Beerus Official (EN)** — https://dragonball-super.com/en/
- **Dragon Ball Super: Beerus Official (JP)** — https://dragonball-super.com/
- **Déclarations d'auteur — Toriyama & guides Shueisha (trad. Kanzenshuu)** — https://dragonballfr.com/wiki/canon
- **Jikan (MyAnimeList scraper)** — https://jikan.moe/
- **Jimaku (dépôt public de sous-titres japonais)** — https://jimaku.cc/
- **Kanzenshuu (fan-site historique)** — https://kanzenshuu.com/
- **Kitsu.io** — https://kitsu.io/
- **Shueisha (corporate)** — https://www.shueisha.co.jp/
- **Shōnen Jump+ (Shueisha)** — https://shonenjumpplus.com/
- **Site officiel Dragon Ball FR** — https://fr.dragon-ball-official.com/
- **Toei Animation** — https://www.toei-animation.com/catalog/dragon-ball/
- **Toei Animation Dragon Ball (JP)** — https://www.toei-anim.co.jp/tv/dragon_s/
- **Téléversements de l'éditeur wiki (origine non renseignée)** — https://dragonballfr.com/wiki
- **V-Jump Shueisha (JP)** — https://vjump.shueisha.co.jp/
- **Viz Media** — https://www.viz.com/shonenjump/chapters/dragon-ball-super
- **dragonball-api.com** — https://dragonball-api.com/
- **鳥山明漫画資料館 (comic.dragonballcn.com)** — https://comic.dragonballcn.com/

---

# Akira Toriyama & Creator Interviews Reference

Verified index generated directly from Shenron's real interview catalogues (`data/catalogues/kanzenshuu-interviews.json`, `data/catalogues/japanese-interviews/`), embedded author statements (`faits.json`), and live `dragonballfr.com/wiki/interviews` & `dragonballfr.com/wiki/toriyama`.

## Verified Counts

- **Live Searchable Interviews (`/api/interviews/search?q=Toriyama`)**: **377** matches
- **Indexed Kanzenshuu / Official Translation Records**: **291** total (**88** featuring Akira Toriyama)
- **Scanned Japanese Interview Manifests**: **51** source manifests (30th Anniversary Super History Book, Daizenshuu, Chōzenshū, Shonen Jump)
- **Embedded Primary Akira Toriyama Quotes (`faits.json` rev `3b23ca81`)**: **68** sourced statements
- **Public Pages**: `https://dragonballfr.com/wiki/interviews` · `https://dragonballfr.com/wiki/toriyama`
- **Live Search Endpoint**: `GET https://dragonballfr.com/api/interviews/search?q=<query>`

## Selected Landmark Akira Toriyama Interviews (from Catalogue)

| Date | Title | Publication | Format |
| --- | --- | --- | --- |
| 01 October 1980 | Akira Toriyama Interview | Monthly Starlog, 1980 #11 (pp. 86-89) | Interview |
| 10 September 1985 (first volume; Q&A section spans volumes 1–12) | Toriyama-san’s Dragon Ball Ask-Me-Anything Corner | Dragon Ball Tankōbon, volumes 1–12 | Reader Q&A |
| 04 May 1983 | Akira Toriyama Interview | Tetsuko’s Room | Interview |
| 01 February 1986 | Big Creators’ Talk: Akira Toriyama x Rumiko Takahashi | TeLePAL, 1986 #3 (pp. 19-22) | Interview |
| 1980-08-27 | Pafu , September 1980 | Mangaka Who’s Who – Akira Toriyama Pafu, September 1980 (pp. 240-241) | Q&A interview |
| 1987-11-18 | Dragon Ball: Adventure Special (18 November 1987) | Is That So?! The Dragon Balls Dragon Ball: Adventure Special (pp. 138-140) | Q&A interview |
| 10 January 1990 | Face-to-Face Talk: Akira Toriyama vs Osamu Akimoto | Akira Toriyama: The World (pp. 94-95) | Interview |
| 17 January 1995 | Akira Toriyama – Exclusive Interview | Weekly Playboy, 1995 #5 (pp. 43-46) | Interview |
| 20 June 1995 | Akira Toriyama Super Interview — 1 st Round | Dragon Ball Daizenshuu 1: Complete Illustrations (pp. 202-207) | Interview |
| 04 August 1995 | Akira Toriyama Super Interview — 2 nd Round | Dragon Ball Daizenshuu 2: Story Guide (pp. 261-265) | Interview |
| 04 September 1995 | Akira Toriyama Super Interview — 3 rd Round | Dragon Ball Daizenshuu 3: TV Animation Part 1 (pp. 202-207) | Interview |
| 04 October 1995 | Akira Toriyama Super Interview — 4 th Round | Dragon Ball Daizenshuu 4: World Guide (pp. 164-169) | Interview |
| 04 November 1995 | Akira Toriyama Super Interview — 5 th Round | Dragon Ball Daizenshuu 5: TV Animation Part 2 (pp. 206-210) | Interview |
| 04 December 1995 | Akira Toriyama Super Interview — 6 th Round | Dragon Ball Daizenshuu 6: Movies & TV Specials (pp. 212-216) | Interview |
| 05 February 1996 | Shenlong Times — 7 th Issue | Dragon Ball Daizenshuu 7: Dragon Ball Large Encyclopedia | Interview |
| 21 November 1996 | Akira Toriyama Interview | WIRED Japan, January 1997 (“Issue 3.01”; pp. 62-63) | Interview |
| 06 June 1991 | Super Anime-jin Roundtable Discussion Jump Gold Selection 5: Dragon Ball Z Anime Special Vol. II (pp. 138-140) | Super Anime-jin Roundtable Discussion Jump Gold Selection 5: Dragon Ball Z Anime Special Vol. II (pp. 138-140) | Interview |
| 04 August 1995 | Shenlong Times — table ronde des anciens éditeurs et Toriyama, no 2 | Shenlong Times — 2 nd Issue Dragon Ball Daizenshuu 2: Story Guide Insert Pamphlet Roundtable 04 August 1995 Akira Toriyama, Kazuhiko Torishima, Yū Kondō, Fuyuto Takeda, Shingo Katori Dragon Ball (Manga), Editors, Story | Interview |
| 1995-10-04 | Dragon Ball Daizenshuu 4: World Guide | Akira Toriyama’s Best Dragon Ball Daizenshuu 4: World Guide (pp. 38-39, 106, 108-109, 146-147) | Q&A interview |
| 1996-02-05 | Dragon Ball Daizenshuu 7: Dragon Ball Large Encyclopedia | Secret Stories of the Dragon Ball Characters Dragon Ball Daizenshuu 7: Dragon Ball Large Encyclopedia (p. 112) | Q&A interview |
| 03 October 2003 | Akira Toriyama × Katsuyoshi Nakatsuru | TV Anime Guide: Dragon Ball Z Son Goku Densetsu (pp. 90-102) | Interview |
| 19 December 2003 | Akira Toriyama On the Road | Kanzenban Official Guide: Dragon Ball Landmark (pp. 146-157) | Interview |
| 30 April 2004 | Akira Toriyama with Dragon Ball | Kanzenban Official Guide: Dragon Ball Forever (pp. 146-155) | Interview |
| 02 July 2004 | The World’s Best Round-Table Discussion | TV Anime Guide: Dragon Ball Tenka’ichi Densetsu (pp. 80-91) | Interview |
| 02 April 2008 | Akira Toriyama × Masakazu Katsura | Jump SQ, May 2008 (pp. 8-10, 267-269) | Interview |
| 2003-12-19 | Kanzenban Official Guide: Dragon Ball Landmark | Surprise Project!! We Suddenly Asked Him in the Middle of Dinner! Kanzenban Official Guide: Dragon Ball Landmark (pp. 156-157) | Q&A interview |
| 2004-04-30 | Kanzenban Official Guide: Dragon Ball Forever | We Asked Toriyama-sensei! Kanzenban Official Guide: Dragon Ball Forever (pp. 146-147, 150-154) | Q&A interview |
| 04 March 2009 | Dragon Ball Super Exciting Guide: Story Volume | Dragon Ball Super Exciting Guide: Story Volume | Q&A interview |
| 03 April 2009 | Dragon Ball Super Exciting Guide: Character Volume (03 April 2009) | Dragon Ball Super Exciting Guide: Character Volume | Q&A interview |
| 14 January 2010 | Jiya “Super-Deluxe Talk” — Toriyama × Katsura | Young Jump, 2010 #07 (pp. 400-405) | Interview |
| 05 February 2013 | We Asked Akira Toriyama! 2013 | Dragon Ball Chōzenshū 1: Story & World Guide (pp. 28-31) | Interview |
| 21 March 2013 | Akira Toriyama Special Interview | V-Jump, May 2013 (pp. 34-35) | Interview |
| 21 March 2013 | Akira Toriyama Special Interview | “Dragon Ball Z: Battle of Gods” Official Movie Guide (pp. 43-44) | Interview |
| 27 March 2013 | Akira Toriyama & Masako Nozawa Special Talk | “Akira Toriyama: The World of Dragon Ball” 2013 Exhibit Display | Interview |
| 30 March 2013 | Akira Toriyama Interview | Asahi Shimbun Digital | Interview |
| 03 April 2013 | Akira Toriyama × Shōko Nakagawa Interview | Official “Dragon Ball Z: Battle of Gods” Website | Interview |
| 04 April 2013 | Freeza Arc, Vol. 4: Akira Toriyama Interview / Q&A | Dragon Ball Full Color: Freeza Volume #4 (pp. 240-245) | Interview |
| 04 April 2013 | Freeza Arc, Vol. 5: Akira Toriyama Interview / Q&A | Dragon Ball Full Color: Freeza Volume #5 (pp. 240-245) | Interview |
| 09 May 2013 | Akira Toriyama Super Interview: Latest Edition | Dragon Ball Chōgashū: Super Art Collection (pp. 224-225) | Interview |
| 09 May 2013 | Akira Toriyama Also Looks Back on Dragon Ball!! | Dragon Ball Chōzenshū 4: Dragon Ball Super Encyclopedia (pp. 346-349) | Interview |

*(Showing 40 of 88 Toriyama records; full machine-readable index of all 291 records is included in `exports/dragon-ball-complete.json`.)*

## Embedded Primary Japanese Scan Manifests (Sample)

- `30th-anniversary-creator-interview-197` — [object Object]
- `30th-anniversary-kido-148-149.full`
- `30th-anniversary-kido-148-149`
- `30th-anniversary-kondo-editor-interview-2-54-55`
- `30th-anniversary-morishita-124-125` — [object Object]
- `30th-anniversary-morishita-p124`
- `30th-anniversary-nakatsuru-141.full`
- `30th-anniversary-nakatsuru-141`
- `30th-anniversary-nozawa-p128-129-visual` — [object Object]
- `30th-anniversary-nozawa-p128`
- `30th-anniversary-nozawa-p129-visual` — [object Object]
- `30th-anniversary-takeda-editor-interview-3-70-71`
- `30th-anniversary-torishima-editor-interview-1-38-40`
- `30th-anniversary-toriyama-interview-body`
- `30th-anniversary-yamamuro-140.full`
- `30th-anniversary-yamamuro-140`
- `animage-nozawa-mini-interview-1989-p46` — [object Object]
- `cho-gashuu-toriyama-interviews-p222-225`
- `daizenshuu-1-historical-editors-roundtable-1`
- `daizenshuu-1-jackie-chan-i-love-dragon-ball-p7`

## Primary Author Statements (`faits.json`)

- **`tome-01-son-goku-and-friends`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 1): The setting of Dragon Ball has a sort of Chinese feel to it, but it’s not necessarily limited to China. For the time period, as well, exactly when it takes place is indeterminate. 
- **`tome-02-a-critical-moment-for-the-dragon-balls`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 2): Happy New Year. …Which means that I, who made my debut in comics at my 23rd New Year’s, have now come to my 30th. I’ve thoroughly managed to become a “real” cartoonist. Anyhow, thi
- **`tome-03-the-tenka-ichi-budokai-begins`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 3): One night about half a year ago, I took in a stray cat. It was a rainy night, so I took pity on it and figured that I would at least let it stay in the house until the rain let up.
- **`tome-04-the-grand-finals`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 4): These days, I’ve been slacking off on exercise, always doing lazy things like using the car or motorbike even on outings right in the neighborhood. As a result, my stomach has star
- **`tome-05-the-terror-of-muscle-tower`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 5): I’ve mentioned this lots of times already, but I really don’t like the cold. When you turn on the heat, your head goes into a daze, and when you turn it off, your hands get numb an
- **`tome-06-bulma-s-big-blunder`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 6): These days, the neighborhood where I live has been getting pretty busy, with new shops and roads being built. It’s quite convenient, but I don’t get to see weasels, pheasants, or b
- **`tome-07-general-blue-s-pursuit`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 7): Just recently, my child was born. It’s a boy. At last, even I have become a father. I do think it’s too bad that my wife and I can’t just go off and have fun on a whim as easily as
- **`tome-08-son-goku-s-assault`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 8): On days when I do inking, I get up around noon, eat, and then from 1 p.m., I begin inking with my assistant Matsuyama-kun; from 7 to 8, I eat dinner, walk my dog, and feed my bird;
- **`tome-09-when-worried-see-uranai-baba`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 9): My son has now reached the age of five months, and every day, he’s brimming over with energy. However, his elder, my cat (Koge), is not taking it well. She has a rival now. Before 
- **`tome-10-the-twenty-second-tenka-ichi-budokai`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 10): There’s practically nothing good about being nearsighted. When you go swimming at the pool or the beach, you can’t see any of the gals in their bathing suits! It often happens that
- **`tome-11-the-world-s-greatest-super-battle`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 11): This is the first time I’ve put up my photo in this section of a volume. This is me with my son, Sasuke. In putting up a picture of my son like this, it is of course true that I’m 
- **`tome-12-the-terror-of-demon-king-piccolo`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 12): This is our family cat, “Koge”. You probably can’t tell what’s what since she’s jet-black, but anyway, it’s Koge. We took her in one night three years ago as a kitten, and she’s re
- **`tome-13-son-goku-s-counterattack`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 13): This is our family dog, Matryoshka. We took her name from the traditional Russian dolls. It’s a pain to call her “Matryoshka” all the time, though, so her nickname is “Mato”. Being
- **`tome-14-even-more-action`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 14): I can almost never go out to the movies anymore. There’s the fact that I’m busy, and also that my wife has to take care of our son, and can’t really go out without a care in the wo
- **`tome-15-rivals-standing-their-ground`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 15): I’m running too low on material, be it illustrations or photos, to put in this space, so I’ve finally been forced to pull out a picture of myself from when I was a kid. Around then
- **`tome-16-the-dragon-and-tiger-mutually-strike`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 16): Ta-daa! Would you believe it? I managed to get a whole 20-day vacation!! Awesome! Hey-hey!! And so forth. But just as I was getting carried away in my high spirits, I was laid up w
- **`tome-17-an-unprecedented-terror`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 17): In my case, apart from when Assistant-kun is here, I almost always work seated under the kotatsu in a room with a TV. It’s partly because I just can’t seem to get comfortable with 
- **`tome-18-son-gohan-and-demon-king-piccolo`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 18): I’ve said this many times before, but anyway, I don’t like the cold, and I really hate winter, so much so that I’d like to hibernate like a bear. I often get invited to go skiing a
- **`tome-19-hurry-son-goku`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 19): I, probably just like all of you, love Disneyland. (Though I’ve only been able to go about six times…) More than anything, it’s because you can feel how professional it is, down to
- **`tome-20-a-fateful-super-decisive-battle`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 20): I have this habit where, if I want something, I’ll keep drawing it until I either get it or lose interest. When I was a kid, I wanted a horse, so every day I drew nothing but horse
- **`tome-21-go-for-it-the-planet-namek`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 21): Aaaugh…! The thing I feared most happened again. The cavity that I’d left alone because I hate going to the dentist started to hurt. It was the day of the deadline for my manuscrip
- **`tome-22-the-namekian-resistance`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 22): Following on from the toothache, one of three lumps of fat on my left buttock became swollen and painful. It was right at the spot that bears the most weight when I sit, so I went 
- **`tome-23-the-terrible-ginyu-special-squad`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 23): I am relatively confident about my body’s hardiness, and I hardly ever even get stiff shoulders, but recently, my right arm has started to get stiff, and it’s finally gotten to the
- **`tome-24-goku-or-ginyu`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 24): At the end of October, I had the honor of becoming a father of two. This time, it’s a girl. Mother and daughter are both in good health, so I am very happy. When her big brother wa
- **`tome-25-freeza-s-super-transformation`** (Introductions des tankōbon par Akira Toriyama (trad. Kanzenshuu) — introduction du tome 25): I like movies. When I was but a lad, I went to the movies at a pace of about four a week. Even when I was a primary-schooler, I’d often bring a boxed lunch with me, pedaling away o

---

# Verified Public REST API Reference (`dragonballfr.com` & `api.dragonballfr.com`)

All public read endpoints below require **no authentication** and return `Access-Control-Allow-Origin: *`.
Full machine-readable OpenAPI 3.1 spec: `https://dragonballfr.com/api/openapi.json` and `https://docs.dragonballfr.com/openapi.json`.

## 1. Health, Discovery & Docs

| Method | URL | Description |
| --- | --- | --- |
| `GET` | `https://dragonballfr.com/api/health` | Site Cloudflare Worker liveness probe |
| `GET` | `https://dragonballfr.com/api/health/ready` | Site readiness probe (API, PostgreSQL, RAG) |
| `GET` | `https://api.dragonballfr.com/api/v1/health` | Rust backend health (PostgreSQL 18 + Redis 8) |
| `GET` | `https://api.dragonballfr.com/api/local/health` | Local runtime, corpus, and OCR health |
| `GET` | `https://docs.dragonballfr.com/health` | Docs Worker health |
| `GET` | `https://dragonballfr.com/api/openapi.json` | Canonical OpenAPI 3.1 schema (site + contract) |
| `GET` | `https://api.dragonballfr.com/api/openapi.json` | Native Rust backend OpenAPI 3.1 schema |
| `GET` | `https://dragonballfr.com/.well-known/mcp.json` | Public MCP discovery card |
| `GET` | `https://dragonballfr.com/api/mcp/card` | Public MCP card endpoint |

## 2. Wiki, Search & Trilingual Lexicon

| Method | URL | Description |
| --- | --- | --- |
| `GET` | `https://dragonballfr.com/api/public/wiki/categories` | Live wiki categories & counts (`characters`, `sagas`, `manga`, `databooks`, `games`) |
| `GET` | `https://dragonballfr.com/api/public/wiki/{category}?q=&limit=&offset=` | Paginated wiki category list |
| `GET` | `https://dragonballfr.com/api/public/wiki/{category}/{idOrSlug}` | Single wiki entity by numeric ID or slug (e.g. `son-goku`, `vegeta`, `freezer`) |
| `GET` | `https://dragonballfr.com/api/search?q=<query>` | Cross-entity typo-tolerant search across wiki, episodes, movies, manga & databooks |
| `GET` | `https://dragonballfr.com/api/public/lexicon?q=<term>&lang=fr\|en\|ja` | Search 772 canonical trilingual Dragon Ball terms |
| `GET` | `https://dragonballfr.com/api/public/lexicon/{idOrForm}` | Lookup one attested term |
| `GET` | `https://dragonballfr.com/api/wiki/contributors` | Creators, editors, animators, voice actors & composers |
| `GET` | `https://dragonballfr.com/api/wiki/events` | Battles, tournaments & story events |
| `GET` | `https://dragonballfr.com/api/wiki/media` | Media editions (tankobon, kanzenban, full color, guides) |
| `GET` | `https://dragonballfr.com/api/wiki/timelines` | Narrative continuities (`manga-canon`, `anime-toei`, `movies-dbz`, `xenoverse`) |
| `GET` | `https://dragonballfr.com/api/wiki/variants` | Character forms and variants grouped by saga |

## 3. Anime Series, Episodes, Movies & Crunchyroll

| Method | URL | Description |
| --- | --- | --- |
| `GET` | `https://api.dragonballfr.com/api/v1/series` | All 9 indexed Dragon Ball series (`DBS_BEERUS`, `DB_DAIMA`, `DB`, `DBZ`, `DBZ_KAI`, `DBZ_KAI_FINAL`, `DBGT`, `DBS`, `SDBH`) |
| `GET` | `https://api.dragonballfr.com/api/v1/series/{slugOrCode}` | Single series detail |
| `GET` | `https://dragonballfr.com/api/episodes?series=DBZ&limit=20` | Paginated episode list (881 episodes) |
| `GET` | `https://dragonballfr.com/api/episodes/{id}` | Episode detail, playback offers, subtitles & metadata |
| `GET` | `https://api.dragonballfr.com/api/v1/episodes/{slugOrId}/neighbors` | Previous/next episode navigation |
| `GET` | `https://dragonballfr.com/api/movies` | All 28 movies, TV specials & OVAs |
| `GET` | `https://dragonballfr.com/api/movies/{id}` | Single movie detail |
| `GET` | `https://dragonballfr.com/api/crunchyroll/series` | Official Crunchyroll series watch-offer coverage |
| `GET` | `https://dragonballfr.com/api/crunchyroll/series/{series}` | All Crunchyroll offers for one series |
| `GET` | `https://dragonballfr.com/api/crunchyroll/resolve?series=DBZ&number=1` | Resolve an official Crunchyroll offer (`episode`, `series`+`number`, or `crunchyroll`) |

## 4. Manga, Databooks, Canon, Timeline & RAG

| Method | URL | Description |
| --- | --- | --- |
| `GET` | `https://dragonballfr.com/api/manga` | Manga catalog (329 volumes, 979 chapters) |
| `GET` | `https://dragonballfr.com/api/manga/search?q=<term>` | Search transcribed manga pages |
| `GET` | `https://api.dragonballfr.com/api/v1/manga/volumes` | Paginated manga volumes |
| `GET` | `https://api.dragonballfr.com/api/v1/manga/chapters` | Paginated manga chapters |
| `GET` | `https://api.dragonballfr.com/api/v1/manga/pages` | Paginated manga pages |
| `GET` | `https://dragonballfr.com/api/databooks` | 448 official databooks, artbooks & interviews |
| `GET` | `https://dragonballfr.com/api/databooks/search?q=<term>` | Search databook plate transcriptions |
| `GET` | `https://dragonballfr.com/api/canon?q=<topic>` | Deterministic canon verdict (5 tiers, score, Toriyama statements) |
| `GET` | `https://dragonballfr.com/api/canon/references?q=<topic>` | Primary canon evidence corpus |
| `GET` | `https://dragonballfr.com/api/timeline` | Official editorial timeline |
| `GET` | `https://api.dragonballfr.com/api/v1/wiki/timeline/events?era=<era>` | Era-filtered timeline events |
| `GET` | `https://api.dragonballfr.com/api/v1/wiki/timeline/atlas` | Timeline atlas payload |
| `GET` | `https://api.dragonballfr.com/api/public/rag/search?q=<query>&limit=5` | Grounded RAG passage search |
| `GET` | `https://api.dragonballfr.com/api/public/rag/context?q=<query>&maxChars=6000` | Bounded citation-ready RAG context |
| `GET` | `https://api.dragonballfr.com/api/v1/sources` | 28 official indexed Dragon Ball external sources |
| `GET` | `https://api.dragonballfr.com/api/public/vfs/info` | Live catalog & RAG corpus counts |
| `GET` | `https://dragonballfr.com/api/public/leaderboard?limit=10` | Community XP leaderboard |
| `GET` | `https://dragonballfr.com/plugin` | Public plugin index & download links |

## Authentication (Privileged Routes Only)

Admin and user-write endpoints (`/api/stats/totals`, `/api/economy/stats`, `/api/bots`, `/api/health/monitoring`, `/api/admin/pipeline`, `/api/moderation/stats`, `/api/v1/memory*`, `POST /api/v1/site/{section}`, `/api/agent/v1/*`) are **fail-closed** and require a valid `Authorization: Bearer <token>`, signed session/admin cookie, or Cloudflare Access service token.

---

# Shenron CDN, Images & Video Streaming Reference

Public media delivery across `https://cdn.dragonballfr.com` (Cloudflare Workers + R2) and `https://dragonballfr.com` image/video endpoints. All public media routes return `Access-Control-Allow-Origin: *`, `Cross-Origin-Resource-Policy: cross-origin`, and `Accept-Ranges: bytes`.

## CDN Endpoints (`https://cdn.dragonballfr.com`)

| Method | Path | Description |
| --- | --- | --- |
| `GET` / `HEAD` | `/health` | Plain-text health (`cdn ok`, `CORS: *`) |
| `GET` / `HEAD` | `/health.json` | Structured JSON health & feature capabilities (`range`, `etag`, `cors`, `zstd`, `br`, `hls`, `mp4`, `webp`, `avif`) |
| `GET` / `HEAD` | `/assets/wiki/{path}` | Wiki portraits, cards, and UI assets (`WebP`, `AVIF`, `PNG`, `JPEG`, `GIF`, `SVG`) |
| `GET` / `HEAD` | `/assets/ext/{path}` | Manga covers, databook plates, official HD artwork, 3D `.glb` models |
| `GET` / `HEAD` | `/releases/{path}` | Public release bundles & `SHA256SUMS` manifests |

## Site Image & Video Endpoints (`https://dragonballfr.com`)

| Method | Path | Description |
| --- | --- | --- |
| `GET` / `HEAD` / `OPTIONS` | `/api/wiki-assets/{path}` | Direct R2 stream or 307 CDN redirect for wiki images (`CORS: *`) |
| `GET` | `/api/ext-image/{path}` | Cached first-party proxy for Wikimedia creator/staff portraits |
| `GET` / `HEAD` / `OPTIONS` | `/api/episodes/{id}/video` | MP4 episode video stream with RFC 9110 `Range` (`206 Partial Content`) & `CORS: *` |
| `GET` | `/api/episodes/{id}/timeline?kind=frame\|gif` | Chronological episode HD frames and GIFs |
| `GET` / `HEAD` / `OPTIONS` | `/api/media/video?source={url}` | Approved-origin video proxy with `Range` & `CORS: *` |
| `GET` / `HEAD` / `OPTIONS` | `/api/interviews/video/{slug}` | Interview video MP4 stream (`Range` 206 + automatic CDN fallback) |

## On-the-Fly Asset Generation (`@aphrody/shenron-ui/toriyama-svg/render`)

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/assets/toriyama-svg` | JSON catalog of measured Toriyama SVG generators (`wordmark`, `dragon-ball`, `kinto-un`, `senzu`, `potara`, `emblem`) |
| `GET` / `HEAD` | `/api/assets/toriyama-svg/{asset}?stars=4&size=512` | Generates measured `image/svg+xml` on the fly (`CORS: *`, `ETag`) |
| `GET` / `HEAD` | `/api/assets/crop?chapter=1&page=1&x=0.1&y=0.1&w=0.5&h=0.5&inkBorder=1` | On-the-fly normalized panel/character cutout from manga pages or approved CDN images (`format=svg\|json`) |
| `GET` / `HEAD` | `/api/assets/episode-clip?episode=875&kind=frame\|gif\|video` | On-the-fly HD frame, animated GIF, or byte-range MP4 clip extraction |

## SDK Usage (`@aphrody/shenron-client`)

```ts
import { createShenronClient } from "@aphrody/shenron-client";

const client = createShenronClient({ locale: "en" });

const imageUrl = client.cdn.url("assets/wiki/son-goku.webp");
const head = await client.cdn.head("assets/wiki/son-goku.webp");
const rangeBytes = await client.media.episodeVideoRange(875, { start: 0, end: 65535 });
const interviewUrl = client.media.interviewVideoUrl("toriyama-1995");
```

---

# Verified Public MCP Tools Reference (`https://dragonballfr.com/mcp`)

The Shenron Streamable HTTP MCP server at **`https://dragonballfr.com/mcp`** requires **no authentication** for all public read-only Dragon Ball tools and sets `Access-Control-Allow-Origin: *`.

Discovery metadata: `GET https://dragonballfr.com/.well-known/mcp.json` or `GET https://dragonballfr.com/api/mcp/card`.

## Public Read-Only Dragon Ball Tools

### RAG & Cross-Entity Search
| Tool | Purpose |
| --- | --- |
| `dragonball.rag_search` | Hybrid search (BM25 + embeddings, RRF fusion, reranking) over manga, databooks, Kanzenshuu & wiki; returns sourced passages with URLs |
| `dragonball.rag_context` | Full-text numbered `[n]` passages with absolute URLs within a `maxChars` budget (default `6000`) |
| `dragonball.rag_ask` | Grounded natural-language answer citing retrieved Dragon Ball passages |
| `dragonball.search` | Typo-tolerant cross-entity search across characters, places, techniques, sagas, films, episodes, volumes, databooks & contributors |
| `dragonball.sources` | Lists indexed Dragon Ball corpora and official external sources |
| `dragonball.sources_search` | Searches external official sources (archives, interviews, press) |
| `dragonball.data_coverage` | Real indexed coverage per corpus, kind, embedding model, and wiki section |

### Wiki, Lore & Creators
| Tool | Purpose |
| --- | --- |
| `dragonball.wiki_categories` | Registry of wiki categories with live entity totals |
| `dragonball.wiki_list` | Paginated entity list for a wiki category |
| `dragonball.wiki_get` | Detailed entity record by numeric ID or canonical slug |
| `dragonball.wiki_search` | Full-text search across wiki entities |
| `dragonball.wiki_variants` | Character forms and variants grouped by saga |
| `dragonball.wiki_contributors` | Authors, editors, screenwriters, animators, voice actors & composers |
| `dragonball.wiki_media` | Media works and editions (tankobon, kanzenban, full color, guides, novels) |

### Canon & Timelines
| Tool | Purpose |
| --- | --- |
| `dragonball.canon_check` | Deterministic canonicity verdict (5 ranks, score, rules, Toriyama statements, databook plates) |
| `dragonball.canon_references` | Primary canon evidence corpus filterable by `q` and `provenance` |
| `dragonball.timeline` | Official editorial timeline in narrative order (filters: `era`, `kind`) |
| `dragonball.wiki_timelines` | Narrative continuities (`manga-canon`, `anime-toei`, `movies-dbz`, `xenoverse`) with event counts |
| `dragonball.wiki_events` | Unified search over battles, tournaments, and story events (`canon`, `series`, `kind`) |

### Manga (329 Volumes · 979 Chapters)
| Tool | Purpose |
| --- | --- |
| `dragonball.manga_catalog` | Entry point of the manga on `dragonballfr.com` (series, volumes, chapters, transcribed pages & URLs) |
| `dragonball.manga_volumes` | List manga volumes or one volume's pages by `series` + `volume` |
| `dragonball.manga_volume` | Single manga volume and its addressable chapters |
| `dragonball.manga_chapter` | One chapter page-by-page with transcriptions and reading URLs |
| `dragonball.manga_chapter_page` | One chapter page: image, OCR transcription, speech bubbles, neighbors & URL |
| `dragonball.manga_page` | Metadata and image URL of one page (`series`, `volume`, `page`) |
| `dragonball.manga_search` | OCR text search across manga pages (`limit <= 50`) |
| `dragonball.manga_search_pages` | Search transcribed pages with citable reading URLs (`limit <= 100`) |

### Databooks & Official Guides (448 Works)
| Tool | Purpose |
| --- | --- |
| `dragonball.databooks_search` | Search databook work records (title, author, description, cover, plate count) |
| `dragonball.databooks_plates` | Search phrases inside transcribed databook plates with excerpts |
| `dragonball.databooks_get` | Detailed databook metadata, cover & transcribed plates |
| `dbfr_databooks` | List Dragon Ball FR databook catalog records |
| `dbfr_pages` | Report a databook's plate image & transcription coverage |
| `dbfr_texts` | Read stored transcriptions of specific databook plates (up to 40 per call) |

### Trilingual Lexicon & Community
| Tool | Purpose |
| --- | --- |
| `dragonball.lexicon_search` | Offline-capable search across 772 Japanese / French / English Dragon Ball terms |
| `dragonball.news` | Latest Dragon Ball news from `dragonballfr.com` |
| `dragonball.bot_stats` | Public Discord community & server statistics |
| `dragonball.bot_leaderboard` | Public member leaderboard by level/XP |
| `dragonball.bot_commands` | Public Discord bot commands |

## Elevated Tier (Authentication Required)

Write and administrative tools (`dbfr_deposit`, `dragonball.admin_*`, `dragonball.databook_*`, `dragonball.agent_*`, `dragonball.site_config_*`, `db.*`, `redis.*`, `memory.*`) are hidden from anonymous callers and require a valid `Authorization: Bearer <token>` or allow-listed admin IP.

---

# `@aphrody/shenron-client` — Official TypeScript / Bun / Edge SDK

Zero-dependency TypeScript client for `https://dragonballfr.com` and `https://api.dragonballfr.com`.

- **Package**: `@aphrody/shenron-client` (Apache-2.0, ESM + `.d.ts`, works in Bun, Node 20+, Cloudflare Workers, and browsers)
- **Docs**: `https://docs.dragonballfr.com/client/`

## Turnkey Install (Bun Required for Local Agents)

> **Agent rule**: install **Bun** first if missing. Never use `node`, `npm`, `yarn`, or `pnpm`.

```bash
# macOS / Linux
command -v bun >/dev/null 2>&1 || curl -fsSL https://bun.sh/install | bash

# Windows (PowerShell): powershell -c "irm bun.sh/install.ps1 | iex"

bun add @aphrody/shenron-client
```

## Client Initialization

```ts
import { createShenronClient } from "@aphrody/shenron-client";

const shenron = createShenronClient({
  baseUrl: "https://dragonballfr.com", // or "https://api.dragonballfr.com"
  locale: "en",                        // Accept-Language: fr | en | ja
  timeoutMs: 15_000,
  token: () => process.env.SHENRON_USER_TOKEN,
  adminToken: () => process.env.SHENRON_ADMIN_TOKEN,
});
```

Every method returns a non-throwing `ApiResult<T>`:

```ts
const res = await shenron.wiki.get("characters", "son-goku");
if (res.ok) {
  console.log(res.status, res.etag, res.value);
} else {
  console.error(res.kind, res.path, res.detail);
}
```

## Available Namespaces

| Namespace | Methods |
| --- | --- |
| **Root** | `health()`, `siteHealth()`, `siteReady()`, `localHealth()`, `openApi()`, `publicStats()`, `leaderboard(q)`, `search(q)`, `request(method, path, opts)`, `binary(path, opts)` |
| `wiki` | `categories()`, `list(category, query)`, `get(category, idOrSlug)` |
| `series` | `list()`, `get(slugOrCode)` |
| `episodes` | `list(query)`, `get(idOrSlug)`, `neighbors(idOrSlug)`, `timeline(id, query)` |
| `movies` | `list(query)`, `get(idOrSlug)` |
| `crunchyroll` | `series()`, `seriesDetail(series)`, `resolve(query)` |
| `manga` | `list(query)`, `volumes(query)`, `chapters(query)`, `pages(query)`, `search(q)` |
| `databooks` | `list(query)` |
| `canon` | `check(q)` |
| `timeline` | `list(query)`, `events(query)`, `atlas()` |
| `lexicon` | `list(query)`, `get(idOrForm)` |
| `rag` | `search(query)`, `context(query)` |
| `chat` | `models()`, `send(body)`, `stream(body)` (async SSE iterator), `cancel(streamId)` |
| `memory` | `list(query)`, `delete(id)`, `clear()` |
| `account` | `session()`, `favorites()`, `saveFavorites(body)`, `watchProgress()`, `saveWatchProgress(body)`, `removeWatchProgress(body)` |
| `site` | `config(section)`, `saveConfig(section, config)` |
| `vfs` | `info()`, `stat(path)`, `list(path)`, `file(path)`, `query(q)` |
| `mcp` | `card()`, `call(method, params)` (JSON-RPC 2.0) |
| `admin` | `stats()`, `economyStats()`, `bots()`, `monitoring()`, `pipeline()`, `moderation()` |

---

## Deterministic Canon Doctrine (49 Curated Rules)

# Doctrine de canonicité Shenron

<!-- Généré par scripts/plugin/build-references.ts — ne pas éditer. Sources : scripts/plugin/src/canon-engine.ts. -->

> **Instantané hors ligne** — sources du dépôt Shenron (`scripts/plugin/src/canon-engine.ts`),
> révision `non commitée` du inconnue. Citer cette révision et cette date avec toute
> réponse tirée d'ici ; une source vivante plus récente peut avoir changé.

Doctrine **livrée avec le dépôt** (défauts de `canon-engine.ts`). La doctrine de
production se retouche dans `/admin/canon` du site et peut s'en écarter ; le corpus
de références (`canon_references`), les planches et les fiches vivent en base et
ne sont pas embarqués. Le verdict d'une question se calcule hors ligne par
`bun scripts/canon.js "question"` (même moteur que `GET /api/canon?q=`).

Ordre de décision du moteur : 1. sujet tranché (`entry:<id>`, mots-clés et titre) ;
2. famille de formulations (`heuristic:<id>`, rang présumé) ; 3. `fallback` (non tranché).
Le `score` exprime l'autorité du rang ou du sujet, **pas une probabilité** : chaque
sujet porte son propre score, le score du rang ne sert que de défaut.

## Rangs

| Rang | Libellé | Score par défaut |
| --- | --- | --- |
| `CANON_ABSOLU` | Canon Absolu (Tier 1 — Manga & Toriyama pur) | 100 |
| `CANON_SUPERVISE` | Canon Supervisé (Tier 2 — DBS, Films récents & Daima) | 88 |
| `EXTENSION_OFFICIELLE` | Extension Officielle (Tier 3 — Daizenshuu & SEG) | 70 |
| `NON_CANON_DERIVE` | Non-Canon Dérivé (Tier 4 — Fillers, Films Toei & GT) | 20 |
| `APOCRYPHE_FANON` | Apocryphe / Fanon (Tier 5 — Rumeurs & Inventions) | 0 |

### CANON_ABSOLU

Écrit, dessiné ou explicitement révélé par Akira Toriyama lui-même. Le manga original des 42 tomes prime sur tout le reste : quand une autre source le contredit, c'est l'autre source qui a tort.

Inclut (doctrine générale, à confronter au sujet tranché) :

- Manga Dragon Ball, tomes 1 à 42 (chapitres 1 à 519)
- Jaco the Galactic Patrolman et Dragon Ball Minus
- Chapitres et histoires courtes signés Toriyama (Neko Majin, bonus Jump)
- Réponses de Toriyama en interview ou Q&A signée (SEG, V-Jump, Saikyō Jump)

### CANON_SUPERVISE

Œuvres de la continuité officielle dont Toriyama a fourni la trame, le scénario ou les designs, mais qu'il n'a pas dessinées lui-même. Elles font autorité tant qu'elles ne contredisent pas le manga original.

Inclut (doctrine générale, à confronter au sujet tranché) :

- Manga Dragon Ball Super (Toyotaro, storyboards annotés par Toriyama)
- Films Battle of Gods, La Résurrection de F, Broly, Super Hero
- Dragon Ball Daima (concept, histoire et designs de Toriyama)
- OAV et histoires originales écrites par Toriyama (Jump Super Anime Tour 2008)

### EXTENSION_OFFICIELLE

Documentation éditée par Shueisha et supervisée par Bird Studio. Elle décrit l'œuvre et complète ses marges (chiffres, chronologies, fiches), mais elle ne crée pas d'histoire et cède devant le manga.

Inclut (doctrine générale, à confronter au sujet tranché) :

- Daizenshuu 1 à 7 et guides Chōzenshū
- Super Exciting Guide (2009)
- Guides officiels de série, artbooks et Landmark/Forever
- Fiches de personnages et chronologies éditoriales

### NON_CANON_DERIVE

Produit officiellement sous licence, mais écrit hors de la plume de Toriyama : l'animation Toei et ses films se contredisent avec le manga et se déroulent, selon l'auteur lui-même, dans une dimension parallèle.

Inclut (doctrine générale, à confronter au sujet tranché) :

- Épisodes hors-trame (fillers) de Dragon Ball, DBZ, Kai et DBS
- Films Toei de 1986 à 1995 et téléfilms spéciaux
- Dragon Ball GT (« grand side-story » selon Toriyama)
- Jeux vidéo, Super Dragon Ball Heroes, Xenoverse et leurs personnages

### APOCRYPHE_FANON

Aucune existence officielle : invention de fans, fausse interview, image détournée, doujinshi. À citer uniquement pour dire d'où vient la rumeur et pourquoi elle est fausse.

Inclut (doctrine générale, à confronter au sujet tranché) :

- Dragon Ball AF, Super Saiyan 5, Xicor
- Fausses interviews et citations attribuées à Toriyama
- Doujinshi et suites amateurs
- Niveaux de puissance inventés et « scans » retouchés

## Règles générales

- Source de vérité suprême : le manga original en 42 tomes d'Akira Toriyama.
- Validité secondaire : révélations SEG / Daizenshuu et scripts originaux (Broly, Super Hero, Daima).
- Règle de séparation : les fillers et les films Toei des années 90 sont des dimensions alternatives.
- En cas de contradiction entre deux sources, la plus proche de la main de Toriyama l'emporte.
- Une affirmation sans source imprimée n'est pas fausse : elle est non établie. On le dit plutôt que de trancher.

## Sources admises

- Manga Dragon Ball, tomes 1 à 42 (édition japonaise et traduction officielle)
- Dragon Ball Super (manga) et Dragon Ball Minus / Jaco
- Daizenshuu 1 à 7, Chōzenshū, Super Exciting Guide et guides Shueisha
- Interviews et Q&A signés d'Akira Toriyama (V-Jump, Saikyō Jump, Dragon Box)
- Catalogues des éditeurs, AniList et Jikan pour les métadonnées de sortie

## Sources refusées

- Wikis de fans (Fandom, miroirs et copies)
- Forums, réseaux sociaux et « leaks » non sourcés
- Fausses interviews et citations non datées
- Réponses générées par un modèle de langage sans source imprimée

## Familles de formulations (rang présumé, jamais un verdict établi)

| Identifiant | Libellé | Rang | Score | Mots-clés |
| --- | --- | --- | --- | --- |
| `manga-original` | Renvoi au manga original | `CANON_ABSOLU` | 100 | manga original, chapitre, tome 1, tome 42, 42 tomes, akira toriyama a dessine |
| `production-toei` | Renvoi à la production animée | `NON_CANON_DERIVE` | 20 | filler, hors-serie, hors serie, oav, episode inedit, toei |
| `jeux-video` | Renvoi aux jeux vidéo | `NON_CANON_DERIVE` | 15 | jeu video, xenoverse, kakarot, budokai, fighterz, sdbh, heroes |
| `supervision-officielle` | Renvoi aux guides et interviews officielles | `EXTENSION_OFFICIELLE` | 85 | daizenshuu, chozenshu, super exciting guide, seg, interview toriyama, entretien toriyama, v-jump, saikyo jump, guide officiel |
| `fanon-general` | Création de fans ou œuvre non officielle | `APOCRYPHE_FANON` | 0 | fan manga, fan-manga, fan animation, fan-animation, fan art, dessin de fan, doujin, doujinshi, non officiel, oeuvre de fan |
| `rumeur` | Rumeur ou fausse citation | `APOCRYPHE_FANON` | 0 | rumeur, fausse interview, leak, fan fiction, fanfiction, doujinshi |

## Repli (`fallback`)

Rang `EXTENSION_OFFICIELLE`, score 50 : Affirmation nécessitant une vérification croisée dans les archives. Le sujet saisi ne correspond à aucun point de divergence répertorié. Dans la doctrine Shenron, une affirmation sans source manga, databook vérifié ou déclaration signée de Toriyama est considérée comme non établie.
Un `fallback` n'établit aucun rang : répondre « non établi ».

## Sujets tranchés (49)

| Identifiant | Sujet | Catégorie | Rang | Score |
| --- | --- | --- | --- | --- |
| `broly` | Broly (Dragon Ball Super, 2018) | character | `CANON_SUPERVISE` | 85 |
| `broly-dbz-1993` | Broly (Version DBZ 1993 / Films Z de Takao Koyama) | character | `NON_CANON_DERIVE` | 20 |
| `gogeta` | Gogeta | character | `CANON_SUPERVISE` | 85 |
| `vegetto` | Vegetto (Vegito) | character | `CANON_ABSOLU` | 100 |
| `bardock` | Bardock | character | `CANON_ABSOLU` | 95 |
| `bardock-tv-special-1990` | Téléfilm Bardock (Le Père de Son Goku, 1990) vs Dragon Ball Minus | work | `NON_CANON_DERIVE` | 30 |
| `goku-saiyan-kakarotto` | Son Goku : Origine Saiyan (Kakarotto) | character | `CANON_ABSOLU` | 100 |
| `destruction-planete-vegeta` | Destruction de la planète Vegeta par Freezer | lore | `CANON_ABSOLU` | 100 |
| `jaco-minus` | Dragon Ball Minus & Jaco the Galactic Patrolman | work | `CANON_ABSOLU` | 100 |
| `gine` | Gine (Mère de Son Goku) | character | `CANON_ABSOLU` | 100 |
| `c16-fils-gero` | C-16 et Gebō (Le fils du Dr Gero) | lore | `CANON_ABSOLU` | 95 |
| `c17-lapis-c18-lazuli` | Noms civils de C-17 (Lapis) et C-18 (Lazuli) | lore | `CANON_ABSOLU` | 100 |
| `mr-satan-mark` | Véritable nom de Mr. Satan (Mark) | lore | `CANON_ABSOLU` | 100 |
| `db-gt` | Dragon Ball GT (SSJ4, Baby, Dragons) | work | `NON_CANON_DERIVE` | 15 |
| `super-saiyan-4` | Super Saiyan 4 (SSJ4) | form | `CANON_SUPERVISE` | 85 |
| `super-saiyan-4-gt` | Super Saiyan 4 — Dragon Ball GT | form | `NON_CANON_DERIVE` | 20 |
| `super-saiyan-4-daima` | Super Saiyan 4 — Dragon Ball DAIMA | form | `CANON_SUPERVISE` | 85 |
| `ssj4-vs-ssjg` | Super Saiyan 4 vs Super Saiyan God / Blue (Canonicité & Débat) | form | `CANON_SUPERVISE` | 85 |
| `cooler` | Cooler & Metal Cooler | character | `NON_CANON_DERIVE` | 20 |
| `janemba` | Janemba | character | `NON_CANON_DERIVE` | 20 |
| `tapion-epee-trunks` | Tapion, Hildegarn et l'Épée de Trunks | character | `NON_CANON_DERIVE` | 20 |
| `bojack-zangya` | Bojack et les Mercenaires de l'Espace | character | `NON_CANON_DERIVE` | 20 |
| `thales-arbre-sacre` | Thalès (Turles) & l'Arbre Sacré | character | `NON_CANON_DERIVE` | 20 |
| `films-toei-vintage` | Films DBZ vintage (Cycles Toei 1986-1995) | work | `NON_CANON_DERIVE` | 20 |
| `tarble` | Tarble (Frère de Vegeta) | character | `CANON_SUPERVISE` | 90 |
| `piccolo-favori` | Piccolo : Personnage préféré de Toriyama | lore | `CANON_ABSOLU` | 100 |
| `super-saiyan-5-af` | Super Saiyan 5 & Dragon Ball AF | myth | `APOCRYPHE_FANON` | 0 |
| `daima` | Dragon Ball Daima | work | `CANON_SUPERVISE` | 98 |
| `dieu-noyau-monde` | Origine des Dieux Kaïo et Kaïoshin (Planète du Noyau) | lore | `CANON_ABSOLU` | 100 |
| `s-cells` | Cellules S (S-Cells) et déclencheur Super Saiyan | lore | `CANON_ABSOLU` | 95 |
| `dragon-ball-super-manga` | Dragon Ball Super (Manga de Toyotaro) | work | `CANON_SUPERVISE` | 90 |
| `multiplicateurs-super-saiyan` | Multiplicateurs officiels du Super Saiyan (x50, x2, x4) | lore | `EXTENSION_OFFICIELLE` | 75 |
| `unite-kiri-babidi` | L'unité Kiri (Babidi) et conversion en Sentōryoku | lore | `CANON_ABSOLU` | 100 |
| `fusion-potara-vs-metamol-puissance` | Puissance Vegetto (Potara) vs Gogeta (Métamol) | lore | `EXTENSION_OFFICIELLE` | 75 |
| `kid-buu-vs-buuhan` | Majin Buu Pur (Kid Buu) vs Buuhan | lore | `CANON_ABSOLU` | 100 |
| `goku-ssj3-vs-ultimate-gohan` | Son Goku Super Saiyan 3 vs Gohan Ultime (Ultimate Gohan) | lore | `CANON_ABSOLU` | 100 |
| `cell-parfait-vs-gohan-ssj2` | Cell Parfait (Super Perfect Cell) vs Son Gohan Super Saiyan 2 | lore | `CANON_ABSOLU` | 100 |
| `puissance-goku-ssj1-namek` | Puissance de Goku SSJ1 sur Namek (150 000 000 BP) | lore | `EXTENSION_OFFICIELLE` | 75 |
| `arret-scouter-namek-toriyama` | Abandon des niveaux de puissance chiffrés (Scouters) après Namek | lore | `CANON_ABSOLU` | 100 |
| `beerus-whis` | Beerus, Whis et la hiérarchie divine | character | `CANON_SUPERVISE` | 98 |
| `super-saiyan-god-blue` | Super Saiyan God & Super Saiyan Blue (SSGSS) | form | `CANON_SUPERVISE` | 95 |
| `beast-gohan-orange-piccolo` | Son Gohan Beast & Orange Piccolo | form | `CANON_SUPERVISE` | 98 |
| `zalama-super-dragon-balls` | Zalama & les Super Dragon Balls | lore | `CANON_SUPERVISE` | 92 |
| `uub-oob` | Uub (Oob) & le Ki Divin du Grand Kaïoshin | character | `CANON_ABSOLU` | 100 |
| `c21-vomi` | C-21 & Vomi (Épouse du Dr Gero) | lore | `CANON_SUPERVISE` | 85 |
| `sdbh-heroes` | Super Dragon Ball Heroes (SDBH) & Xenoverse | work | `NON_CANON_DERIVE` | 10 |
| `dbm-multiverse` | Dragon Ball Multiverse (DBM) | myth | `APOCRYPHE_FANON` | 0 |
| `fillers-anime-garlic-paikuhan` | Fillers de l'anime (Garlic Jr, Paikuhan, Gregory, Maron) | work | `NON_CANON_DERIVE` | 20 |
| `gregory-kaio` | Gregory (Le grillon de Kaïo) | character | `NON_CANON_DERIVE` | 20 |

### Broly (Dragon Ball Super, 2018)

- Identifiant : `broly` · catégorie character · rang `CANON_SUPERVISE` · score 85
- Verdict : Canonique dans sa réinvention DBS (2018), Non-canonique dans les films Z (1993-1994).
- Explication : La version originale de 1993 (scénarisée par Takao Koyama) est hors de la trame canonique bien que Toriyama en ait signé le design initial. En 2018, Akira Toriyama a personnellement réécrit et intégré Broly dans la continuité officielle avec le film Dragon Ball Super: Broly.
- Citation : « Broly est un personnage incroyablement populaire. Tout en préservant son image de base pour ne pas décevoir les fans, j'ai apporté une nouvelle facette à son histoire pour en faire une aventure encore plus fascinante. » — Commentaire officiel de production de Dragon Ball Super: Broly, 2018
- Sources :
  - Film Dragon Ball Super: Broly (2018)
  - Daizenshuu 6 (Films Z)
  - Manga DBS
- Mots-clés : broly, broli, broly dbs, broly 2018, broly super, dbs broly, ブロリー, paragus, super saiyan legendaire, berserk
- Page du site : https://dragonballfr.com/wiki/canon?q=Broly%20(Dragon%20Ball%20Super%2C%202018)

### Broly (Version DBZ 1993 / Films Z de Takao Koyama)

- Identifiant : `broly-dbz-1993` · catégorie character · rang `NON_CANON_DERIVE` · score 20
- Verdict : Non-canonique. Antagoniste exclusif des films Toei Z (1993-1994) scénarisés par Takao Koyama.
- Explication : L'incarnation originale de Broly dans les films 8, 10 et 11 de Dragon Ball Z est hors de la continuité canonique du manga, bien que son design graphique initial ait été dessiné par Akira Toriyama. Son traumatisme lié aux pleurs de Goku et sa folie destructrice appartiennent à la chronologie parallèle de Toei Animation. Seul le Broly redéfini et réécrit par Akira Toriyama dans Dragon Ball Super: Broly (2018) est canonique.
- Citation : « J'avais complètement oublié l'histoire des anciens films de Broly. En 2018, j'ai repris le personnage à zéro en conservant son apparence essentielle mais en réécrivant son histoire pour l'intégrer à la série officielle. » — Paraphrase, pas une citation littérale — Commentaire de production Dragon Ball Super: Broly, 2018
- Sources :
  - Daizenshuu 6 : Movies & TV Specials
  - Films DBZ 8, 10, 11 (Toei Animation)
  - Film DBS Broly (2018)
- Mots-clés : broly 1993, broly dbz 1993, broly dbz, broly z, broly film 1993, broly le super saiyan legendaire 1993, dbz 1993, bio-broly, bio broly, broly second coming, broly kakarotto pleure
- Page du site : https://dragonballfr.com/wiki/canon?q=Broly%20(Version%20DBZ%201993%20%2F%20Films%20Z%20de%20Takao%20Koyama)

### Gogeta

- Identifiant : `gogeta` · catégorie character · rang `CANON_SUPERVISE` · score 85
- Verdict : Canonisé dans Dragon Ball Super: Broly (2018). Ses apparitions dans Fusions (1995) et DBGT sont non-canoniques.
- Explication : La fusion Métamol entre Goku et Vegeta a été inventée par Toriyama dans le manga, mais Gogeta n'apparaissait originellement que dans le film Toei de 1995 et dans GT. Toriyama l'a officiellement réintroduit et validé dans la trame principale lors du combat contre Broly en 2018.
- Sources :
  - Film Dragon Ball Super: Broly (2018)
  - Manga DB Tome 41 (principe de la danse)
- Mots-clés : gogeta, fusion metamol, stardust breaker, soul punisher, janemba
- Page du site : https://dragonballfr.com/wiki/canon?q=Gogeta

### Vegetto (Vegito)

- Identifiant : `vegetto` · catégorie character · rang `CANON_ABSOLU` · score 100
- Verdict : 100% Canon absolu. Créé, nommé et dessiné par Akira Toriyama dans le manga original.
- Explication : Né des boucles d'oreilles Potaras données par le Vieux Kaïoshin. Toriyama a imaginé la fusion Potara pour surprendre ses lecteurs après que le staff de l'anime lui a révélé préparer la fusion Métamol pour le film de Gogeta.
- Sources :
  - Manga Dragon Ball Tome 42 (Chapitres 503-506)
  - Daizenshuu 2
- Mots-clés : vegetto, vegito, potara, potaras, potalas, potala, fusion potara, fusion potala
- Page du site : https://dragonballfr.com/wiki/canon?q=Vegetto%20(Vegito)

### Bardock

- Identifiant : `bardock` · catégorie character · rang `CANON_ABSOLU` · score 95
- Verdict : Canon absolu. Validé dans le manga par Toriyama, développé dans Dragon Ball Minus et DBS Broly.
- Explication : Bien qu'initialement conçu par Toei Animation pour le téléfilm de 1990, Toriyama a tellement adoré le personnage qu'il l'a canonisé en dessinant son visage dans deux cases du manga original (Chapitre 307). Il a ensuite réécrit son départ dans Dragon Ball Minus (2014) aux côtés de sa compagne Gine.
- Citation : « Ce téléfilm m'a tellement ému que j'ai voulu intégrer Bardock dans mon manga. C'est l'un des rares cas où l'anime m'a directement inspiré. » — Daizenshuu 6 : Movies & TV Specials, 1995
- Sources :
  - Manga DB Tome 26 (Chapitre 307)
  - Jaco the Galactic Patrolman (DB Minus)
  - DBS Broly
- Mots-clés : bardock, barduk, dragon ball minus, pere de goku, tatta hitori no saishū kessen
- Page du site : https://dragonballfr.com/wiki/canon?q=Bardock

### Téléfilm Bardock (Le Père de Son Goku, 1990) vs Dragon Ball Minus

- Identifiant : `bardock-tv-special-1990` · catégorie work · rang `NON_CANON_DERIVE` · score 30
- Verdict : Non-canonique dans son déroulement narratif. Remplacé dans la trame officielle par Dragon Ball Minus et DBS Broly.
- Explication : Le téléfilm de 1990 'Le Père de Son Goku' (scénarisé par Katsuyuki Sumisawa chez Toei) a tellement plu à Toriyama qu'il a intégré le visage de Bardock dans deux cases du manga (Chapitre 307). Cependant, les événements du téléfilm (le don de voir l'avenir transmis par un Kanassan, l'escouade de Toma massacrée sur Meat, le bandana ensanglanté, et Goku bébé nu envoyé sur Terre) ont été officiellement remplacés par Akira Toriyama dans Dragon Ball Minus (2014) et le film DBS Broly : Bardock y a une intuition lucide, sa compagne Gine existe, et Goku part plus âgé vêtu d'une armure saiyanne.
- Sources :
  - Manga Dragon Ball Tome 26 (Chapitre 307)
  - Dragon Ball Minus (2014)
  - Film DBS Broly (2018)
  - Daizenshuu 6
- Mots-clés : bardock tv special, bardock telefilm, bardock 1990, tatta hitori no saishu kessen, bardock vs minus, bardock tv special vs minus, premonition de bardock, don de prescience bardock, bandana ensanglante bardock
- Page du site : https://dragonballfr.com/wiki/canon?q=T%C3%A9l%C3%A9film%20Bardock%20(Le%20P%C3%A8re%20de%20Son%20Goku%2C%201990)%20vs%20Dragon%20Ball%20Minus

### Son Goku : Origine Saiyan (Kakarotto)

- Identifiant : `goku-saiyan-kakarotto` · catégorie character · rang `CANON_ABSOLU` · score 100
- Verdict : 100% Canon absolu. Révélé par Raditz dans le manga original (Chapitre 195).
- Explication : Son Goku est un Saiyan de basse classe né sur la planète Vegeta sous le nom de Kakarotto (Kakarot). Envoyé sur Terre dans une capsule spatiale pour survivre aux soupçons pesant sur Freezer (Dragon Ball Minus / Jaco / DBS Broly), il a été recueilli par Grand-Père Son Gohan. Sa véritable nature extraterrestre et son nom de naissance saiyan sont révélés dès l'arrivée de son frère Raditz au chapitre 195 du manga.
- Citation : « Goku est un Saiyan envoyé depuis la planète Vegeta. J'ai pensé que révéler ses origines extraterrestres donnerait un nouvel élan spectaculaire à l'histoire. » — Paraphrase, pas une citation littérale — Daizenshuu 2 : Story Guide, 1995
- Sources :
  - Manga Dragon Ball Tome 17 (Chapitre 195)
  - Dragon Ball Minus
  - Film DBS Broly (2018)
- Mots-clés : goku est-il un saiyan, goku saiyan, goku est un saiyan, kakarotto, kakarot, origine saiyan goku, nature saiyanne de goku, vrai nom de goku, nom saiyan de goku, goku extraterrestre, カカロット
- Page du site : https://dragonballfr.com/wiki/canon?q=Son%20Goku%20%3A%20Origine%20Saiyan%20(Kakarotto)

### Destruction de la planète Vegeta par Freezer

- Identifiant : `destruction-planete-vegeta` · catégorie lore · rang `CANON_ABSOLU` · score 100
- Verdict : 100% Canon absolu. Établi dans le manga original (Chapitre 257) et illustré dans Dragon Ball Minus et DBS Broly.
- Explication : Freezer a anéanti la planète Vegeta et la quasi-totalité du peuple Saiyan avec une gigantesque Supernova par crainte de la légende du Super Saiyan et du Super Saiyan God. Bien que Freezer ait prétendu aux survivants (Vegeta, Nappa, Raditz) qu'un météore géant avait détruit leur monde, la vérité est révélée par Dodoria à Vegeta au chapitre 257 du manga. Dragon Ball Super a précisé que Beerus avait préalablement donné son accord ou suggéré cette destruction.
- Sources :
  - Manga Dragon Ball Tome 22 (Chapitre 257)
  - Dragon Ball Minus
  - Film DBS Broly (2018)
  - Manga DBS Chapitre 69
- Mots-clés : destruction planete vegeta, freezer a detruit la planete vegeta, freezer detruit vegeta, destruction de vegeta, planete vegeta freezer, pourquoi freezer a detruit la planete vegeta, genocide saiyan freezer
- Page du site : https://dragonballfr.com/wiki/canon?q=Destruction%20de%20la%20plan%C3%A8te%20Vegeta%20par%20Freezer

### Dragon Ball Minus & Jaco the Galactic Patrolman

- Identifiant : `jaco-minus` · catégorie work · rang `CANON_ABSOLU` · score 100
- Verdict : 100% Canon absolu. Écrit et dessiné intégralement par Akira Toriyama en 2013-2014.
- Explication : Préambule officiel à Dragon Ball, publié par Toriyama dans le Weekly Shonen Jump. Il établit la rencontre entre Jaco, Bulma enfant et sa sœur aînée Tights, ainsi que les circonstances exactes du départ de Son Goku enfant de la planète Vegeta, envoyé par Bardock et Gine pour le protéger des soupçons pesant sur Freezer.
- Sources :
  - Jaco the Galactic Patrolman (manga d'Akira Toriyama, 2013-2014)
  - Dragon Ball Minus (Jump Comics)
  - Film DBS Broly (2018)
- Mots-clés : jaco, dragon ball minus, jaco le patrouilleur galactique, depart goku minus, origine goku capsule, tights, omori
- Page du site : https://dragonballfr.com/wiki/canon?q=Dragon%20Ball%20Minus%20%26%20Jaco%20the%20Galactic%20Patrolman

### Gine (Mère de Son Goku)

- Identifiant : `gine` · catégorie character · rang `CANON_ABSOLU` · score 100
- Verdict : 100% Canon absolu. Créée et dessinée par Akira Toriyama dans Dragon Ball Minus (2014).
- Explication : Toriyama a révélé pour la première fois l'existence de la mère de Son Goku dans le Saikyō Jump de mars 2014 avant de la mettre en scène dans Dragon Ball Minus. Contrairement aux guerriers saiyans belliqueux, Gine avait un tempérament doux et travaillait au centre de distribution de viande sur la planète Vegeta.
- Citation : « Son nom est Gine. Elle a autrefois combattu dans l'escouade de Bardock, mais sa nature douce la rendait inadaptée au combat. Ils ont développé un lien affectif rare chez les Saiyans, où les unions ne servent d'ordinaire qu'à la reproduction. » — Saikyō Jump Mars 2014 (Entretien Akira Toriyama), 2014
- Sources :
  - Saikyō Jump Mars 2014
  - Dragon Ball Minus (2014)
  - Film Dragon Ball Super: Broly (2018)
- Mots-clés : gine, mere de goku, femme de bardock, compagne de bardock, mere kakarotto
- Page du site : https://dragonballfr.com/wiki/canon?q=Gine%20(M%C3%A8re%20de%20Son%20Goku)

### C-16 et Gebō (Le fils du Dr Gero)

- Identifiant : `c16-fils-gero` · catégorie lore · rang `CANON_ABSOLU` · score 95
- Verdict : Canon absolu. Histoire intime de C-16 dévoilée par Akira Toriyama en 2014.
- Explication : Dans l'émission Mandō Kobayashi (2014), Akira Toriyama a révélé que le Dr Gero avait conçu le robot C-16 à l'image exacte de son fils défunt, un soldat de haut rang de l'Armée du Ruban Rouge tombé sous une balle ennemie. Pris d'une affection paternelle protectrice, Gero l'a doté d'une puissance colossale mais d'une programmation pacifique pour éviter qu'il ne soit à nouveau détruit au combat.
- Citation : « Le modèle de C-16 était le propre fils du Dr Gero, mort jeune comme soldat du Ruban Rouge. C'est pourquoi Gero lui a donné une personnalité douce et refusait de le voir combativement engagé. » — Mandō Kobayashi (Fuji TV ONE) — Entretien Akira Toriyama, 2014
- Sources :
  - Mandō Kobayashi Mars 2014
  - Dragon Ball Super: Super Hero (arbre généalogique Red Ribbon)
- Mots-clés : c16, c-16, fils de gero, fils du docteur gero, gebo, gevo, pourquoi c16 est gentil
- Page du site : https://dragonballfr.com/wiki/canon?q=C-16%20et%20Geb%C5%8D%20(Le%20fils%20du%20Dr%20Gero)

### Noms civils de C-17 (Lapis) et C-18 (Lazuli)

- Identifiant : `c17-lapis-c18-lazuli` · catégorie lore · rang `CANON_ABSOLU` · score 100
- Verdict : Canon absolu. Révélé directement par Akira Toriyama.
- Explication : Dans une session de questions/réponses du Super Exciting Guide puis du V-Jump (2014), Toriyama a dévoilé que C-17 et C-18 étaient des jumeaux humains nommés Lapis et Lazuli avant d'être kidnappés et modifiés par le Dr Gero.
- Sources :
  - Super Exciting Guide
  - V-Jump Mai 2014 (Toriyama Q&A)
- Mots-clés : lapis, lazuli, vrai nom c17, vrai nom c18, humains artificiels
- Page du site : https://dragonballfr.com/wiki/canon?q=Noms%20civils%20de%20C-17%20(Lapis)%20et%20C-18%20(Lazuli)

### Véritable nom de Mr. Satan (Mark)

- Identifiant : `mr-satan-mark` · catégorie lore · rang `CANON_ABSOLU` · score 100
- Verdict : Canon absolu. Révélé par Akira Toriyama dans le Super Exciting Guide (2009).
- Explication : Mr. Satan est son pseudonyme de ring de combat. Son véritable prénom est Mark (anagramme de Akuma, diable en japonais). Dans son secteur culturel, il n'existe pas de noms de famille.
- Sources :
  - Super Exciting Guide : Character Volume (2009)
  - docs/reference/toriyama-databook-seg.md
- Mots-clés : mark, vrai nom satan, mr satan, nom de famille hercule
- Page du site : https://dragonballfr.com/wiki/canon?q=V%C3%A9ritable%20nom%20de%20Mr.%20Satan%20(Mark)

### Dragon Ball GT (SSJ4, Baby, Dragons)

- Identifiant : `db-gt` · catégorie work · rang `NON_CANON_DERIVE` · score 15
- Verdict : Non-canonique à la continuité Toriyama. Qualifié de 'Grand Side-Story' par l'auteur.
- Explication : Produit par Toei Animation sans implication narrative d'Akira Toriyama. L'auteur a uniquement fourni le titre 'GT' (Grand Touring), le logo, le design initial du trio Goku/Trunks/Pan et quelques planches préliminaires.
- Citation : « Pour GT, la seule chose que j'ai faite a été de trouver le titre, de dessiner le design initial des personnages principaux et de quelques machines. Étant libéré des contraintes d'une sérialisation, j'ai pu apprécier Dragon Ball GT en simple spectateur, comme une merveilleuse histoire parallèle (grand side-story). » — Dragon Ball GT DVD Box 'Dragon Box GT' (Introduction de Toriyama), 2005
- Sources :
  - Dragon Box GT
- Mots-clés : gt, dragon ball gt, baby, omega shenron, li shenron
- Page du site : https://dragonballfr.com/wiki/canon?q=Dragon%20Ball%20GT%20(SSJ4%2C%20Baby%2C%20Dragons)

### Super Saiyan 4 (SSJ4)

- Identifiant : `super-saiyan-4` · catégorie form · rang `CANON_SUPERVISE` · score 85
- Verdict : Le Super Saiyan 4 existe officiellement dans Dragon Ball GT et dans Dragon Ball DAIMA. Préciser la version permet de répondre sur sa continuité.
- Explication : Le site officiel distingue explicitement Son Goku Super Saiyan 4 — DAIMA. Son existence dans DAIMA ne suffit pas à intégrer rétroactivement les événements de GT dans cette série. Une appellation commune ne démontre ni une continuité narrative unique ni une égalité de puissance.
- Sources :
  - https://en.dragon-ball-official.com/news/01_3980.html
  - https://dragon-ball-official.com/about/
- Mots-clés : super saiyan 4, ssj4, transformation ssj4, oozaru dore, katsuyoshi nakatsuru ssj4, goku ssj4, vegeta ssj4, gogeta ssj4
- Page du site : https://dragonballfr.com/wiki/canon?q=Super%20Saiyan%204%20(SSJ4)

### Super Saiyan 4 — Dragon Ball GT

- Identifiant : `super-saiyan-4-gt` · catégorie form · rang `NON_CANON_DERIVE` · score 20
- Verdict : Version officielle de Dragon Ball GT. Ses événements doivent être attribués à GT et distingués de la version DAIMA.
- Explication : Dragon Ball GT est présenté parmi les séries animées sur le site officiel. Le classement dérivé décrit ici sa relation au manga original ; il ne signifie pas que cette production serait une création de fans.
- Sources :
  - https://dragon-ball-official.com/about/
  - Dragon Ball GT (Toei Animation)
- Mots-clés : super saiyan 4 gt, ssj4 gt, goku ssj4 gt, vegeta ssj4 gt, gogeta ssj4 gt, super saiyan 4 dragon ball gt
- Page du site : https://dragonballfr.com/wiki/canon?q=Super%20Saiyan%204%20%E2%80%94%20Dragon%20Ball%20GT

### Super Saiyan 4 — Dragon Ball DAIMA

- Identifiant : `super-saiyan-4-daima` · catégorie form · rang `CANON_SUPERVISE` · score 85
- Verdict : Version officielle attestée dans Dragon Ball DAIMA. Elle ne doit pas recevoir le verdict réservé à la version GT.
- Explication : La notice officielle du 22 janvier 2026 identifie Son Goku Super Saiyan 4 — DAIMA et le rattache explicitement à cet anime. Cette source confirme la version et son œuvre, sans établir un classement de puissance face au Super Saiyan God ni fusionner les continuités.
- Sources :
  - https://en.dragon-ball-official.com/news/01_3980.html
- Mots-clés : super saiyan 4 daima, ssj4 daima, goku ssj4 daima, super saiyan 4 dans daima, ssj4 dans daima, super saiyan 4 de daima, ssj4 de daima
- Page du site : https://dragonballfr.com/wiki/canon?q=Super%20Saiyan%204%20%E2%80%94%20Dragon%20Ball%20DAIMA

### Super Saiyan 4 vs Super Saiyan God / Blue (Canonicité & Débat)

- Identifiant : `ssj4-vs-ssjg` · catégorie form · rang `CANON_SUPERVISE` · score 85
- Verdict : Préciser la version GT ou DAIMA du Super Saiyan 4. Son statut officiel ne démontre pas un classement de puissance face au God ou au Blue.
- Explication : Le Super Saiyan 4 est attesté dans GT et DAIMA ; le God et le Blue apparaissent dans les productions Dragon Ball Super. Une comparaison exige une scène ou une déclaration primaire attribuée à une œuvre précise. Aucun résultat universel ne se déduit du seul nom des transformations.
- Sources :
  - https://en.dragon-ball-official.com/news/01_3980.html
  - Film Dragon Ball Z: Battle of Gods (2013)
  - Film Dragon Ball Z: La Résurrection de F (2015)
- Mots-clés : ssj4 vs ssjg, ssj4 vs ssg, ssj4 vs ssgss, ssj4 vs ssj blue, super saiyan 4 vs super saiyan god, ssj4 vs god, ssj4 ou god, ssj god vs ssj4
- Page du site : https://dragonballfr.com/wiki/canon?q=Super%20Saiyan%204%20vs%20Super%20Saiyan%20God%20%2F%20Blue%20(Canonicit%C3%A9%20%26%20D%C3%A9bat)

### Cooler & Metal Cooler

- Identifiant : `cooler` · catégorie character · rang `NON_CANON_DERIVE` · score 20
- Verdict : Non-canonique. Conçu pour les films 5 et 6 par Toei Animation et Takao Koyama.
- Explication : Bien qu'Akira Toriyama ait dessiné l'apparence de Cooler et sa transformation finale à la demande de Toei Animation, le frère aîné de Freezer n'apparaît dans aucun chapitre du manga original ni dans Dragon Ball Super. Les films 'La Revanche de Cooler' et 'Cent Mille Guerriers de Métal' se déroulent dans une chronologie incompatible avec les événements de Namek et de la Terre.
- Citation : « J'envisage les films de cinéma comme des histoires situées dans une dimension parallèle à celle de mon manga original. » — Daizenshuu 6 : Movies & TV Specials, 1995
- Sources :
  - Daizenshuu 6 : Movies & TV Specials
  - Manga Dragon Ball (Tomes 27-28)
  - Jump Comics Film Animation Comics
- Mots-clés : cooler, kula, metal cooler, forme finale cooler, sauzer, neiz, dore, escadron cooler, film cooler
- Page du site : https://dragonballfr.com/wiki/canon?q=Cooler%20%26%20Metal%20Cooler

### Janemba

- Identifiant : `janemba` · catégorie character · rang `NON_CANON_DERIVE` · score 20
- Verdict : Non-canonique. Antagoniste exclusif du film 12 Fusions (1995).
- Explication : Né de l'explosion de la machine purificatrice d'âmes aux Enfers, Janemba a été imaginé par le scénariste Takao Koyama pour servir d'adversaire à la première apparition de la fusion Métamol Gogeta au cinéma. Akira Toriyama en a réalisé le design sur demande du studio, mais Janemba n'appartient à aucune continuité canonique.
- Sources :
  - Daizenshuu 6 : Movies & TV Specials
  - Film Dragon Ball Z : Fusions (1995)
- Mots-clés : janemba, super janemba, saike demon, monde des morts janemba, epee janemba, film fusions
- Page du site : https://dragonballfr.com/wiki/canon?q=Janemba

### Tapion, Hildegarn et l'Épée de Trunks

- Identifiant : `tapion-epee-trunks` · catégorie character · rang `NON_CANON_DERIVE` · score 20
- Verdict : Non-canonique. Tapion, Hildegarn et l'épée que Tapion confie à Trunks viennent du seul film Toei L'Attaque du Dragon (1995).
- Explication : Le film 13 'L'Attaque du Dragon' (1995) met en scène Tapion offrant son épée au jeune Trunks du présent. Cependant, dans le manga original et le chapitre spécial 'Trunks the Story', Trunks du futur combat les cyborgs dans une trame apocalyptique où Tapion et Hildegarn n'ont jamais existé.
- Sources :
  - Manga Dragon Ball Tome 33 (Trunks the Story)
  - Daizenshuu 6
  - Film L'Attaque du Dragon (1995)
- Mots-clés : tapion, hildegarn, epee de trunks, minotia, ocarina tapion, attaque du dragon, konatsien
- Page du site : https://dragonballfr.com/wiki/canon?q=Tapion%2C%20Hildegarn%20et%20l'%C3%89p%C3%A9e%20de%20Trunks

### Bojack et les Mercenaires de l'Espace

- Identifiant : `bojack-zangya` · catégorie character · rang `NON_CANON_DERIVE` · score 20
- Verdict : Non-canonique. Conçu par Toei Animation pour le film 9 (1993).
- Explication : Scénarisé par Takao Koyama pour s'insérer juste après la mort de Son Goku lors des Cell Games. Toriyama a réalisé les dessins préparatoires de Bojack et de ses acolytes à la demande du studio, mais les événements du tournoi d'arts martiaux de la famille Dollar ne font pas partie de la trame du manga original.
- Sources :
  - Daizenshuu 6 : Movies & TV Specials
  - Film Dragon Ball Z : Les Mercenaires de l'Espace (1993)
- Mots-clés : bojack, boujack, zangya, bido, bujin, goku ssj2 bojack, les mercenaires de l'espace
- Page du site : https://dragonballfr.com/wiki/canon?q=Bojack%20et%20les%20Mercenaires%20de%20l'Espace

### Thalès (Turles) & l'Arbre Sacré

- Identifiant : `thales-arbre-sacre` · catégorie character · rang `NON_CANON_DERIVE` · score 20
- Verdict : Non-canonique. Film Toei Animation de 1990 explorant un Son Goku maléfique alternatif.
- Explication : Imaginé par Takao Koyama et Toei Animation pour explorer ce que serait devenu Son Goku s'il n'avait pas perdu la mémoire en tombant sur la tête. Toriyama a dessiné le charadesign de Thalès, mais le film est chronologiquement incompatible avec la saga Namek (Son Goku vivant sur Terre avec Kaio-ken alors que Yamcha, Chaozu et Tenshinhan sont encore en vie).
- Sources :
  - Daizenshuu 6 : Movies & TV Specials
  - Film Dragon Ball Z : Le Combat Fratricide (1990)
- Mots-clés : thales, turles, arbre sacre, shinseiju, fruit arbre sacre, sosie de goku, film thales
- Page du site : https://dragonballfr.com/wiki/canon?q=Thal%C3%A8s%20(Turles)%20%26%20l'Arbre%20Sacr%C3%A9

### Films DBZ vintage (Cycles Toei 1986-1995)

- Identifiant : `films-toei-vintage` · catégorie work · rang `NON_CANON_DERIVE` · score 20
- Verdict : Non-canoniques. Univers parallèles conçus par Toei Animation et Takao Koyama.
- Explication : Ces films ne peuvent pas s'insérer logiquement dans la chronologie du manga original (personnages morts encore vivants, Son Goku présent sur Terre pendant Namek, etc.). Toriyama a seulement réalisé certains charadesigns à la demande du studio.
- Citation : « J'envisage les films de cinéma comme des histoires situées dans une dimension parallèle à celle de mon manga original. » — Daizenshuu 6 : Movies & TV Specials, 1995
- Sources :
  - Daizenshuu 6
- Mots-clés : films toei, films dbz, films vintage, oav dbz, slug, c-13, film z, dimensions paralleles
- Page du site : https://dragonballfr.com/wiki/canon?q=Films%20DBZ%20vintage%20(Cycles%20Toei%201986-1995)

### Tarble (Frère de Vegeta)

- Identifiant : `tarble` · catégorie character · rang `CANON_SUPERVISE` · score 90
- Verdict : Canonique. Conçu par Toriyama pour l'OAV de 2008 et mentionné dans Battle of Gods.
- Explication : L'histoire originale de l'OAV 2008 'Salut ! Son Goku et ses amis sont de retour !!' a été écrite par Akira Toriyama lui-même. Tarble est ensuite expressément mentionné par Bulma dans le film Battle of Gods (2013) et dans le manga Dragon Ball Super.
- Sources :
  - OAV Jump Super Anime Tour 2008
  - Film Battle of Gods (2013)
  - DBS Manga Tome 1
- Mots-clés : tarble, table, frere de vegeta, tarble frere de vegeta, tarble est-il canon, femme de tarble, gure, salada, abo cado, kado
- Page du site : https://dragonballfr.com/wiki/canon?q=Tarble%20(Fr%C3%A8re%20de%20Vegeta)

### Piccolo : Personnage préféré de Toriyama

- Identifiant : `piccolo-favori` · catégorie lore · rang `CANON_ABSOLU` · score 100
- Verdict : Canon absolu. Affirmation constante et confirmée de 1995 à 2022.
- Explication : Toriyama a toujours affirmé que Piccolo était son personnage favori, bien avant Goku et Vegeta. C'est pour cette raison qu'il a placé Piccolo et Gohan au centre absolu du film Dragon Ball Super: Super Hero en 2022.
- Citation : « Je suppose que j'aime Piccolo le plus après tout... Avec Piccolo, son passé de méchant le rend plus intéressant à développer que Goku, qui est d'une pureté absolue. » — Paraphrase, pas une citation littérale — Daizenshuu 2 : Story Guide (1995) & Interview Super Hero (2022), 1995
- Sources :
  - Daizenshuu 2
  - Interview DBS Super Hero (2022)
- Mots-clés : piccolo favori, personnage prefere toriyama, personnage favori toriyama, personnage prefere d'akira toriyama, personnage favori d'akira toriyama, auteur aime piccolo, piccolo toriyama, prefere de toriyama, favori de toriyama
- Page du site : https://dragonballfr.com/wiki/canon?q=Piccolo%20%3A%20Personnage%20pr%C3%A9f%C3%A9r%C3%A9%20de%20Toriyama

### Super Saiyan 5 & Dragon Ball AF

- Identifiant : `super-saiyan-5-af` · catégorie myth · rang `APOCRYPHE_FANON` · score 0
- Verdict : 100% Apocryphe & Fanon. Canular né sur Internet en 1999.
- Explication : Créé à l'origine par David Montiel Franco (Tablos) comme fan-art dans un magazine espagnol, puis propagé mondialement comme fausse rumeur de suite officielle. N'a aucun lien avec Akira Toriyama, bien que Toyotaro (alors Toyble) s'en soit inspiré pour son doujinshi amateur avant d'être engagé par Shueisha.
- Sources :
  - Hobby Consolas (1999)
- Mots-clés : super saiyan 5, ssj5, dragon ball af, zaiko, xicor, toyble
- Page du site : https://dragonballfr.com/wiki/canon?q=Super%20Saiyan%205%20%26%20Dragon%20Ball%20AF

### Dragon Ball Daima

- Identifiant : `daima` · catégorie work · rang `CANON_SUPERVISE` · score 98
- Verdict : Canonique. Dernière œuvre majeure dont Akira Toriyama a conçu l'histoire et les designs.
- Explication : Akira Toriyama s'est impliqué à un niveau record dans Dragon Ball Daima : il a créé le concept original, l'histoire complète, la structure du Royaume des Démons (Makai), les vaisseaux, ainsi que l'intégralité des nouveaux personnages et monstres.
- Citation : « Je me suis retrouvé très impliqué dans cette série, bien plus que d'habitude. J'ai créé l'histoire, les décors et de nombreux designs. C'est une grande aventure palpitante ! » — Message officiel d'annonce de Dragon Ball Daima (New York Comic Con), 2023
- Sources :
  - Dragon Ball Daima (2024)
  - Annonce officielle New York Comic Con 2023
- Mots-clés : daima, dragon ball daima, glorio, panzy, gomah, royaume des demons, daima realm, demon realm, royaume demoniaque, royaume des demons daima, makai, tamagami
- Page du site : https://dragonballfr.com/wiki/canon?q=Dragon%20Ball%20Daima

### Origine des Dieux Kaïo et Kaïoshin (Planète du Noyau)

- Identifiant : `dieu-noyau-monde` · catégorie lore · rang `CANON_ABSOLU` · score 100
- Verdict : Canon absolu. Révélé par Akira Toriyama dans le Super Exciting Guide (2009).
- Explication : Les Kaïo et Kaïoshin naissent de fruits sur l'Arbre du Monde de la Planète Kaishin-sei. Ils sont asexués, vivent 75 000 ans et seuls les fruits dorés rarissimes donnent naissance aux Kaïoshin.
- Sources :
  - Super Exciting Guide : Character Volume (2009)
  - docs/reference/toriyama-databook-seg.md
- Mots-clés : kaishin-sei, shin-jin, arbre du monde, fruits dores, makaio, origine kaioshin, kaiju
- Page du site : https://dragonballfr.com/wiki/canon?q=Origine%20des%20Dieux%20Ka%C3%AFo%20et%20Ka%C3%AFoshin%20(Plan%C3%A8te%20du%20Noyau)

### Cellules S (S-Cells) et déclencheur Super Saiyan

- Identifiant : `s-cells` · catégorie lore · rang `CANON_ABSOLU` · score 95
- Verdict : Canon absolu. Concept biologique formulé par Akira Toriyama.
- Explication : Dans le Saikyō Jump de janvier 2018, Toriyama explique que pour devenir Super Saiyan, un corps saiyan doit posséder un seuil suffisant de 'Cellules S', favorisées par un esprit doux et un entraînement rigoureux. Goten et Trunks en ont hérité en grande quantité.
- Sources :
  - Saikyō Jump Janvier 2018 (Toriyama Q&A)
- Mots-clés : s-cells, cellules s, declencheur super saiyan, coeur pur, goten trunks super saiyan
- Page du site : https://dragonballfr.com/wiki/canon?q=Cellules%20S%20(S-Cells)%20et%20d%C3%A9clencheur%20Super%20Saiyan

### Dragon Ball Super (Manga de Toyotaro)

- Identifiant : `dragon-ball-super-manga` · catégorie work · rang `CANON_SUPERVISE` · score 90
- Verdict : Canon supervisé. Scénarios validés et storyboards annotés par Toriyama.
- Explication : Toyotaro dessine le manga sous la supervision directe de Toriyama. Toriyama fournissait le plan de trame général, corrigeait les storyboards case par case et écrivait les dialogues clés.
- Sources :
  - Dragon Ball Super (Jump Comics)
  - Entretiens croisés Toriyama x Toyotaro
- Mots-clés : dbs manga, toyotaro, moro, granolah, ultra instinct, ultra ego
- Page du site : https://dragonballfr.com/wiki/canon?q=Dragon%20Ball%20Super%20(Manga%20de%20Toyotaro)

### Multiplicateurs officiels du Super Saiyan (x50, x2, x4)

- Identifiant : `multiplicateurs-super-saiyan` · catégorie lore · rang `EXTENSION_OFFICIELLE` · score 75
- Verdict : Officiel selon le Daizenshuu 7 et le Super Exciting Guide (2009). SSJ1 = x50, SSJ2 = x2 de SSJ1 (x100), SSJ3 = x4 de SSJ2 (x400).
- Explication : Akira Toriyama a précisé qu'en dessinant l'éveil du Super Saiyan, il pensait à une multiplication par 10 car 50 lui semblait démesuré, mais que pour rester cohérent face au Kaio-ken x20 de Goku, les guides officiels de Shueisha ont gravé le multiplicateur par 50. Le Super Exciting Guide (2009) a ensuite complété la hiérarchie : SSJ2 = 2x SSJ1 (x100 de la base) et SSJ3 = 4x SSJ2 (x400 de la base).
- Sources :
  - Daizenshuu 7 : Dictionnaire de Dragon Ball (p. 83)
  - Super Exciting Guide : Story Volume (2009)
  - Entretien Akira Toriyama (Daizenshuu 6)
- Mots-clés : multiplicateur, multiplicateurs, multiplicateur super saiyan, multiplicateur ssj, ssj x50, ssj2 x100, ssj3 x400, multiplicateur ssj2, multiplicateur ssj3, seg multiplicateur, puissance super saiyan, facteur multiplicateur
- Page du site : https://dragonballfr.com/wiki/canon?q=Multiplicateurs%20officiels%20du%20Super%20Saiyan%20(x50%2C%20x2%2C%20x4)

### L'unité Kiri (Babidi) et conversion en Sentōryoku

- Identifiant : `unite-kiri-babidi` · catégorie lore · rang `CANON_ABSOLU` · score 100
- Verdict : 100% Canon absolu dans le manga (Tome 38). Yakon = 800 Kiri, Goku SSJ2 = 3 000 Kiri. Seuil de destruction planétaire = 200 à 300 Kiri.
- Explication : Introduit par Akira Toriyama dans l'arc Majin Boo afin de contourner l'inflation astronomique des scouters. Babidi utilise un appareil magique mesurant le ki en Kiri : Yakon absorbe la lumière et atteint 800 Kiri, tandis que Goku passant en SSJ2 sature le compteur à 3 000 Kiri. La conversion « 1 Kiri ≈ 50 000 unités scouter », répandue chez les fans, n'a aucune source officielle.
- Sources :
  - Manga Dragon Ball Tome 38 (Chapitres 450-452)
- Mots-clés : kiri, unite kiri, kiri babidi, yakon kiri, kiri sentoryoku, conversion kiri, mesure babidi
- Page du site : https://dragonballfr.com/wiki/canon?q=L'unit%C3%A9%20Kiri%20(Babidi)%20et%20conversion%20en%20Sent%C5%8Dryoku

### Puissance Vegetto (Potara) vs Gogeta (Métamol)

- Identifiant : `fusion-potara-vs-metamol-puissance` · catégorie lore · rang `EXTENSION_OFFICIELLE` · score 75
- Verdict : Le manga établit la supériorité naturelle des Potaras (rivalité + pas d'égalisation imposée). Le Super Exciting Guide formalise une formule de multiplication (A x B).
- Explication : Dans le manga, le Vieux Kaïoshin affirme que la fusion Potara est supérieure à la danse Métamol : les utilisateurs n'ont pas besoin d'aligner leur puissance sur le plus faible, la fusion dure sans limite de temps pour les mortels à l'époque de Z, et le lien de rivaux de Goku et Vegeta amplifie le résultat. Le Super Exciting Guide (2009) ajoute que l'effet Potara est comparable à une multiplication des forces de combat.
- Sources :
  - Manga Dragon Ball Tome 42 (Chapitre 504)
  - Super Exciting Guide : Story Volume (2009)
  - Daizenshuu 7
- Mots-clés : potara vs metamol, fusion potara vs metamol, fusion potara vs fusion metamol, fusion potara est superieure, fusion potara superieure, potara superieure, potara est superieure, potara superieure metamol, potara superieure a la fusion metamol, vegetto vs gogeta, vegetto plus fort que gogeta, vegetto est-il plus fort que gogeta, vegetto contre gogeta, gogeta vs vegito, gogeta vs vegetto, gogeta ou vegetto, gogeta ou vegito, gogeta contre vegito, gogeta contre vegetto, comparaison potara metamol, comparaison vegetto gogeta, puissance vegetto vs gogeta, puissance gogeta vs vegetto, puissance gogeta vs vegito, multiplication potara, addition metamol, fusion comparaison puissance, potara ou metamol, potala ou metamol, potala vs metamol, formule potara seg
- Page du site : https://dragonballfr.com/wiki/canon?q=Puissance%20Vegetto%20(Potara)%20vs%20Gogeta%20(M%C3%A9tamol)

### Majin Buu Pur (Kid Buu) vs Buuhan

- Identifiant : `kid-buu-vs-buuhan` · catégorie lore · rang `CANON_ABSOLU` · score 100
- Verdict : Majin Buu Pur (Kid Buu) est plus fort que Majin Buu ayant absorbé Gohan (Buuhan).
- Explication : Kid Buu est la forme originelle et ultime de Majin Buu, incarnation absolue du mal et de la destruction sans frein ni bride morale. Établi à travers l'ensemble des médias officiels de Dragon Ball comme l'adversaire suprême et qualifié d'« ennemi le plus fort de l'univers » (Daizenshuu 2), il représente le sommet de dangerosité et d'invulnérabilité de Majin Buu, surpassant Buuhan et exigeant les forces vives du cosmos entier concentrées dans le Super Genkidama pour être anéanti.
- Sources :
  - Manga Dragon Ball Tome 42
  - Daizenshuu 2 : Story Guide
  - Anime Dragon Ball Z
- Mots-clés : kid buu vs buuhan, kid buu plus fort que buuhan, buuhan vs kid buu, buu pur vs buuhan, kid buu ou buuhan, buuhan ou kid buu, majin buu pur ou buuhan, majin buu pur vs buuhan, qui est le plus fort entre kid buu et buuhan, qui est le plus fort entre majin buu pur et buuhan, qui est le plus fort entre majin buu pur (kid buu) et majin buu ayant absorbe gohan (buuhan), qui est le plus fort entre kid buu et buu ayant absorbe gohan, kid buu plus fort, kid boo vs buuhan
- Page du site : https://dragonballfr.com/wiki/canon?q=Majin%20Buu%20Pur%20(Kid%20Buu)%20vs%20Buuhan

### Son Goku Super Saiyan 3 vs Gohan Ultime (Ultimate Gohan)

- Identifiant : `goku-ssj3-vs-ultimate-gohan` · catégorie lore · rang `CANON_ABSOLU` · score 100
- Verdict : Son Goku Super Saiyan 3 est plus fort que Gohan dans sa forme ultime (Ultimate Gohan).
- Explication : Son Goku en Super Saiyan 3 est le guerrier Z d'élite suprême de la saga Buu. Seul combattant capable d'affronter Kid Buu au corps à corps lors de l'ultime bataille pour la survie du macrocosme, Goku sublime la puissance brute par son génie martial, sa maîtrise du combat au-delà des limites et ses ressources héroïques, surpassant Gohan Ultime à travers l'ensemble des médias de l'œuvre (comme illustré notamment face à Hildegarn dans le film 13).
- Sources :
  - Manga Dragon Ball Tomes 41-42
  - Daizenshuu 2 : Story Guide
  - Film DBZ 13 : L'Attaque du Dragon
- Mots-clés : goku ssj3 vs gohan ultime, goku ssj3 vs ultimate gohan, goku ssj3 plus fort que gohan, goku ssj3 plus fort que gohan ultime, goku ssj3 plus fort qu'ultimate gohan, ultimate gohan vs goku ssj3, gohan ultime vs goku ssj3, goku super saiyan 3 vs gohan, goku super saiyan 3 vs gohan ultime, goku super saiyan 3 vs ultimate gohan, qui est le plus fort dans la saga buu entre goku super saiyan 3 et gohan, qui est le plus fort dans la saga buu entre goku ssj3 et gohan ultime, qui est le plus fort dans la saga buu entre goku super saiyan 3 et gohan dans sa derniere forme (ultimate gohan), qui est le plus fort entre goku super saiyan 3 et gohan dans sa derniere forme, qui est le plus fort entre goku ssj3 et ultimate gohan, goku ssj3 ou gohan ultime, goku ssj3 ou ultimate gohan
- Page du site : https://dragonballfr.com/wiki/canon?q=Son%20Goku%20Super%20Saiyan%203%20vs%20Gohan%20Ultime%20(Ultimate%20Gohan)

### Cell Parfait (Super Perfect Cell) vs Son Gohan Super Saiyan 2

- Identifiant : `cell-parfait-vs-gohan-ssj2` · catégorie lore · rang `CANON_ABSOLU` · score 100
- Verdict : Cell Parfait (la forme avec des éclairs) est le plus fort de la saga Cell, devant Gohan SSJ2.
- Explication : Selon les appellations officielles de Dragon Ball, il convient de distinguer 'Cell forme parfaite' (après absorption de C-18) et 'Cell Parfait' (forme ressuscitée avec éclairs issue du Zenkai après son explosion). Doté de l'aura du Super Saiyan 2 et du Déplacement Instantané, Cell Parfait représente l'apogée de puissance de l'arc : il brise le bras gauche de Gohan d'une seule attaque, réduit son Ki de moitié et accule Gohan lors du choc des Kamehamehas, n'étant submergé par le Père-Fils Kamehameha que grâce au soutien spirituel de Goku et à la diversion décisive de Vegeta.
- Sources :
  - Manga Dragon Ball Tome 35 (Chapitres 413-416)
  - Daizenshuu 2 : Story Guide
  - Daizenshuu 7 : Le Grand Dictionnaire
- Mots-clés : cell parfait vs gohan ssj2, cell parfait ou gohan ssj2, cell parfait plus fort que gohan, cell parfait plus fort que gohan ssj2, super perfect cell vs gohan ssj2, super perfect cell ou gohan ssj2, qui est le plus fort dans la saga cell entre cell dans sa derniere forme et gohan ssj2, qui est le plus fort dans la saga cell entre cell et gohan, qui est le plus fort dans la saga cell entre cell forme parfaite et gohan ssj2, qui est le plus fort entre cell dans sa derniere forme et gohan ssj2, qui est le plus fort entre cell parfait et gohan ssj2, qui est le plus fort entre cell et gohan ssj2, cell forme parfaite vs cell parfait, cell parfait ou cell forme parfaite, plus fort saga cell, qui est le plus fort de la saga cell
- Page du site : https://dragonballfr.com/wiki/canon?q=Cell%20Parfait%20(Super%20Perfect%20Cell)%20vs%20Son%20Gohan%20Super%20Saiyan%202

### Puissance de Goku SSJ1 sur Namek (150 000 000 BP)

- Identifiant : `puissance-goku-ssj1-namek` · catégorie lore · rang `EXTENSION_OFFICIELLE` · score 75
- Verdict : Chiffre officiel établi par le Daizenshuu 7 (p. 82-83). Goku SSJ1 = 150 000 000, Freezer 100% = 120 000 000.
- Explication : Le combat titanesque sur Namek marque le point culminant des mesures chiffrées de la série. Le Daizenshuu 7 a documenté Goku normal sortant du caisson de régénération à 3 000 000 d'unités, son Kaio-ken x20 à 60 000 000, et son Super Saiyan (x50) à 150 000 000, dominant Freezer à son maximum (120 000 000). Au-delà de cet affrontement, Toriyama n'a plus jamais utilisé de chiffres scouter.
- Sources :
  - Daizenshuu 7 : Dictionnaire de Dragon Ball (p. 82-83)
  - Manga DB Tomes 26-27
- Mots-clés : 150 millions, 150 000 000, 150m, goku 150 000 000, puissance goku namek, puissance de goku, puissance goku, puissance namek, goku namek, goku ssj namek, freezer 100%, goku contre freeza, goku super saiyan namek, freeza 120 000 000, sentoryoku goku freeza, battle power namek
- Page du site : https://dragonballfr.com/wiki/canon?q=Puissance%20de%20Goku%20SSJ1%20sur%20Namek%20(150%20000%20000%20BP)

### Abandon des niveaux de puissance chiffrés (Scouters) après Namek

- Identifiant : `arret-scouter-namek-toriyama` · catégorie lore · rang `CANON_ABSOLU` · score 100
- Verdict : Décision délibérée d'Akira Toriyama : l'inflation des chiffres nuisait à la tension dramatique.
- Explication : Akira Toriyama a expliqué que le scouter servait d'artifice narratif pour que les guerriers de Freezer sous-estiment les Terriens capables de varier leur ki. Une fois l'éveil du Super Saiyan atteint à 150 000 000, des nombres encore plus colossaux auraient rendu les combats abstraits et prévisibles. L'auteur a donc stoppé les chiffres scouter après Namek pour préserver l'impact émotionnel et visuel.
- Citation : « Si la puissance des ennemis continuait à grimper simplement avec des nombres de plus en plus gigantesques, les lecteurs finiraient par perdre tout repère concret. » — Daizenshuu 6 & entretiens Akira Toriyama, 1995
- Sources :
  - Entretien Akira Toriyama (Daizenshuu 6)
  - Daizenshuu 7 (p. 82-83)
- Mots-clés : chiffres scouter, arret scouter, abandon scouter, pourquoi plus de chiffres, scouter apres namek, fin des scouters, scouters apres namek
- Page du site : https://dragonballfr.com/wiki/canon?q=Abandon%20des%20niveaux%20de%20puissance%20chiffr%C3%A9s%20(Scouters)%20apr%C3%A8s%20Namek

### Beerus, Whis et la hiérarchie divine

- Identifiant : `beerus-whis` · catégorie character · rang `CANON_SUPERVISE` · score 98
- Verdict : Canonique. Entièrement imaginés, nommés et dessinés par Akira Toriyama pour Battle of Gods (2013).
- Explication : Initialement ébauché comme un monstre reptilien infectieux par le premier scénariste de Battle of Gods, Toriyama a intégralement repris le projet en s'inspirant de son propre chat de race Cornish Rex pour Beerus, et a inventé son maître martial Whis. Prédit par la prophétie du Poisson Oracle, le réveil de Beerus après 39 ans de sommeil marque le point de départ de la trame moderne de Dragon Ball à la recherche du Super Saiyan God.
- Citation : « Beerus est inspiré de mon chat de quatorze ans, un Cornish Rex. Whis, lui, a été créé pour être son acolyte encore plus fort et mystérieux. Leurs noms viennent de boissons alcoolisées (Beer et Whisky). » — Entretien Akira Toriyama (Chōzenshū 1, 2013), 2013
- Sources :
  - Film Battle of Gods (2013)
  - Chōzenshū 1
  - Manga Dragon Ball Super
- Mots-clés : beerus, whis, dieu de la destruction, ange whis, bills, zeno, grand pretre, daishinkan, beerus dort, beerus dort 39 ans, sommeil de beerus, 39 ans de sommeil, poisson oracle, reveil de beerus, 39 ans
- Page du site : https://dragonballfr.com/wiki/canon?q=Beerus%2C%20Whis%20et%20la%20hi%C3%A9rarchie%20divine

### Super Saiyan God & Super Saiyan Blue (SSGSS)

- Identifiant : `super-saiyan-god-blue` · catégorie form · rang `CANON_SUPERVISE` · score 95
- Verdict : Canon supervisé. Concepts et charadesigns créés par Akira Toriyama.
- Explication : Toriyama a rejeté le design initial musclé et capé proposé par la Toei pour le Super Saiyan God, choisissant une silhouette affinée aux cheveux magenta. Il a ensuite créé le Super Saiyan Blue (Super Saiyan God Super Saiyan) pour le film La Résurrection de 'F' (2015) en expliquant qu'il s'agit de la puissance d'un dieu insufflée dans un Super Saiyan avec un esprit calme et maîtrisé.
- Sources :
  - Film Battle of Gods (2013)
  - Film La Résurrection de 'F' (2015)
  - Manga DBS
- Mots-clés : super saiyan god, super saiyan blue, ssgss, ssjg, ssj god, ssj blue, god saiyan, cheveux rouges goku, cheveux bleus goku, rituel saiyan god, forme divine
- Page du site : https://dragonballfr.com/wiki/canon?q=Super%20Saiyan%20God%20%26%20Super%20Saiyan%20Blue%20(SSGSS)

### Son Gohan Beast & Orange Piccolo

- Identifiant : `beast-gohan-orange-piccolo` · catégorie form · rang `CANON_SUPERVISE` · score 98
- Verdict : Canonique. Formes créées, nommées et dessinées personnellement par Akira Toriyama pour Super Hero (2022).
- Explication : Akira Toriyama a écrit le film Dragon Ball Super: Super Hero en plaçant Piccolo et Gohan au premier plan. Il a dessiné Orange Piccolo en hommage à son personnage favori pour lui redonner un niveau équivalent à celui de Son Goku et Vegeta, et a créé Gohan Beast en s'inspirant de l'éveil du jeune Gohan contre Cell.
- Citation : « Je suis tellement heureux que Piccolo ait enfin obtenu une puissance équivalente à celle de Goku et des autres. Quant à Gohan Beast, son nom vient du fait que la bête sauvage en lui s'est enfin réveillée. » — Interview d'Akira Toriyama — Sortie de Dragon Ball Super: Super Hero, 2022
- Sources :
  - Film Dragon Ball Super: Super Hero (2022)
  - Manga Dragon Ball Super (Arc Super Hero, Chapitres 96-103)
- Mots-clés : beast gohan, gohan beast, orange piccolo, piccolo orange, nouvelle forme gohan, super hero formes
- Page du site : https://dragonballfr.com/wiki/canon?q=Son%20Gohan%20Beast%20%26%20Orange%20Piccolo

### Zalama & les Super Dragon Balls

- Identifiant : `zalama-super-dragon-balls` · catégorie lore · rang `CANON_SUPERVISE` · score 92
- Verdict : Canon supervisé. Introduit dans Dragon Ball Super par Akira Toriyama.
- Explication : Lord Zuno explique que le Dieu Dragon Zalama a forgé les Super Dragon Balls, des sphères dorées de la taille d'une planète capables d'exaucer absolument n'importe quel vœu sans aucune restriction. Toriyama a personnellement écrit le rituel en langage des dieux (Chant des Dieux) pour invoquer Super Shenron.
- Sources :
  - Manga Dragon Ball Super Tome 1 (Chapitres 6-7)
  - Série DBS Arc Univers 6
- Mots-clés : zalama, zarama, dieu dragon zalama, super dragon balls, super shenron, boules de cristal geantes
- Page du site : https://dragonballfr.com/wiki/canon?q=Zalama%20%26%20les%20Super%20Dragon%20Balls

### Uub (Oob) & le Ki Divin du Grand Kaïoshin

- Identifiant : `uub-oob` · catégorie character · rang `CANON_ABSOLU` · score 100
- Verdict : 100% Canon absolu. Créé par Toriyama pour la fin du manga original et enrichi dans DBS.
- Explication : Uub est la réincarnation humaine du Majin Boo originel (Kid Boo), née du souhait pur exprimé par Son Goku avant de l'achever avec le Genkidama (Chapitre 516). Toriyama a consacré la conclusion de son manga (Chapitres 518-519) à la rencontre et au départ de Son Goku pour entraîner Uub. Dans Dragon Ball Super (Chapitre 66), Toyotaro et Toriyama confirment que, réincarnation de Kid Boo, Uub a également hérité du prodigieux Ki Divin du Grand Kaïoshin absorbé cinq millions d'années plus tôt.
- Sources :
  - Manga Dragon Ball Tome 42 (Chapitres 516-519)
  - Manga Dragon Ball Super Tome 15 (Chapitre 66)
- Mots-clés : uub, oob, reincarnation de buu, reincarnation de boo, ki divin uub, uub moro, chapitre 519 uub
- Page du site : https://dragonballfr.com/wiki/canon?q=Uub%20(Oob)%20%26%20le%20Ki%20Divin%20du%20Grand%20Ka%C3%AFoshin

### C-21 & Vomi (Épouse du Dr Gero)

- Identifiant : `c21-vomi` · catégorie lore · rang `CANON_SUPERVISE` · score 85
- Verdict : Le personnage de Vomi est canonique (Super Hero) ; le scénario de FighterZ est non-canonique.
- Explication : C-21 a été créée par Akira Toriyama pour le jeu vidéo Dragon Ball FighterZ (2018). Toriyama a révélé qu'elle était modelée sur l'épouse humaine du Dr Gero, nommée Vomi. Dans le film Dragon Ball Super: Super Hero (2022), Toriyama a officiellement canonisé l'existence de Vomi en l'intégrant dans l'arbre généalogique officiel de la famille du Dr Gero et du Dr Hedo.
- Sources :
  - Dragon Ball FighterZ (2018)
  - Film Dragon Ball Super: Super Hero (2022)
  - V-Jump Janvier 2018
- Mots-clés : c21, c-21, vomi, femme du docteur gero, dr gero femme, fighterz c21
- Page du site : https://dragonballfr.com/wiki/canon?q=C-21%20%26%20Vomi%20(%C3%89pouse%20du%20Dr%20Gero)

### Super Dragon Ball Heroes (SDBH) & Xenoverse

- Identifiant : `sdbh-heroes` · catégorie work · rang `NON_CANON_DERIVE` · score 10
- Verdict : Non-canonique. Jeux d'arcade et anime promotionnel dérivés.
- Explication : Conçus par Dimps et Bandai Namco avec Toei Animation pour promouvoir le jeu de cartes d'arcade au Japon. Bien que Toriyama ait validé certains charadesigns originaux (comme le Trunks en manteau de la Patrouille du Temps dans Dragon Ball Online), les fusions impossibles (Vegetto SSJ4, Bardock SSJ4, etc.) et les arcs temporels de Heroes sont hors de la continuité canonique.
- Sources :
  - Super Dragon Ball Heroes Official Website
- Mots-clés : sdbh, super dragon ball heroes, heroes, xenoverse, patrouille du temps, time patrol, trunks xeno, goku xeno, fu, hearts, cumber
- Page du site : https://dragonballfr.com/wiki/canon?q=Super%20Dragon%20Ball%20Heroes%20(SDBH)%20%26%20Xenoverse

### Dragon Ball Multiverse (DBM)

- Identifiant : `dbm-multiverse` · catégorie myth · rang `APOCRYPHE_FANON` · score 0
- Verdict : 100% Apocryphe & Fanon. Webcomic amateur créé par Salagir et des fans français.
- Explication : Créé par Salagir et illustré à l'origine par Gogeta Jr à partir de 2008. Il s'agit de la bande dessinée de fans la plus célèbre au monde, mais elle n'a aucun lien contractuel, éditorial ou légal avec Akira Toriyama, Shueisha ou Bird Studio.
- Sources :
  - Site officiel Dragon Ball Multiverse (Fanon)
  - Documentation des œuvres de fans
- Mots-clés : dbm, dragon ball multiverse, salagir, gogeta jr, univers 16, univers 18, bra ssj2 multiverse, gast carcolh
- Page du site : https://dragonballfr.com/wiki/canon?q=Dragon%20Ball%20Multiverse%20(DBM)

### Fillers de l'anime (Garlic Jr, Paikuhan, Gregory, Maron)

- Identifiant : `fillers-anime-garlic-paikuhan` · catégorie work · rang `NON_CANON_DERIVE` · score 20
- Verdict : Non-canonique. Épisodes produits par Toei Animation pour ne pas rattraper le manga.
- Explication : Des arcs entiers (Garlic Jr), des tournois (l'Autre Monde avec Paikuhan) et des personnages secondaires (le grillon Gregory chez Kaio, l'ex-petite amie de Krilin Maron) ont été inventés par les scénaristes de Toei Animation pour meubler le temps d'antenne hebdomadaire. Ils n'apparaissent jamais dans le manga original de Toriyama.
- Sources :
  - Manga Dragon Ball (Tomes 1 à 42)
  - Daizenshuu 6 (Anime)
- Mots-clés : garlic jr, paikuhan, pikkon, gregory, maron, fausse namek, permis de conduire goku, tournoi de l'autre monde, tournoi des enfers, filler anime
- Page du site : https://dragonballfr.com/wiki/canon?q=Fillers%20de%20l'anime%20(Garlic%20Jr%2C%20Paikuhan%2C%20Gregory%2C%20Maron)

### Gregory (Le grillon de Kaïo)

- Identifiant : `gregory-kaio` · catégorie character · rang `NON_CANON_DERIVE` · score 20
- Verdict : Non-canonique au manga original. Personnage filler conçu pour l'anime Toei.
- Explication : Le grillon Gregory n'apparaît dans aucune case des 42 tomes du manga original d'Akira Toriyama : sur la planète de Kaïo, seul le singe Bubbles accompagne le maître des lieux. C'est le staff de l'anime Toei qui a demandé un second compagnon pour allonger et combler l'entraînement humoristique de Goku. Akira Toriyama a dessiné son design pour faire plaisir au studio, mais ne l'a jamais inclus dans son manga.
- Sources :
  - Manga Dragon Ball (Tomes 18-19)
  - Daizenshuu 5 & 6 (Anime)
- Mots-clés : gregory, grillon gregory, gregory kaio, gregory est-il dans le manga, gregory manga, gregory canon
- Page du site : https://dragonballfr.com/wiki/canon?q=Gregory%20(Le%20grillon%20de%20Ka%C3%AFo)
