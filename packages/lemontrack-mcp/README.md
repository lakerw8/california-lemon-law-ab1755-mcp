# `lemontrack-mcp`

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-lakerw8-california-lemon-law-ab1755-mcp-208573eb/badge.svg)](https://www.tensorblock.co/mcp/servers/github-lakerw8-california-lemon-law-ab1755-mcp-208573eb)

Zero-dependency CLI and stdio **Model Context Protocol (MCP)** bridge for **[LemonTrack](https://mylemontrack.com)** — deterministic California Lemon Law ground truth (Song-Beverly Consumer Warranty Act & AB 1755 / SB 26), audited 28-automaker opt-in notice registry, statutory buyback math, California arbitration lookup, and live NHTSA recall & VIN checks.

- **Zero runtime dependencies** (uses native Node.js 18.17+ `fetch` and `node:readline`)
- **Zero API key / zero signup required**
- **5 deterministic read-only MCP tools** backed by `https://mylemontrack.com/api/mcp`

---

## Quick Start (CLI)

```bash
# Check California AB 1755 / SB 26 opt-in status & CCP § 871.24 notice channel
npx -y lemontrack-mcp check-brand Hyundai

# Deterministic California Song-Beverly buyback & mileage offset math
npx -y lemontrack-mcp buyback --price 54200 --mileage 6420 --make Hyundai --payoff 36800 --reg 645 --incidental 890

# Live NHTSA safety recalls paired with California AB 1755 track
npx -y lemontrack-mcp recalls --make Hyundai --model "Ioniq 5" --year 2024

# California DCA-certified arbitration program (BBB AUTO LINE vs. CDSP / NCDS)
npx -y lemontrack-mcp arbitration Rivian

# Add --json to any command for structured machine-readable JSON output
npx -y lemontrack-mcp check-brand Hyundai --json
```

---

## MCP Client Configuration

### Option 1 — Direct Streamable HTTP (Recommended)

Clients supporting Streamable HTTP MCP (Claude Code, Cursor, Antigravity, ChatGPT MCP connectors) can connect directly with zero install:

```json
{
  "mcpServers": {
    "lemontrack": {
      "url": "https://mylemontrack.com/api/mcp"
    }
  }
}
```

### Option 2 — Local Stdio Bridge (`npx -y lemontrack-mcp serve`)

For stdio-only MCP clients (e.g., Claude Desktop `claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "lemontrack": {
      "command": "npx",
      "args": ["-y", "lemontrack-mcp", "serve"]
    }
  }
}
```

---

## Available MCP Tools (5 Deterministic Read-Only Tools)

| Tool Name | What It Returns |
| :--- | :--- |
| `check_ab1755_opt_in` | CA DCA ACP AB 1755 / SB 26 opt-in status, statutory notice email/address, 30/60-day clocks, and SOL rules across 28 CA automakers |
| `calculate_state_buyback` | Exact CA Civ. Code § 1793.2(d)(2)(C) mileage offset (`(miles / 120,000) * price`), gross restitution, and estimated net cash refund |
| `check_lemon_presumption` | Deterministic CA Tanner Act (Civ. Code § 1793.22(b)) evaluation (2+ safety attempts, 4+ repeat attempts, or 30+ cumulative shop days) |
| `lookup_arbitration_program` | BBB AUTO LINE vs. CDSP (NCDS) coverage, Civ. Code § 1793.22(c) prior-resort rules, and non-binding consumer rights |
| `check_vehicle_recalls_and_lemon_track` | Live/verified NHTSA safety recalls (+ optional 17-char VIN decode) paired with automaker AB 1755 procedural track |

---

## Environment Variables

- `LEMONTRACK_BASE_URL` — Optional custom origin (defaults to `https://mylemontrack.com`).

## Discovery & Documentation

- MCP Documentation: https://mylemontrack.com/mcp
- Developer & REST API Portal: https://mylemontrack.com/developers
- OpenAPI 3.1.0 Schema: https://mylemontrack.com/api/openapi.json
- MCP Server Card: https://mylemontrack.com/.well-known/mcp/server-card.json
- RFC 9727 API Catalog: https://mylemontrack.com/.well-known/api-catalog
- `llms.txt`: https://mylemontrack.com/llms.txt

## Self-Help Compliance Notice

LemonTrack is informational consumer self-help software only — it is **not a law firm**, is **not a Lawyer Referral Service (LRS)**, does **not provide legal advice**, and does **not create an attorney-client relationship** (California SB 37 compliant). Always verify live CA DCA ACP records at https://www.dca.ca.gov/acp/manuflist.shtml before mailing statutory notice.
