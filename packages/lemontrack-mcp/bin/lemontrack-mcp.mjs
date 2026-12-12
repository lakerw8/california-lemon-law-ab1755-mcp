#!/usr/bin/env node
/**
 * lemontrack-mcp — Zero-dependency CLI & stdio MCP bridge for LemonTrack
 *
 * Connects local MCP clients (Claude Desktop, Cursor, Claude Code, Antigravity)
 * and terminal users to LemonTrack's deterministic California Lemon Law & NHTSA
 * Streamable HTTP MCP endpoint (https://mylemontrack.com/api/mcp).
 *
 * Informational self-help software only — not a law firm and not legal advice.
 */

import readline from "node:readline";

const VERSION = "1.0.0";
const DEFAULT_BASE_URL = "https://mylemontrack.com";

function getBaseUrl() {
  const configured = process.env.LEMONTRACK_BASE_URL?.trim();
  return (configured || DEFAULT_BASE_URL).replace(/\/+$/, "");
}

function getMcpEndpoint() {
  return `${getBaseUrl()}/api/mcp`;
}

function printHelp() {
  const baseUrl = getBaseUrl();
  console.log(`lemontrack-mcp v${VERSION} — California Lemon Law CLI & Stdio MCP Bridge

USAGE
  lemontrack-mcp serve
      Start a newline-delimited JSON-RPC 2.0 stdio MCP server bridged to
      ${baseUrl}/api/mcp (also starts automatically when piped non-TTY stdin).

  lemontrack-mcp check-brand <make> [--year <YYYY>] [--json]
      Check California AB 1755 / SB 26 opt-in status, CCP § 871.24 notice
      email/address, 30/60-day clocks, and SOL rules across 28 CA automakers.

  lemontrack-mcp buyback --price <usd> --mileage <miles> [options] [--json]
      Compute deterministic California Song-Beverly mileage offset and refund.
      Options:
        --make <make>         Automaker name/slug (adds AB 1755 SOL track)
        --payoff <usd>        Remaining loan or lease payoff
        --reg <usd>           Official DMV registration / collateral fees
        --incidental <usd>    Towing, rental car, or repair incidental costs
        --down <usd>          Down payment / cap cost reduction
        --monthly <usd>       Monthly loan/lease payment
        --payments <count>    Number of monthly payments made
        --state <CA>          Two-letter state code (default: CA)

  lemontrack-mcp recalls --make <make> --model <model> --year <YYYY> [--vin <17chars>] [--json]
      Fetch live/verified NHTSA safety recalls paired with CA AB 1755 rules.

  lemontrack-mcp arbitration <make> [--state <CA>] [--json]
      Look up CA DCA-certified arbitration (BBB AUTO LINE vs. CDSP / NCDS).

  lemontrack-mcp --help | --version

ENVIRONMENT
  LEMONTRACK_BASE_URL   Override API origin (default: ${DEFAULT_BASE_URL})

DISCLAIMER
  Informational self-help software only — not a law firm and not legal advice.
  Verify live CA DCA ACP records at https://www.dca.ca.gov/acp/manuflist.shtml.`);
}

function parseFlags(args) {
  const positional = [];
  const flags = {};

  for (let i = 0; i < args.length; i += 1) {
    const token = args[i];
    if (token.startsWith("--")) {
      const eqIdx = token.indexOf("=");
      if (eqIdx !== -1) {
        const key = token.slice(2, eqIdx);
        flags[key] = token.slice(eqIdx + 1);
      } else {
        const key = token.slice(2);
        const next = args[i + 1];
        if (next !== undefined && !next.startsWith("--")) {
          flags[key] = next;
          i += 1;
        } else {
          flags[key] = true;
        }
      }
    } else if (token === "-h") {
      flags.help = true;
    } else if (token === "-v") {
      flags.version = true;
    } else {
      positional.push(token);
    }
  }

  return { positional, flags };
}

function parseOptionalNumber(val, flagName) {
  if (val === undefined || val === false) return undefined;
  const num = Number(val);
  if (!Number.isFinite(num)) {
    throw new Error(`Invalid numeric value for --${flagName}: "${val}"`);
  }
  return num;
}

