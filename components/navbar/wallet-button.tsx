"use client";

import {
  WalletModalProvider,
  WalletMultiButton,
} from "@solana/wallet-adapter-react-ui";

export default function WalletButton() {
  return (
    <div className="relative">
      <WalletModalProvider>
        <WalletMultiButton
          style={{
            backgroundColor: "#08080f",
            color: "#fafafa",
            border: "1px solid #141425",
            borderRadius: "10px",
            height: "2.5rem",
            padding: "0 1rem",
            fontSize: "0.875rem",
            fontWeight: "500",
            boxShadow: "none",
            transition: "all 0.2s",
            fontFamily: "inherit",
          }}
        />
      </WalletModalProvider>
    </div>
  );
}
