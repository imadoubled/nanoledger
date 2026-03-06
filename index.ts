import { NanoLedger } from "../src";

const MY_WALLET = process.env.WALLET_ADDRESS ?? "0xYourAddress";

async function main() {
  const ledger = new NanoLedger({
    rpcUrl: "https://mainnet.base.org",
    chain: "base",
  });

  console.log(`👀 Watching USDC transfers to ${MY_WALLET}...\n`);

  const stop = await ledger.watch(
    {
      contractAddress: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
      eventSignature:
        "Transfer(address indexed from, address indexed to, uint256 value)",
    },
    (entry) => {
      if (
        (entry.args.to as string)?.toLowerCase() === MY_WALLET.toLowerCase()
      ) {
        const usdc = Number(entry.args.value) / 1e6;
        console.log(`✅ Received $${usdc.toFixed(4)} USDC`);
        console.log(`   Tx:    ${entry.txHash}`);
        console.log(`   Block: ${entry.blockNumber}\n`);
      }
    }
  );

  // Stop after 5 minutes
  setTimeout(() => {
    stop();
    console.log("Stopped watching.");
    console.log(`Total entries collected: ${ledger.getEntries().length}`);
  }, 5 * 60 * 1000);
}

main().catch(console.error);