async function postMcpRpc(payload) {
  const endpoint = getMcpEndpoint();
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      "User-Agent": `lemontrack-mcp/${VERSION}`,
    },
    body: JSON.stringify(payload),
  });

  if (res.status === 202 || res.status === 204) {
    return null;
  }

  const text = await res.text();
  if (!res.ok) {
    throw new Error(
      `HTTP ${res.status} from ${endpoint}: ${text.slice(0, 240)}`
    );
  }

  if (!text.trim()) return null;
  return JSON.parse(text);
}

async function callMcpTool(name, toolArgs) {
  const rpc = await postMcpRpc({
    jsonrpc: "2.0",
    id: 1,
    method: "tools/call",
    params: { name, arguments: toolArgs },
  });

  if (!rpc) {
    throw new Error(`Empty response from MCP tool "${name}".`);
  }
  if (rpc.error) {
    throw new Error(rpc.error.message || `MCP error (${rpc.error.code})`);
  }

  const result = rpc.result ?? {};
  if (result.isError) {
    const errText =
      result.content?.find((c) => c.type === "text")?.text ||
      `Tool "${name}" returned an error.`;
    throw new Error(errText);
  }

  if (result.structuredContent) {
    return result.structuredContent;
  }

  const textEntry = result.content?.find((c) => c.type === "text")?.text;
  if (textEntry) {
    try {
      return JSON.parse(textEntry);
    } catch {
      return { text: textEntry };
    }
  }
  return result;
}

function formatUsd(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) return "$0";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function printBrandSummary(data) {
  if (!data.found || !data.manufacturer) {
    console.log(`Automaker not found in audited CA DCA registry.`);
    if (data.disclaimer) console.log(`\nNote: ${data.disclaimer}`);
    return;
  }
  const m = data.manufacturer;
  const trackLabel = m.ab1755OptIn
    ? "AB 1755 / SB 26 Opt-In (30-Day Pre-Suit Notice Required)"
    : "Traditional Song-Beverly (No Mandatory CCP § 871.24 Notice)";
  console.log(`${m.make} (${m.parentCompany})`);
  console.log(`  Track:        ${trackLabel}`);
  if (m.ab1755OptIn) {
    console.log(
      `  Windows:      ${data.responseWindowDays}d offer / ${data.buybackCompletionWindowDays}d buyback completion`
    );
  }
  console.log(
    `  Notice Email: ${data.statutoryNoticeEmail ?? "None designated (certified mail)"}`
  );
  console.log(`  Address:      ${data.statutoryNoticeAddress}`);
  console.log(
    `  Arbitration:  ${m.arbitrationProgramName ?? "None certified / verify booklet"}`
  );
  console.log(`  SOL Rule:     ${data.solRuleSummary}`);
  console.log(`  Verified:     ${data.lastVerified}`);
  console.log(`  Deep Link:    ${getBaseUrl()}${data.deepLink}`);
}

function printBuybackSummary(data) {
  console.log(`California Song-Beverly Statutory Buyback Estimate`);
  console.log(`  Purchase Price:     ${formatUsd(data.purchasePrice)}`);
  console.log(
    `  First-Defect Miles: ${Number(data.firstRepairMileage ?? 0).toLocaleString("en-US")} mi`
  );
  console.log(
    `  Mileage Offset:     -${formatUsd(data.mileageOffset)} (${data.formulaExplanation ?? ""})`
  );
  console.log(
    `  Gross Restitution:  ${formatUsd(data.grossConsumerRestitution)}`
  );
  if (typeof data.loanPayoff === "number" && data.loanPayoff > 0) {
    console.log(`  Loan/Lease Payoff:  -${formatUsd(data.loanPayoff)}`);
  }
  console.log(
    `  Est. Net Cash:      ${formatUsd(data.estimatedNetCashToConsumer)}`
  );
  if (data.solStatus?.ruleSummary) {
    console.log(`  SOL Rule:           ${data.solStatus.ruleSummary}`);
  }
  if (data.deepLink) {
    console.log(`  Deep Link:          ${getBaseUrl()}${data.deepLink}`);
  }
}

