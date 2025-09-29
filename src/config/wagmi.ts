import { createAppKit } from '@reown/appkit/react';
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi';
import { QueryClient } from '@tanstack/react-query';

// Get projectId from https://cloud.reown.com
const projectId = 'b58fec582d3d3a6cc6e161183a22be50'; // You should replace this with your actual project ID

// Create a metadata object
const metadata = {
  name: 'Insightly',
  description: 'Insightly',
  url: 'https://insightly.u2u.xyz', // your dapp url
  icons: ['https://insightly.u2u.xyz/favicon.ico'],
};

// Define U2U Network
// const u2uNetwork = {
//   id: 39, // U2U Subnet chain ID
//   name: 'U2U Mainnet',
//   nativeCurrency: {
//     decimals: 18,
//     name: 'U2U',
//     symbol: 'U2U',
//   },
//   rpcUrls: {
//     default: { http: ['https://rpc-mainnet.u2u.xyz'] },
//     public: { http: ['https://rpc-mainnet.u2u.xyz'] },
//   },
//   blockExplorers: {
//     default: { name: 'U2UScan', url: 'https://u2uscan.xyz' },
//   },
// };

//testnet
export const u2uNetwork = {
  id: 2484, // U2U Subnet chain ID
  name: 'U2U Testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'U2U',
    symbol: 'U2U',
  },
  rpcUrls: {
    default: { http: ['https://rpc-nebulas-testnet.u2u.xyz'] },
    public: { http: ['https://rpc-nebulas-testnet.u2u.xyz'] },
  },
  blockExplorers: {
    default: { name: 'U2UScan', url: 'https://rpc-nebulas-testnet.u2u.xyz' },
  },
};

// Create Wagmi Adapter
export const wagmiAdapter = new WagmiAdapter({
  networks: [u2uNetwork],
  projectId,
});

// Create modal
createAppKit({
  adapters: [wagmiAdapter],
  networks: [u2uNetwork],
  metadata,
  projectId,
  features: {
    analytics: false,
  },
  enableNetworkSwitch: false,
});

export const config = wagmiAdapter.wagmiConfig;

// Create a query client for React Query
export const queryClient = new QueryClient();
