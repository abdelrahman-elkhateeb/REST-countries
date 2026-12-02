type RegionSelectProps = {
  regions: string[];
  value: string;              // "" means "all regions"
  onChange: (value: string) => void;
};

export default function RegionSelect({ regions, value, onChange }: RegionSelectProps) {
  return (
    <div className="relative w-52">
      <label htmlFor="region" className="sr-only">Filter by region</label>
      <select
        id="region"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full cursor-pointer appearance-none rounded-md bg-white px-6 py-4 text-sm shadow-md outline-none dark:bg-dark-el"
      >
        <option value="">Filter by Region</option>
        {regions.map((r) => (
          <option key={r} value={r}>{r}</option>
        ))}
      </select>
      <svg viewBox="0 0 24 24" className="pointer-events-none absolute right-5 top-1/2 h-3 w-3 -translate-y-1/2"
        fill="none" stroke="currentColor" strokeWidth={3} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}
