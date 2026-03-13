interface ToggleSwitchProps {
  enabled: boolean;
  onToggle: () => void;
  label?: string;
}

export default function ToggleSwitch({ enabled, onToggle, label }: ToggleSwitchProps) {
  return (
    <button
      onClick={onToggle}
      className={`relative inline-flex h-[22px] w-[40px] shrink-0 cursor-pointer items-center rounded-full transition-colors duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40 ${
        enabled ? "bg-red-500/20" : "bg-[#141425]"
      }`}
    >
      {label && <span className="sr-only">{label}</span>}
      <span
        className={`pointer-events-none inline-block h-[16px] w-[16px] rounded-full shadow-md transition-all duration-300 ease-in-out ${
          enabled
            ? "translate-x-[20px] bg-red-500 shadow-red-500/30"
            : "translate-x-[3px] bg-zinc-600"
        }`}
      />
    </button>
  );
}
