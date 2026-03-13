interface OptionButtonGroupProps<T extends string> {
  options: readonly T[];
  selected: T;
  onSelect: (option: T) => void;
}

export default function OptionButtonGroup<T extends string>({
  options,
  selected,
  onSelect,
}: OptionButtonGroupProps<T>) {
  return (
    <div className="flex flex-wrap gap-2 mt-1.5">
      {options.map((option) => {
        const isActive = selected === option;
        return (
          <button
            key={option}
            onClick={() => onSelect(option)}
            className={`flex items-center gap-1.5 rounded-[10px] border px-3.5 py-2 text-[12px] font-medium transition-all ${isActive
              ? "border-red-500/40 bg-red-500/5 text-red-400"
              : "border-[#141425] cursor-pointer bg-[#08080f] text-zinc-500 hover:text-zinc-300 hover:border-zinc-700"
              }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
