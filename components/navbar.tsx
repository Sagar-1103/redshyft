"use client";

import { useState, useRef, useEffect } from "react";
import { Settings } from "lucide-react";
import Logo from "./navbar/logo";
import NavLinks from "./navbar/nav-links";
import WalletButton from "./navbar/wallet-button";
import SettingsPanel from "./navbar/settings-panel";

export default function Navbar() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const settingsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (settingsRef.current && !settingsRef.current.contains(event.target as Node)) {
        setIsSettingsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#141425] bg-[#070711]/90 backdrop-blur-xl">
      <div className="container mx-auto flex h-14 items-center justify-between px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center gap-8">
          <Logo />
          <NavLinks />
        </div>
        <div className="flex items-center gap-4">
          <div className="relative" ref={settingsRef}>
            <button
              onClick={() => setIsSettingsOpen(!isSettingsOpen)}
              className={`cursor-pointer p-2 transition-all duration-300 rounded-[10px] ${isSettingsOpen
                ? "text-white bg-[#0a0a14] rotate-90"
                : "text-zinc-400 hover:text-white hover:bg-[#0a0a14] hover:rotate-90"
                }`}
            >
              <Settings className="h-5 w-5" />
            </button>

            {isSettingsOpen && (
              <SettingsPanel onClose={() => setIsSettingsOpen(false)} />
            )}
          </div>

          <WalletButton />
        </div>
      </div>
    </header>
  );
}