function printRecallsSummary(data) {
  const v = data.vehicle ?? {};
  console.log(
    `${v.modelYear ?? ""} ${v.make ?? ""} ${v.model ?? ""} — NHTSA Safety Recalls & CA Track`
  );
  console.log(`  Recall Count: ${data.recallCount ?? 0} (source: ${data.source ?? "nhtsa"})`);
  if (data.ab1755?.proceduralTrack) {
    console.log(`  CA Track:     ${data.ab1755.proceduralTrack}`);
  }
  if (Array.isArray(data.recalls) && data.recalls.length > 0) {
    console.log(`  Campaigns:`);
    for (const r of data.recalls.slice(0, 8)) {
      console.log(
        `    - ${r.campaignNumber} (${r.reportReceivedDate ?? "n/a"}): ${r.component ?? r.summary ?? ""}`
      );
    }
  }
  if (data.safetyPresumptionNote) {
    console.log(`  Safety Note:  ${data.safetyPresumptionNote}`);
  }
  if (data.deepLink) {
    console.log(`  Deep Link:    ${getBaseUrl()}${data.deepLink}`);
  }
}

function printArbitrationSummary(data) {
  console.log(`${data.make} (${data.state}) — Certified Arbitration Program`);
  console.log(`  Program:         ${data.programName ?? "None certified / verify booklet"}`);
  console.log(`  BBB AUTO LINE:   ${data.bbbAutoLineParticipant ? "Yes" : "No"}`);
  console.log(`  Binding on You:  No (non-binding unless consumer accepts)`);
  console.log(`  Typical Window:  ~${data.typicalTimelineDays ?? 40} days`);
  if (data.notes) console.log(`  Notes:           ${data.notes}`);
  if (data.deepLink) console.log(`  Deep Link:       ${getBaseUrl()}${data.deepLink}`);
}

async function runStdioBridge() {
  const rl = readline.createInterface({
    input: process.stdin,
    crlfDelay: Infinity,
  });

  // Process JSON-RPC lines sequentially so responses remain cleanly framed
  let chain = Promise.resolve();

  rl.on("line", (rawLine) => {
    const line = rawLine.trim();
    if (!line) return;

    chain = chain.then(async () => {
      let parsed;
      try {
        parsed = JSON.parse(line);
      } catch {
        process.stdout.write(
          `${JSON.stringify({
            jsonrpc: "2.0",
            id: null,
            error: { code: -32700, message: "Parse error: invalid JSON" },
          })}\n`
        );
        return;
      }

      const isNotification =
        parsed &&
        typeof parsed === "object" &&
        !Array.isArray(parsed) &&
        (parsed.id === undefined ||
          (typeof parsed.method === "string" &&
            parsed.method.startsWith("notifications/")));

      try {
        const response = await postMcpRpc(parsed);
        if (!isNotification && response !== null) {
          process.stdout.write(`${JSON.stringify(response)}\n`);
        }
      } catch (err) {
        if (!isNotification) {
          const msg = err instanceof Error ? err.message : String(err);
          process.stdout.write(
            `${JSON.stringify({
              jsonrpc: "2.0",
              id: parsed?.id ?? null,
              error: { code: -32603, message: `Upstream MCP bridge error: ${msg}` },
            })}\n`
          );
        }
      }
    });
  });

  await new Promise((resolve) => {
    rl.on("close", () => {
      chain.finally(resolve);
    });
  });
}

