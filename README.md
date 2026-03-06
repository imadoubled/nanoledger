# 📒 nanoledger

> Lightweight on-chain event indexer. Watch any EVM contract event and stream decoded entries into your app — no subgraph, no hosted infra, no GraphQL.

Built on [viem](https://viem.sh). Works with Base, Ethereum, Polygon, Arbitrum, and any EVM chain.

---

## ✨ Features

- **Zero infrastructure** — just an RPC URL, nothing else to set up
- **Live subscriptions** — stream events as they happen on-chain
- **Historical queries** — fetch past events from any block range
- **Multi-contract** — watch several contracts at once
- **Decoded args** — event arguments are parsed automatically
- **TypeScript** — full types included

---

## 📦 Installation

```bash
npm install nanoledger viem
```

---

## 🚀 Quick Start

```typescript
import { NanoLedger } from "nanoledger";

const ledger = new NanoLedger({
  rpcUrl: "https://mainnet.base.org",
});

// Watch USDC transfers live
const stop = await ledger.watch(
  {
    contractAddress: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    eventSignature: "Transfer(address indexed from, address indexed to, uint256 value)",
  },
  (entry) => {
    const usdc = Number(entry.args.value) / 1e6;
    console.log(`$${usdc.toFixed(2)} from ${entry.args.from}`);
  }
);

// Stop watching
stop();
```

---

## 📖 API

### `new NanoLedger(config)`

| Option | Type | Default | Description |
|---|---|---|---|
| `rpcUrl` | `string` | required | Any EVM RPC endpoint |
| `chain` | `string` | `"base"` | `base`, `ethereum`, `polygon`, `arbitrum` |
| `pollingInterval` | `number` | `1000` | Milliseconds between polls |

---

### `ledger.watch(filter, onEntry)` → `Promise<unwatch>`

Subscribe to live events. Returns a function to stop the subscription.

```typescript
const stop = await ledger.watch(
  {
    contractAddress: "0x...",
    eventSignature: "Mint(address indexed to, uint256 tokenId)",
  },
  (entry) => {
    console.log(entry.txHash, entry.args.tokenId);
  }
);

stop(); // unsubscribe when done
```

---

### `ledger.getHistory(filter, fromBlock)` → `Promise<LedgerEntry[]>`

Fetch all matching events from a given block up to latest.

```typescript
const events = await ledger.getHistory(
  {
    contractAddress: "0x...",
    eventSignature: "Transfer(address indexed from, address indexed to, uint256 value)",
  },
  BigInt(20_000_000)
);

console.log(`Found ${events.length} transfers`);
```

---

### `LedgerEntry`

```typescript
{
  txHash: string
  blockNumber: bigint
  logIndex: number
  contractAddress: string
  args: Record<string, unknown>   // decoded event arguments
}
```

---

## 💡 Use cases

| What you want to do | Event to watch |
|---|---|
| Track payments received | `Transfer(from, to, value)` on USDC/DAI |
| Monitor NFT mints | `Transfer(from, to, tokenId)` from zero address |
| Audit x402 settlements | Settlement event on your contract |
| Build an activity feed | Any event emitted by your dApp |
| Watch DeFi positions | `Deposit`, `Withdraw`, `Swap` |

---

## 📁 Project structure

```
nanoledger/
├── src/
│   ├── index.ts     — exports
│   └── ledger.ts    — NanoLedger class
├── examples/
│   └── watch-usdc.ts
└── package.json
```

---

## 📄 License

MIT
