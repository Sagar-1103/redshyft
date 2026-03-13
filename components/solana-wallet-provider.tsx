"use client";
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';

interface SolanaWalletProviderProps {
    children:React.ReactNode;
}

export default function SolanaWalletProvider({children}:SolanaWalletProviderProps) {
    
    return (
        <ConnectionProvider endpoint={process.env.NEXT_PUBLIC_URL!} >
            <WalletProvider wallets={[]} autoConnect >
                {children}
            </WalletProvider>
        </ConnectionProvider>
    );
}