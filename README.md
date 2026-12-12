# California Lemon Law (AB 1755 / SB 26) Open Dataset & MCP Server

[![Glama MCP Connector](https://glama.ai/mcp/connectors/com.mylemontrack/lemontrack-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/com.mylemontrack/lemontrack-mcp)
[![Official MCP Registry](https://img.shields.io/badge/MCP%20Registry-com.mylemontrack%2Flemontrack--mcp-1f6f54)](https://registry.modelcontextprotocol.io/v0.1/servers?search=lemontrack)
[![npm version](https://img.shields.io/npm/v/lemontrack-mcp?color=d97706)](https://www.npmjs.com/package/lemontrack-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Website](https://img.shields.io/badge/Live%20Tools-mylemontrack.com-1e293b)](https://mylemontrack.com)

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-lakerw8-california-lemon-law-ab1755-mcp-208573eb/badge.svg)](https://www.tensorblock.co/mcp/servers/github-lakerw8-california-lemon-law-ab1755-mcp-208573eb)

Open, audited California Lemon Law (**Song-Beverly Consumer Warranty Act** & **AB 1755 / SB 26**) dataset, **zero-auth Streamable HTTP MCP server**, and **zero-dependency CLI / stdio MCP bridge** maintained by [**LemonTrack**](https://mylemontrack.com).

> **Self-Help Data & Software Only — Not Legal Advice:** LemonTrack publishes audited public regulatory data (California DCA ACP & NHTSA) and deterministic statutory formulas for consumer self-help and developer research. It is **not a law firm**, is **not a Lawyer Referral Service**, and does not provide legal advice. Always verify live [CA DCA ACP](https://www.dca.ca.gov/acp/manuflist.shtml) filings before sending formal notice.

---

## Why This Exists

California AB 1755 and SB 26 split automakers into two incompatible procedural tracks:
- **17 automakers opted in** (mandatory 30-day written pre-suit notice under CCP § 871.24 before seeking civil penalties, 30-day offer / 60-day completion safe-harbor clocks, and shortened 1-year post-warranty / 6-year max SOL under CCP § 871.21).
- **11 automakers stayed on traditional Song-Beverly** (no mandatory CCP § 871.24 30-day notice; standard 4-year SOL under Cal. Comm. Code § 2725).

Most consumer websites gate this information behind phone-capture forms, and LLMs frequently hallucinate which brands opted in or miscalculate the statutory 120,000-mile Song-Beverly mileage offset. This repo publishes the raw CSV/JSON ground truth, live NHTSA recall dataset (**34 California model hubs / 143 verified campaigns**), and a public MCP server so humans and AI agents get exact, verifiable answers.

---

## 1. Connect via Streamable HTTP MCP (No Auth Required)

- **Endpoint:** `https://mylemontrack.com/api/mcp` *(versioned alias: `https://mylemontrack.com/api/v1/mcp`)*
- **Official MCP Registry ID:** `com.mylemontrack/lemontrack-mcp`
- **MCP Server Card:** `https://mylemontrack.com/.well-known/mcp/server-card.json`
- **RFC 9727 API Catalog:** `https://mylemontrack.com/.well-known/api-catalog`
- **OpenAPI 3.1.0 Spec:** `https://mylemontrack.com/api/openapi.json`
- **`llms.txt`:** `https://mylemontrack.com/llms.txt`

### Claude Desktop / Cursor / VS Code (`mcp.json`)

```json
{
  "mcpServers": {
    "lemontrack": {
      "type": "http",
      "url": "https://mylemontrack.com/api/mcp"
    }
  }
}
```

### Claude Code

```bash
claude mcp add --transport http lemontrack https://mylemontrack.com/api/mcp
```

---

## 2. Use via CLI or Stdio MCP Bridge (`npm: lemontrack-mcp`)

Zero runtime dependencies (Node.js >= 18.17):

```bash
# Check AB 1755 opt-in track & verified notice email/address
npx -y lemontrack-mcp check-brand Hyundai

# Deterministic CA Song-Beverly buyback & mileage offset math
npx -y lemontrack-mcp buyback --price 54200 --mileage 6420 --make Hyundai

# Live NHTSA recalls + CA Lemon Law track
npx -y lemontrack-mcp recalls --make Hyundai --model "Ioniq 5" --year 2024

# Lookup CA DCA-certified arbitration program (BBB AUTO LINE vs. CDSP)
npx -y lemontrack-mcp arbitration Rivian

# Run as a stdio JSON-RPC 2.0 MCP server for stdio-only clients
npx -y lemontrack-mcp serve
```

### 5 Deterministic Read-Only MCP Tools

| Tool | Purpose |
| :--- | :--- |
| `check_ab1755_opt_in` | Verified CA DCA AB 1755 / SB 26 opt-in status, CCP § 871.24 notice email/address, 30/60-day clocks, and SOL rules across all 28 brands |
| `calculate_state_buyback` | Exact CA Civ. Code § 1793.2(d)(2)(C) mileage offset `(miles_at_1st_repair / 120,000) * price` and itemized net consumer refund |
| `check_lemon_presumption` | Evaluates CA Civ. Code § 1793.22(b) Tanner Act prongs (2+ safety attempts, 4+ repeat attempts, 30+ days out of service) |
| `lookup_arbitration_program` | BBB AUTO LINE vs. CDSP (NCDS) participation and CA Civ. Code § 1793.22(c) prior-resort rules |
| `check_vehicle_recalls_and_lemon_track` | Live NHTSA recalls + optional 17-character VIN decode (NHTSA vPIC) paired with the brand's California procedural track |

---

## 3. Open Datasets Included in This Repo

- [**`data/ca-ab1755-registry.json`**](data/ca-ab1755-registry.json) & [**`data/ca-ab1755-registry.csv`**](data/ca-ab1755-registry.csv) — Audited 28-brand California DCA ACP AB 1755 / SB 26 opt-in dataset (verified 2026-12-05)
- [**`data/ca-high-defect-models.json`**](data/ca-high-defect-models.json) — 34 California high-volume defect hubs (143 NHTSA-verified recall/TSB campaigns)
- [**`data/SOURCES.md`**](data/SOURCES.md) — Primary regulatory audit log & verification methodology
- [**`packages/lemontrack-mcp/`**](packages/lemontrack-mcp/) — Open-source MIT zero-dependency CLI & stdio MCP bridge

---

## 4. Audited California Automaker AB 1755 Opt-In Registry (28 Brands · Verified 2026-12-05)

| Automaker | Parent Company | California Track | Notice Email / Channel | CA Arbitration |
| :--- | :--- | :--- | :--- | :--- |
| [Ford](https://mylemontrack.com/brands/ford) | Ford Motor Company | **AB 1755 Opt-In** (30d Notice) | `LLNOTICE@FORD.COM` | BBB AUTO LINE |
| [Lincoln](https://mylemontrack.com/brands/lincoln) | Ford Motor Company | **AB 1755 Opt-In** (30d Notice) | `LLNOTICE@FORD.COM` | BBB AUTO LINE |
| [Chevrolet](https://mylemontrack.com/brands/chevrolet) | General Motors LLC | **AB 1755 Opt-In** (30d Notice) | `CALIFORNIAWARRANTYNOTICE@GM.COM` | BBB AUTO LINE |
| [GMC](https://mylemontrack.com/brands/gmc) | General Motors LLC | **AB 1755 Opt-In** (30d Notice) | `CALIFORNIAWARRANTYNOTICE@GM.COM` | BBB AUTO LINE |
| [Cadillac](https://mylemontrack.com/brands/cadillac) | General Motors LLC | **AB 1755 Opt-In** (30d Notice) | `CALIFORNIAWARRANTYNOTICE@GM.COM` | BBB AUTO LINE |
| [Buick](https://mylemontrack.com/brands/buick) | General Motors LLC | **AB 1755 Opt-In** (30d Notice) | `CALIFORNIAWARRANTYNOTICE@GM.COM` | BBB AUTO LINE |
| [Jeep](https://mylemontrack.com/brands/jeep) | FCA US LLC (Stellantis) | **AB 1755 Opt-In** (30d Notice) | `WARRANTYNOTICE@STELLANTIS.COM` | California Dispute Settlement Program (CDSP / NCDS) |
| [Ram](https://mylemontrack.com/brands/ram) | FCA US LLC (Stellantis) | **AB 1755 Opt-In** (30d Notice) | `WARRANTYNOTICE@STELLANTIS.COM` | California Dispute Settlement Program (CDSP / NCDS) |
| [Dodge](https://mylemontrack.com/brands/dodge) | FCA US LLC (Stellantis) | **AB 1755 Opt-In** (30d Notice) | `WARRANTYNOTICE@STELLANTIS.COM` | California Dispute Settlement Program (CDSP / NCDS) |
| [Chrysler](https://mylemontrack.com/brands/chrysler) | FCA US LLC (Stellantis) | **AB 1755 Opt-In** (30d Notice) | `WARRANTYNOTICE@STELLANTIS.COM` | California Dispute Settlement Program (CDSP / NCDS) |
| [Hyundai](https://mylemontrack.com/brands/hyundai) | Hyundai Motor America | **AB 1755 Opt-In** (30d Notice) | `CAWRITTENNOTICE@HMAUSA.COM` | BBB AUTO LINE |
| [Kia](https://mylemontrack.com/brands/kia) | Kia America, Inc. | **AB 1755 Opt-In** (30d Notice) | `CUSTOMERCARESUPPORT@KIAUSA.COM` | BBB AUTO LINE |
| [Genesis](https://mylemontrack.com/brands/genesis) | Genesis Motor America | **AB 1755 Opt-In** (30d Notice) | `CAWRITTENNOTICEGMA@GMA.COM` | BBB AUTO LINE |
| [Nissan](https://mylemontrack.com/brands/nissan) | Nissan North America, Inc. | **AB 1755 Opt-In** (30d Notice) | `customerrequests@nissan-usa.com` | BBB AUTO LINE |
| [Infiniti](https://mylemontrack.com/brands/infiniti) | Nissan North America, Inc. (INFINITI Division) | **AB 1755 Opt-In** (30d Notice) | `customerrequests@infiniti.com` | BBB AUTO LINE |
| [Mercedes-Benz](https://mylemontrack.com/brands/mercedes-benz) | Mercedes-Benz USA, LLC | **AB 1755 Opt-In** (30d Notice) | `CA_RETENTION_MAILBOX@MBUSA.COM` | California Dispute Settlement Program (CDSP / NCDS) |
| [Subaru](https://mylemontrack.com/brands/subaru) | Subaru of America, Inc. | **AB 1755 Opt-In** (30d Notice) | `CAWRITTENNOTICE@SUBARU.COM` | BBB AUTO LINE |
| [Honda](https://mylemontrack.com/brands/honda) | American Honda Motor Co., Inc. | Traditional Song-Beverly | Certified Mail | California Dispute Settlement Program (CDSP / NCDS) |
| [Acura](https://mylemontrack.com/brands/acura) | American Honda Motor Co., Inc. (Acura Division) | Traditional Song-Beverly | Certified Mail | California Dispute Settlement Program (CDSP / NCDS) |
| [Toyota](https://mylemontrack.com/brands/toyota) | Toyota Motor Sales, U.S.A., Inc. | Traditional Song-Beverly | Certified Mail | California Dispute Settlement Program (CDSP / NCDS) |
| [Lexus](https://mylemontrack.com/brands/lexus) | Toyota Motor Sales, U.S.A., Inc. (Lexus Division) | Traditional Song-Beverly | Certified Mail | California Dispute Settlement Program (CDSP / NCDS) |
| [Tesla](https://mylemontrack.com/brands/tesla) | Tesla, Inc. | Traditional Song-Beverly | Certified Mail | California Dispute Settlement Program (CDSP / NCDS) |
| [Volkswagen](https://mylemontrack.com/brands/volkswagen) | Volkswagen Group of America, Inc. | Traditional Song-Beverly | Certified Mail | BBB AUTO LINE |
| [Audi](https://mylemontrack.com/brands/audi) | Audi of America, Inc. (Volkswagen Group of America) | Traditional Song-Beverly | Certified Mail | BBB AUTO LINE |
| [BMW](https://mylemontrack.com/brands/bmw) | BMW of North America, LLC | Traditional Song-Beverly | Certified Mail | California Dispute Settlement Program (CDSP / NCDS) |
| [Mazda](https://mylemontrack.com/brands/mazda) | Mazda North American Operations | Traditional Song-Beverly | Certified Mail | BBB AUTO LINE |
| [Rivian](https://mylemontrack.com/brands/rivian) | Rivian Automotive, LLC | Traditional Song-Beverly | Certified Mail | BBB AUTO LINE |
| [Volvo](https://mylemontrack.com/brands/volvo) | Volvo Car USA, LLC | Traditional Song-Beverly | Certified Mail | None listed |

---

## 5. Free Consumer Guides, Data Report & Embeddable Widget

- **2026 Data Report:** [2026 California AB 1755 & NHTSA Recall Report](https://mylemontrack.com/reports/california-ab1755-2026)
- **Interactive Buyback Calculator:** [California Song-Beverly Calculator](https://mylemontrack.com/calculator)
- **Free Embeddable Calculator Widget (for blogs & journalists):** [Embed Builder (`/embed`)](https://mylemontrack.com/embed)
- **California Lemon Law Pillar Guides:**
  - [Mileage Offset Calculator & Formula (Civ. Code § 1793.2)](https://mylemontrack.com/guides/california-lemon-law-mileage-offset-calculator)
  - [AB 1755 30-Day Written Notice Template & 28-Brand Table](https://mylemontrack.com/guides/ab-1755-30-day-written-notice-template)
  - [30-Day In-Shop Lemon Law Rule (Tanner Act)](https://mylemontrack.com/guides/california-30-day-in-shop-lemon-law-rule)
  - [BBB AUTO LINE vs. CDSP Arbitration Matrix](https://mylemontrack.com/guides/bbb-auto-line-vs-cdsp-california)
  - [Used & CPO Cars in 2026 (*Rodriguez v. FCA*, 17 Cal.5th 189)](https://mylemontrack.com/guides/california-lemon-law-used-and-cpo-cars)
  - [California Lemon Law for Leased Cars](https://mylemontrack.com/guides/california-lemon-law-leased-cars)
- **Developer Portal & REST API:** [mylemontrack.com/developers](https://mylemontrack.com/developers) · [mylemontrack.com/mcp](https://mylemontrack.com/mcp)

## License

MIT — see [LICENSE](LICENSE).
