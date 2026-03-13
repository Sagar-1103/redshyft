"use client";

import { useState } from "react";
import { X } from "lucide-react";
import OptionButtonGroup from "./option-button-group";
import ToggleSwitch from "./toggle-switch";

const EXPLORERS = ["Solscan", "Explorer"] as const;
const RPC_OPTIONS = ["Redshyft", "Solana", "Custom"] as const;

type Explorer = (typeof EXPLORERS)[number];
type RpcOption = (typeof RPC_OPTIONS)[number];

interface SettingsPanelProps {
  onClose: () => void;
}

export default function SettingsPanel({ onClose }: SettingsPanelProps) {
  const [selectedExplorer, setSelectedExplorer] = useState<Explorer>("Solscan");
  const [isDevnet, setIsDevnet] = useState(true);
  const [selectedRpc, setSelectedRpc] = useState<RpcOption>("Redshyft");
  const [customRpcUrl, setCustomRpcUrl] = useState("");

  return (
    <div className="absolute right-0 top-12 mt-1 w-[320px] md:w-[340px] rounded-xl border border-[#141425] bg-[#0a0a14] shadow-2xl shadow-black/40 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#141425] px-4 py-3">
        <h3 className="text-[14px] font-semibold text-white tracking-tight">Settings</h3>
        <button
          onClick={onClose}
          className="cursor-pointer flex h-6 w-6 items-center justify-center rounded-md text-zinc-500 hover:text-white hover:bg-[#08080f] transition-all"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="px-4 py-3.5 space-y-3.5">
        {/* Default Explorer */}
        <div className="space-y-2">
          <label className="text-[12px] font-normal text-zinc-500">Default Explorer</label>
          <OptionButtonGroup
            options={EXPLORERS}
            selected={selectedExplorer}
            onSelect={setSelectedExplorer}
          />
        </div>

        <div className="border-t border-[#141425]" />

        {/* Devnet Toggle */}
        <div className="flex items-center justify-between">
          <label className="text-[12px] font-normal text-zinc-500">Devnet</label>
          <ToggleSwitch
            enabled={isDevnet}
            onToggle={() => setIsDevnet(!isDevnet)}
            label="Toggle Devnet"
          />
        </div>

        <div className="border-t border-[#141425]" />

        {/* RPC Connection */}
        <div className="space-y-2">
          <label className="text-[12px] font-normal text-zinc-500">RPC Connection</label>
          <OptionButtonGroup
            options={RPC_OPTIONS}
            selected={selectedRpc}
            onSelect={setSelectedRpc}
          />
          {selectedRpc === "Solana" && (
            <div className="w-full rounded-lg border border-[#141425] bg-[#08080f] px-3 py-2 text-[11px] text-zinc-600 font-mono truncate">
              {isDevnet ? "https://api.devnet.solana.com" : "https://api.mainnet-beta.solana.com"}
            </div>
          )}
          {selectedRpc === "Custom" && (
            <input
              type="text"
              value={customRpcUrl}
              onChange={(e) => setCustomRpcUrl(e.target.value)}
              placeholder="https://your-rpc-endpoint.com"
              className="w-full rounded-lg border border-[#141425] bg-[#08080f] px-3 py-2 text-[11px] text-white font-mono placeholder:text-zinc-700 focus:outline-none focus:ring-1 focus:ring-red-500/40 focus:border-red-500/40 transition-all"
            />
          )}
        </div>
      </div>
    </div>
  );
}
