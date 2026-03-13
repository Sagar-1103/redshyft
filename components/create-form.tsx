"use client";

import { useState } from "react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";

export default function CreateForm() {
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [fileName, setFileName] = useState("");
    const [revokeFreeze, setRevokeFreeze] = useState(false);
    const [revokeMint, setRevokeMint] = useState(false);
    const [revokeUpdate, setRevokeUpdate] = useState(false);
    const [showSocials, setShowSocials] = useState(false);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileName(file.name);
            const reader = new FileReader();
            reader.onloadend = () => setImagePreview(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="w-full max-w-[560px] mx-auto py-8 sm:py-12 px-4 sm:px-0">
            {/* Header */}
            <div className="mb-5">
                <h1 className="text-[22px] font-semibold text-white tracking-tight">Create Token</h1>
                <p className="text-[13px] text-zinc-500 mt-0.5">Launch your token on Solana. No code required.</p>
            </div>

            {/* Form Card */}
            <div className="rounded-2xl border border-[#141425] bg-[#0a0a14] overflow-hidden">
                {/* Main Fields */}
                <div className="p-5 sm:p-6 space-y-4">
                    {/* Name + Ticker */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                            <Label className="text-[13px] font-normal text-zinc-500">Name</Label>
                            <Input
                                name="name"
                                placeholder="Solana"
                                className="bg-[#08080f] border-[#141425] text-white text-sm h-10 rounded-[10px] placeholder:text-zinc-700 focus-visible:ring-1 focus-visible:ring-red-500/40 focus-visible:border-red-500/40 transition-all"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <Label className="text-[13px] font-normal text-zinc-500">Ticker</Label>
                            <Input
                                name="ticker"
                                placeholder="SOL"
                                className="bg-[#08080f] border-[#141425] text-white text-sm h-10 rounded-[10px] placeholder:text-zinc-700 focus-visible:ring-1 focus-visible:ring-red-500/40 focus-visible:border-red-500/40 transition-all"
                            />
                        </div>
                    </div>

                    {/* Decimals + Supply */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                            <Label className="text-[13px] font-normal text-zinc-500">Decimals</Label>
                            <Input
                                name="decimals"
                                type="number"
                                placeholder="9"
                                className="bg-[#08080f] border-[#141425] text-white text-sm h-10 rounded-[10px] placeholder:text-zinc-700 focus-visible:ring-1 focus-visible:ring-red-500/40 focus-visible:border-red-500/40 transition-all"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <Label className="text-[13px] font-normal text-zinc-500">Initial Supply</Label>
                            <Input
                                name="supply"
                                type="number"
                                placeholder="1,000,000,000"
                                className="bg-[#08080f] border-[#141425] text-white text-sm h-10 rounded-[10px] placeholder:text-zinc-700 focus-visible:ring-1 focus-visible:ring-red-500/40 focus-visible:border-red-500/40 transition-all"
                            />
                        </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-1.5">
                        <Label className="text-[13px] font-normal text-zinc-500">Description</Label>
                        <Textarea
                            name="description"
                            placeholder="A brief description of your token..."
                            className="bg-[#08080f] border-[#141425] text-white text-sm min-h-[72px] rounded-[10px] resize-none placeholder:text-zinc-700 focus-visible:ring-1 focus-visible:ring-red-500/40 focus-visible:border-red-500/40 transition-all"
                        />
                    </div>

                    {/* Image Upload */}
                    <div className="space-y-1.5">
                        <Label className="text-[13px] font-normal text-zinc-500">Image or GIF</Label>
                        <label
                            htmlFor="image-upload"
                            className="group flex cursor-pointer items-center gap-4 rounded-[10px] border border-dashed border-[#141425] bg-[#08080f] p-4 transition-all hover:border-zinc-600"
                        >
                            {imagePreview ? (
                                <div className="h-12 w-12 shrink-0 rounded-lg overflow-hidden">
                                    <img src={imagePreview} alt="Preview" className="h-full w-full object-cover" />
                                </div>
                            ) : (
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#0e0e1a]">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-600"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" x2="12" y1="3" y2="15" /></svg>
                                </div>
                            )}
                            <div className="flex-1 min-w-0">
                                <p className="text-[13px] text-zinc-400 group-hover:text-zinc-300 transition-colors truncate">
                                    {fileName || "Drag and drop an image or GIF"}
                                </p>
                                <p className="text-[11px] text-zinc-600 mt-0.5">PNG, JPG, GIF up to 2MB</p>
                            </div>
                            <span className="shrink-0 rounded-md border border-[#1a1a2e] px-3 py-1.5 text-[12px] text-zinc-500 transition-colors group-hover:border-zinc-600 group-hover:text-zinc-400">
                                Browse
                            </span>
                            <Input
                                id="image-upload"
                                name="image"
                                type="file"
                                accept="image/*"
                                className="sr-only"
                                onChange={handleImageChange}
                            />
                        </label>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-[#141425]" />

                {/* Revoke Authorities */}
                <div className="p-5 sm:p-6 space-y-3">
                    <p className="text-[13px] font-normal text-zinc-500">Revoke Authorities</p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <button
                            type="button"
                            onClick={() => setRevokeFreeze(!revokeFreeze)}
                            className={`flex flex-col gap-1.5 rounded-[10px] border cursor-pointer p-3.5 text-left transition-all ${revokeFreeze
                                ? "border-red-500/40 bg-red-500/5"
                                : "border-[#141425] bg-[#08080f] hover:border-zinc-700"
                                }`}
                        >
                            <div className="flex items-center justify-between w-full">
                                <div className="flex items-center gap-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={revokeFreeze ? "text-red-400" : "text-zinc-600"}><path d="m22 12-4.6-4.6a2 2 0 0 0-2.8 2.8l4.6 4.6" /><path d="m2 12 4.6-4.6a2 2 0 0 1 2.8 2.8L4.8 14.8" /><path d="m12 2 4.6 4.6a2 2 0 0 1-2.8 2.8L9.2 4.8" /><path d="m12 22-4.6-4.6a2 2 0 0 1 2.8-2.8l4.6 4.6" /><path d="M12 2v20" /><path d="M2 12h20" /></svg>
                                    <span className={`text-[12px] font-medium ${revokeFreeze ? "text-white" : "text-zinc-400"}`}>Freeze</span>
                                </div>
                                <div className={`flex h-4 w-4 items-center justify-center rounded border transition-all ${revokeFreeze ? "border-red-500 bg-red-500" : "border-zinc-700 bg-transparent"
                                    }`}>
                                    {revokeFreeze && (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                    )}
                                </div>
                            </div>
                            <p className={`text-[10px] leading-relaxed ${revokeFreeze ? "text-zinc-400" : "text-zinc-600"}`}>
                                Prevents freezing token accounts
                            </p>
                        </button>

                        <button
                            type="button"
                            onClick={() => setRevokeMint(!revokeMint)}
                            className={`flex flex-col gap-1.5 rounded-[10px] cursor-pointer border p-3.5 text-left transition-all ${revokeMint
                                ? "border-red-500/40 bg-red-500/5"
                                : "border-[#141425] bg-[#08080f] hover:border-zinc-700"
                                }`}
                        >
                            <div className="flex items-center justify-between w-full">
                                <div className="flex items-center gap-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={revokeMint ? "text-red-400" : "text-zinc-600"}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>
                                    <span className={`text-[12px] font-medium ${revokeMint ? "text-white" : "text-zinc-400"}`}>Mint</span>
                                </div>
                                <div className={`flex h-4 w-4 items-center justify-center rounded border transition-all ${revokeMint ? "border-red-500 bg-red-500" : "border-zinc-700 bg-transparent"
                                    }`}>
                                    {revokeMint && (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                    )}
                                </div>
                            </div>
                            <p className={`text-[10px] leading-relaxed ${revokeMint ? "text-zinc-400" : "text-zinc-600"}`}>
                                Prevents minting new tokens
                            </p>
                        </button>

                        <button
                            type="button"
                            onClick={() => setRevokeUpdate(!revokeUpdate)}
                            className={`flex flex-col gap-1.5 rounded-[10px] cursor-pointer border p-3.5 text-left transition-all ${revokeUpdate
                                ? "border-red-500/40 bg-red-500/5"
                                : "border-[#141425] bg-[#08080f] hover:border-zinc-700"
                                }`}
                        >
                            <div className="flex items-center justify-between w-full">
                                <div className="flex items-center gap-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={revokeUpdate ? "text-red-400" : "text-zinc-600"}><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /><path d="m15 5 4 4" /></svg>
                                    <span className={`text-[12px] font-medium ${revokeUpdate ? "text-white" : "text-zinc-400"}`}>Update</span>
                                </div>
                                <div className={`flex h-4 w-4 items-center justify-center rounded border transition-all ${revokeUpdate ? "border-red-500 bg-red-500" : "border-zinc-700 bg-transparent"
                                    }`}>
                                    {revokeUpdate && (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                    )}
                                </div>
                            </div>
                            <p className={`text-[10px] leading-relaxed ${revokeUpdate ? "text-zinc-400" : "text-zinc-600"}`}>
                                Prevents metadata changes
                            </p>
                        </button>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-[#141425]" />

                {/* Socials Toggle */}
                <div className="p-5 sm:p-6">
                    <button
                        type="button"
                        onClick={() => setShowSocials(!showSocials)}
                        className="flex w-full items-center justify-between text-left cursor-pointer"
                    >
                        <span className="text-[13px] text-zinc-500">Socials &amp; more options</span>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={`text-zinc-600 transition-transform duration-200 ${showSocials ? "rotate-180" : ""}`}
                        >
                            <path d="m6 9 6 6 6-6" />
                        </svg>
                    </button>

                    {showSocials && (
                        <div className="mt-4 space-y-3 animate-in fade-in slide-in-from-top-1 duration-200">
                            <div className="space-y-1.5">
                                <Label className="text-[13px] font-normal text-zinc-500">Website</Label>
                                <Input
                                    name="website"
                                    placeholder="https://yourtoken.com"
                                    className="bg-[#08080f] border-[#141425] text-white text-sm h-10 rounded-[10px] placeholder:text-zinc-700 focus-visible:ring-1 focus-visible:ring-red-500/40 focus-visible:border-red-500/40 transition-all"
                                />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label className="text-[13px] font-normal text-zinc-500">X (Twitter)</Label>
                                    <Input
                                        name="twitter"
                                        placeholder="https://x.com/..."
                                        className="bg-[#08080f] border-[#141425] text-white text-sm h-10 rounded-[10px] placeholder:text-zinc-700 focus-visible:ring-1 focus-visible:ring-red-500/40 focus-visible:border-red-500/40 transition-all"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-[13px] font-normal text-zinc-500">Telegram</Label>
                                    <Input
                                        name="telegram"
                                        placeholder="https://t.me/..."
                                        className="bg-[#08080f] border-[#141425] text-white text-sm h-10 rounded-[10px] placeholder:text-zinc-700 focus-visible:ring-1 focus-visible:ring-red-500/40 focus-visible:border-red-500/40 transition-all"
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Divider */}
                <div className="border-t border-[#141425]" />

                {/* Footer */}
                <div className="p-5 sm:p-6 space-y-3">
                    <Button className="w-full cursor-pointer h-11 rounded-[10px] bg-red-600 hover:bg-red-500 active:bg-red-700 transition-all text-white font-medium text-[14px] shadow-lg shadow-red-600/10">
                        Create Token
                    </Button>
                </div>
            </div>
        </div>
    );
}