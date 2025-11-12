// src/config/wagmi.ts
import { createConfig, http } from 'wagmi';
import { sepolia } from 'wagmi/chains'; // 使用 Sepolia 测试网
import { createWeb3Modal } from '@web3modal/wagmi';
import { injected,walletConnect,safe } from 'wagmi/connectors';

const projectId='8cc5fdec84994205ab0095e85a347e86';//这里是在reown上获取到的projectid
const metadata = {
  name: 'Uniswap V3 Swap Test DApp',
  description: 'DAI for WETH Swap on Sepolia Testnet',
  url: 'https://yourdapp.com',
  icons: ['https://avatars.githubusercontent.com/u/37784886']
};//metadata是为了在用户链接时候可以看到这个Dapp的信息，从而放心的连接

export const config=createConfig({
    chains:[sepolia],
    connectors:[
        injected(),
        walletConnect({projectId,metadata}),
        safe(),
    ],
    ssr:true,
    transports:{
        [sepolia.id]:http(),
    },
});

createWeb3Modal({wagmiConfig:config,projectId});