async function main() {
  const rawArgs = process.argv.slice(2);

  if (rawArgs.length === 0) {
    if (!process.stdin.isTTY) {
      await runStdioBridge();
      return;
    }
    printHelp();
    return;
  }

  const first = rawArgs[0];
  if (first === "--help" || first === "-h" || first === "help") {
    printHelp();
    return;
  }
  if (first === "--version" || first === "-v" || first === "version") {
    console.log(VERSION);
    return;
  }
  if (first === "serve" || first === "--stdio") {
    await runStdioBridge();
    return;
  }

  const { positional, flags } = parseFlags(rawArgs.slice(1));
  if (flags.help) {
    printHelp();
    return;
  }
  const asJson = Boolean(flags.json);

  switch (first) {
    case "check-brand": {
      const make =
        (typeof flags.make === "string" ? flags.make : positional.join(" "))
          .trim();
      if (!make) {
        throw new Error(
          "Missing automaker name. Example: lemontrack-mcp check-brand Hyundai"
        );
      }
      const modelYear = parseOptionalNumber(flags.year, "year");
      const data = await callMcpTool("check_ab1755_opt_in", {
        make,
        ...(modelYear !== undefined ? { model_year: modelYear } : {}),
      });
      if (asJson) {
        console.log(JSON.stringify(data, null, 2));
      } else {
        printBrandSummary(data);
      }
      return;
    }

    case "buyback": {
      const purchasePrice = parseOptionalNumber(flags.price, "price");
      const firstDefectMileage = parseOptionalNumber(flags.mileage, "mileage");
      if (purchasePrice === undefined || firstDefectMileage === undefined) {
        throw new Error(
          "Both --price and --mileage are required. Example: lemontrack-mcp buyback --price 54200 --mileage 6420 --make Hyundai"
        );
      }
      const payload = {
        state: typeof flags.state === "string" ? flags.state.toUpperCase() : "CA",
        purchase_price: purchasePrice,
        first_defect_mileage: firstDefectMileage,
        ...(typeof flags.make === "string" ? { make: flags.make } : {}),
        ...(flags.payoff !== undefined
          ? { loan_payoff: parseOptionalNumber(flags.payoff, "payoff") }
          : {}),
        ...(flags.reg !== undefined
          ? { registration_fees: parseOptionalNumber(flags.reg, "reg") }
          : {}),
        ...(flags.incidental !== undefined
          ? { incidental_costs: parseOptionalNumber(flags.incidental, "incidental") }
          : {}),
        ...(flags.down !== undefined
          ? { down_payment: parseOptionalNumber(flags.down, "down") }
          : {}),
        ...(flags.monthly !== undefined
          ? { monthly_payment: parseOptionalNumber(flags.monthly, "monthly") }
          : {}),
        ...(flags.payments !== undefined
          ? { payments_made: parseOptionalNumber(flags.payments, "payments") }
          : {}),
      };
      const data = await callMcpTool("calculate_state_buyback", payload);
      if (asJson) {
        console.log(JSON.stringify(data, null, 2));
      } else {
        printBuybackSummary(data);
      }
      return;
    }

    case "recalls": {
      const make = typeof flags.make === "string" ? flags.make.trim() : "";
      const model = typeof flags.model === "string" ? flags.model.trim() : "";
      const modelYear = parseOptionalNumber(flags.year, "year");
      if (!make || !model || modelYear === undefined) {
        throw new Error(
          "Required flags: --make, --model, and --year. Example: lemontrack-mcp recalls --make Hyundai --model \"Ioniq 5\" --year 2024"
        );
      }
      const data = await callMcpTool("check_vehicle_recalls_and_lemon_track", {
        make,
        model,
        model_year: modelYear,
        ...(typeof flags.vin === "string" && flags.vin.trim()
          ? { vin: flags.vin.trim() }
          : {}),
      });
      if (asJson) {
        console.log(JSON.stringify(data, null, 2));
      } else {
        printRecallsSummary(data);
      }
      return;
    }

    case "arbitration": {
      const make =
        (typeof flags.make === "string" ? flags.make : positional.join(" "))
          .trim();
      if (!make) {
        throw new Error(
          "Missing automaker name. Example: lemontrack-mcp arbitration Hyundai"
        );
      }
      const data = await callMcpTool("lookup_arbitration_program", {
        state: typeof flags.state === "string" ? flags.state.toUpperCase() : "CA",
        make,
      });
      if (asJson) {
        console.log(JSON.stringify(data, null, 2));
      } else {
        printArbitrationSummary(data);
      }
      return;
    }

    default:
      throw new Error(
        `Unknown subcommand "${first}". Run "lemontrack-mcp --help" for usage.`
      );
  }
}

main().catch((err) => {
  console.error(
    `[lemontrack-mcp] ${err instanceof Error ? err.message : String(err)}`
  );
  process.exit(1);
});
