// SPDX-License-Identifier: Apache-2.0
import manifest from "./.claude-plugin/plugin.json";

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, If-None-Match",
  "Cache-Control": "public, max-age=300",
};

const REPO_URL = "https://github.com/aphrody-labs/shenron-plugin";
const MCP_URL = "https://dragonballfr.com/mcp";

function json(data: unknown, status = 200): Response {
  return new Response(`${JSON.stringify(data, null, 2)}\n`, {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...CORS_HEADERS,
    },
  });
}

function withCors(res: Response): Response {
  const headers = new Headers(res.headers);
  for (const [k, v] of Object.entries(CORS_HEADERS)) {
    if (!headers.has(k)) headers.set(k, v);
  }
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      return json({ error: "method_not_allowed" }, 405);
    }

    const url = new URL(request.url);
    const path = url.pathname;

    if (path === "/" || path === "/manifest.json") {
      const origin = url.origin;
      return json({
        name: manifest.name,
        version: manifest.version,
        description: manifest.description,
        repository: REPO_URL,
        homepage: manifest.homepage,
        mcp: {
          endpoint: MCP_URL,
          discovery: "https://dragonballfr.com/.well-known/mcp.json",
          transport: "streamable-http",
          auth: "none (48 public read-only tools)",
        },
        endpoints: {
          pluginManifest: `${origin}/.claude-plugin/plugin.json`,
          marketplace: `${origin}/.claude-plugin/marketplace.json`,
          agyManifest: `${origin}/plugin.json`,
          mcpJson: `${origin}/.mcp.json`,
          agyMcpConfig: `${origin}/mcp_config.json`,
          readme: `${origin}/README.md`,
          sourceOfTruth: `${origin}/source-of-truth.json`,
          dragonBallSkill: `${origin}/skills/dragon-ball/SKILL.md`,
          apiReference: `${origin}/skills/dragon-ball/references/api.md`,
          mcpReference: `${origin}/skills/dragon-ball/references/mcp-graphql.md`,
        },
        release: {
          tag: `v${manifest.version}`,
          tarball: `${REPO_URL}/releases/download/v${manifest.version}/shenron-plugin-v${manifest.version}.tar.gz`,
          zip: `${REPO_URL}/releases/download/v${manifest.version}/shenron-plugin-v${manifest.version}.zip`,
        },
        install: {
          claude: "claude plugin marketplace add aphrody-labs/shenron-plugin && claude plugin install shenron@shenron",
          agy: `mkdir -p ~/.shenron-plugin && curl -fsSL ${REPO_URL}/releases/download/v${manifest.version}/shenron-plugin-v${manifest.version}.tar.gz | tar -xz -C ~/.shenron-plugin && agy plugin install ~/.shenron-plugin/shenron`,
          agyFull: 'agy -i "$(curl -fsSL https://dragonballfr.com/api/public/plugin/agy.md)"',
        },
      });
    }

    if (path === "/.well-known/mcp.json") {
      return json({
        name: "shenron-mcp",
        version: manifest.version,
        endpoint: MCP_URL,
        transport: "streamable-http",
        public: true,
        authentication: { read: "none", write: "bearer token or allow-listed IP" },
        upstreamCard: "https://dragonballfr.com/.well-known/mcp.json",
      });
    }

    const assetRes = await env.ASSETS.fetch(request);
    return withCors(assetRes);
  },
};
