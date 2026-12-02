type HeaderProps = {
  isDark: boolean;
  onToggleTheme: () => void;
};

export default function Header({ isDark, onToggleTheme }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm dark:bg-dark-el">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-7 sm:px-10">
        <h1 className="text-sm font-extrabold sm:text-2xl">Where in the world?</h1>
        <button
          type="button"
          onClick={onToggleTheme}
          className="flex items-center gap-2 text-xs font-semibold sm:text-base"
        >
          <MoonIcon filled={isDark} />
          {isDark ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </header>
  );
}

function MoonIcon({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true"
      fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  );
}
