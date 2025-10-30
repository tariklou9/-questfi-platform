import { createConfig, http } from "wagmi";
import { mainnet } from "wagmi/chains";

// Ink Chain Configuration
export const inkChain = {
  id: 57073,
  name: "Ink",
  nativeCurrency: {
    decimals: 18,
    name: "Ether",
    symbol: "ETH",
  },
  rpcUrls: {
    default: { http: ["https://rpc-gel.inkonchain.com"] },
    public: { http: ["https://rpc-gel.inkonchain.com"] },
  },
  blockExplorers: {
    default: { name: "Explorer", url: "https://explorer.inkonchain.com" },
  },
};

export const config = createConfig({
  chains: [inkChain, mainnet],
  transports: {
    [inkChain.id]: http(),
    [mainnet.id]: http(),
  },
});
