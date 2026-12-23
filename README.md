# @auto.dev/sdk

[![npm](https://img.shields.io/npm/v/@auto.dev/sdk)](https://www.npmjs.com/package/@auto.dev/sdk)
[![license](https://img.shields.io/npm/l/@auto.dev/sdk)](./LICENSE)

SDK, CLI, and MCP server for the [auto.dev](https://auto.dev) vehicle data APIs — VIN decoding, listings search, specs, recalls, payments, and more.

## Quick Start

```bash
npx @auto.dev/sdk login
npx @auto.dev/sdk decode 1HGCM82633A004352
```

Or install globally for the `auto` shorthand:

```bash
npm install -g @auto.dev/sdk
auto login
auto decode 1HGCM82633A004352
```

`auto login` opens a browser for OAuth — no API key needed. Your token is stored locally and used by the CLI and MCP server automatically.

Alternatively, set an API key directly:

```bash
export AUTODEV_API_KEY=sk_ad_...
```

Get a free key at [auto.dev/pricing](https://auto.dev/pricing).

## CLI

```bash
auto decode <vin>                   # VIN decode
auto photos <vin>                   # vehicle photos
auto listings --make Toyota --year 2024 --price 10000-40000 --state CA
auto listings --zip 78757 --distance 25 --used true --fuel Hybrid,Electric --sort price.asc
auto listings --dealer-id <id>      # one dealer's cars, the id from `auto dealers`
auto specs <vin>                    # detailed specifications
auto build <vin> --include-standard # OEM build data, with standard equipment
auto recalls <vin>                  # safety recalls
auto open-recalls <vin>             # unresolved recalls
auto payments <vin> --price 35000 --zip 90210 --down-payment 5000 --loan-term 60
auto apr <vin> --zip 90210 --credit-score 750
auto tco <vin> --zip 90210          # total cost of ownership
auto taxes <vin> --price 35000 --zip 90210
auto plate <state> <plate>          # license plate to VIN
auto values <vin> --mileage 85000 --condition average --zip 90210
auto dealers --zip 78757 --radius 25 --make Subaru   # search dealers
auto dealers <id>                   # one dealer
auto incentives <vin> --zip 90210   # incentives on a vehicle
auto incentives --make Toyota --model RAV4           # incentives on a make and model
auto bulk-decode <vin> <vin> ...    # decode many VINs in one call
auto usage                          # account usage stats
auto docs [query]                   # search bundled API docs
auto explore [endpoint]             # browse params and mappings
```

`auto <endpoint> --help` lists every flag; `auto explore <endpoint>` shows the API parameter each one maps to.

All commands support `--json`, `--yaml`, `--raw`, and `--api-key <key>` flags. Use `npx @auto.dev/sdk` in place of `auto` if not installed globally.

API metadata is stripped by default — you get clean vehicle data. Use `--raw` to see the full API response.

### Configuration

```bash
auto config set raw true    # always show full responses
auto config get raw         # check current value
auto config list            # show all settings
```

Settings are stored in `~/.auto-dev/config.json`.

## MCP Server

Auto.dev exposes its full vehicle data API as native [Model Context Protocol](https://modelcontextprotocol.io) tools. Two paths — pick one:

| Path                                    | Best for                                             | Install                  |
| --------------------------------------- | ---------------------------------------------------- | ------------------------ |
| **Remote** — `https://mcp.auto.dev/mcp` | Hosted clients (Claude Desktop, ChatGPT), zero setup | None — just add the URL  |
| **Local stdio** — this SDK              | CLI users, low-latency, offline-friendly             | `npm i -g @auto.dev/sdk` |

Both expose the same tools. Remote authenticates via OAuth (one click). Stdio uses `auto login` or `AUTODEV_API_KEY`.

### Fastest path — auto-install stdio

```bash
npx @auto.dev/sdk mcp install
```

Auto-configures Claude Code, Claude Desktop, Cursor, Windsurf, VS Code Copilot, Cline and Zed with the stdio MCP server.

### Quickstart by Client

#### Claude Code

**Remote:**

```bash
claude mcp add -s user -t http auto-dev https://mcp.auto.dev/mcp
```

Then run `/mcp` and select **Authenticate** for `auto-dev`.

**Stdio:**

```bash
npx @auto.dev/sdk mcp install
```

#### Claude Desktop

**Remote:** open **Plugins**, search for **Auto.dev**, select it, then select **Add** and sign in.

**Stdio:** `npx @auto.dev/sdk mcp install` (auto-configures `claude_desktop_config.json`). Restart Claude Desktop.

#### Cursor

**Remote:** Add to `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "auto-dev": {
      "url": "https://mcp.auto.dev/mcp"
    }
  }
}
```

**Stdio:** `npx @auto.dev/sdk mcp install`.

#### Windsurf

**Remote:** Add to `~/.codeium/windsurf/mcp_config.json`:

```json
{
  "mcpServers": {
    "auto-dev": {
      "serverUrl": "https://mcp.auto.dev/mcp"
    }
  }
}
```

**Stdio:** `npx @auto.dev/sdk mcp install`.

#### VS Code Copilot

**Remote:** Add to `.vscode/mcp.json` (workspace) or user settings:

```json
{
  "servers": {
    "auto-dev": {
      "type": "http",
      "url": "https://mcp.auto.dev/mcp"
    }
  }
}
```

Requires VS Code 1.99+ with Copilot Agent mode.

> **Full setup guide:** [docs.auto.dev/v2/mcp-quickstart](https://docs.auto.dev/v2/mcp-quickstart) — covers more clients and troubleshooting.

### Available MCP Tools

| Tool                | Description                             | Plan   |
| ------------------- | --------------------------------------- | ------ |
| `auto_decode`       | Decode a VIN                            | Free   |
| `auto_photos`       | Vehicle photos                          | Free   |
| `auto_listings`     | Search listings with filters            | Free   |
| `auto_specs`        | Vehicle specifications                  | Growth |
| `auto_build`        | OEM build data                          | Growth |
| `auto_recalls`      | Safety recalls                          | Growth |
| `auto_payments`     | Payment calculations                    | Growth |
| `auto_apr`          | Interest rates                          | Growth |
| `auto_tco`          | Total cost of ownership                 | Growth |
| `auto_values`       | Retail, private-party, trade-in values  | Growth |
| `auto_dealers`      | Search dealers, or read one by id       | Growth |
| `auto_open_recalls` | Open/unresolved recalls                 | Scale  |
| `auto_plate`        | License plate to VIN                    | Scale  |
| `auto_taxes`        | Taxes and fees                          | Scale  |
| `auto_incentives`   | Rebates, dealer cash and APR offers     | Scale  |
| `auto_docs`         | Search bundled API documentation        | —      |
| `auto_config_set`   | Set a config value (e.g. `raw: true`)   | —      |
| `auto_config_get`   | Get a config value or list all settings | —      |

## SDK

```bash
npm install @auto.dev/sdk
```

```typescript
import { AutoDev, isPartialBuild } from '@auto.dev/sdk'

const auto = new AutoDev({ apiKey: process.env.AUTODEV_API_KEY })
// API metadata is stripped by default. Pass raw: true to get full responses:
// const auto = new AutoDev({ apiKey: process.env.AUTODEV_API_KEY, raw: true })

// VIN decode
const vehicle = await auto.decode('1HGCM82633A004352')

// Search listings
const listings = await auto.listings({
  'vehicle.make': 'Toyota',
  'vehicle.year': '2024',
  'retailListing.price': '10000-40000',
  'vehicle.exteriorColor': ['white', 'black'], // a list, or one string: 'white,black'
})

// Payment calculation
const payments = await auto.payments('1HGCM82633A004352', {
  price: '35000',
  zip: '90210',
  downPayment: '5000',
})

// Total cost of ownership
const tco = await auto.tco('1FTFW3LDXRFB40317', { zip: '90210' })

// Plate to VIN
const plate = await auto.plate('CA', '7ABC123')

// OEM build: the record is always under `build`
const { data: oem } = await auto.build('1HGCM82633A004352')
if (!isPartialBuild(oem)) console.log(oem.build.trim, oem.build.options)

// Valuations: retail, privateParty, tradeIn and wholesale
const { data: values } = await auto.valuations('1FMCU0G60LUA05025', { mileage: 85000, condition: 'Average' })

// Dealers: search, then read one
const { data: found } = await auto.dealers({ zip: '78757', radius: 25, make: 'Subaru' })
const { data: dealer } = await auto.dealer(found.data[0].id)
const cars = await auto.listings({ dealerId: dealer.id })

// Incentives: by VIN, or by make and model
const offers = await auto.incentives('1FTEW1K51TKE77158', { zip: '90210' })
const rav4 = await auto.incentives({ make: 'Toyota', model: 'RAV4' })

// Bulk VIN decode: one POST, one item per VIN with its own statusCode
const { data: decoded } = await auto.bulkDecode(['3GCUDHEL3NG668790', '1FMUK7DHXSGA27346'])
const failed = decoded.results.filter((item) => item.statusCode >= 400)
```

All methods return:

```typescript
{
  data: T,            // endpoint-specific response
  meta: {
    requestId: string,
    tier: string,
    usage?: { remaining: number }
  }
}
```

### SDK Methods

| Method                                                    | Tier   | Description                                                                                                                                                                        |
| --------------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `decode(vin, opts?)`                                      | Free   | Decode VIN — make, model, year, trim                                                                                                                                               |
| `photos(vin)`                                             | Free   | Vehicle photos                                                                                                                                                                     |
| `listings(filters?)`                                      | Free   | Search listings with filters                                                                                                                                                       |
| `specs(vin, opts?)`                                       | Growth | Detailed vehicle specifications                                                                                                                                                    |
| `build(vin, opts?)`                                       | Growth | OEM build and trim data; a 207 partial answer (`vehicle`, `catalog`, `reason`, and `build` with only what is certain, or null) when no record builds the VIN, see `isPartialBuild` |
| `recalls(vin, opts?)`                                     | Growth | Safety recalls                                                                                                                                                                     |
| `payments(vin, opts?)`                                    | Growth | Monthly payment calculations                                                                                                                                                       |
| `apr(vin, opts?)`                                         | Growth | Interest rates by credit profile                                                                                                                                                   |
| `tco(vin, opts?)`                                         | Growth | Total cost of ownership                                                                                                                                                            |
| `valuations(vin, opts?)`                                  | Growth | Retail, private-party, trade-in and wholesale values; `prices: null` and `styles` when the VIN matches several styles, see `isAmbiguousValuation`                                  |
| `dealers(filters)`                                        | Growth | Search dealers by name, domain, zip and radius, state or make                                                                                                                      |
| `dealer(id)`                                              | Growth | One dealer: contact details, location and inventory statistics                                                                                                                     |
| `openRecalls(vin, opts?)`                                 | Scale  | Open/unresolved recalls                                                                                                                                                            |
| `plate(state, plate)`                                     | Scale  | License plate to VIN                                                                                                                                                               |
| `taxes(vin, opts?)`                                       | Scale  | Taxes and fees                                                                                                                                                                     |
| `incentives(vin, opts?)` / `incentives({ make, model? })` | Scale  | Current rebates, dealer cash and APR offers                                                                                                                                        |
| `bulkDecode(vins, opts?)`                                 | Scale  | Decode up to 5,000 VINs in one call (SDK and CLI only; not an MCP tool)                                                                                                            |
| `usage()`                                                 | —      | Account usage statistics                                                                                                                                                           |

### Subpath Exports

```typescript
import { AutoDev } from '@auto.dev/sdk' // SDK client
import { createMcpServer } from '@auto.dev/sdk/mcp' // MCP server
import { AutoDevClient } from '@auto.dev/sdk/core' // low-level client
```

## Plans & Pricing

| Plan       | Monthly             | Endpoints                                                               |
| ---------- | ------------------- | ----------------------------------------------------------------------- |
| **Free**   | $0, no card         | Decode, Listings, Photos                                                |
| **Growth** | $299/mo + data fees | + Specs, Build, Recalls, Payments, APR, TCO, Valuations, Dealers        |
| **Scale**  | $599/mo + data fees | + Open Recalls, Plate-to-VIN, Taxes & Fees, Incentives, Bulk VIN Decode |

Free includes 1,000 API calls/month as a hard cap — requests stop at the limit and there are no
data fees. Growth and Scale bill all API calls. See [auto.dev/pricing](https://auto.dev/pricing)
for per-call data costs.

## Documentation

Full docs at [docs.auto.dev](https://docs.auto.dev)

## License

MIT
