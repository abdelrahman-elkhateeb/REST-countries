type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <label className="flex w-full items-center gap-6 rounded-md bg-white px-8 py-4 shadow-md sm:max-w-md dark:bg-dark-el">
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-light-input dark:text-white"
        fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path strokeLinecap="round" d="m20 20-3.5-3.5" />
      </svg>
      <span className="sr-only">Search for a country</span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search for a country..."
        className="w-full bg-transparent text-sm outline-none placeholder:text-light-input dark:placeholder:text-white/80"
      />
    </label>
  );
}
