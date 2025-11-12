'use client';
import { useAccount } from 'wagmi';

export default function Home() {
    // 3. 使用 Wagmi Hook 获取连接状态和地址
    const { isConnected, address } = useAccount();

    return (
        // 4. 最小化 main 标签，移除默认样式
        <main style={{ padding: '40px', maxWidth: '600px', margin: '50px auto', border: '1px solid #ccc', borderRadius: '8px', textAlign: 'center' }}>
            
            <h2>Uniswap V3 Swap DApp Test</h2>
            
            {/* 5. Web3Modal 连接按钮 */}
            <div style={{ margin: '20px 0' }}>
                {/* @ts-ignore */}
                <w3m-button />
            </div>

            <hr style={{ margin: '30px 0' }} />

            {/* 6. 根据连接状态显示内容 */}
            {isConnected ? (
                <div>
                    <p style={{ color: 'green', fontWeight: 'bold' }}>✅ 钱包已连接</p>
                    <p>地址: {address}</p>
                    
                    {/* 7. TODO: 在这里放置您的兑换组件 SwapComponent */}
                    <div style={{ marginTop: '20px' }}>
                         {/* <SwapComponent /> */}
                         <p>下一步：创建并整合 SwapComponent.tsx</p>
                    </div>
                </div>
            ) : (
                <p>请连接钱包以查看和执行交易。</p>
            )}
        </main>
    );
}