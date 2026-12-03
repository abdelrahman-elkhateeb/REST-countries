type BackButtonProps = {
  onClick: () => void;
};

// UI only. YOU decide what "back" means: navigate(-1)? or Link to "/"?
// (Think: which one keeps the user's search/filter when they return?)
export default function BackButton({ onClick }: BackButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mb-16 flex items-center gap-3 rounded-md bg-white px-8 py-2 text-sm font-light shadow-[0_0_7px_rgba(0,0,0,0.29)] transition hover:shadow-lg sm:mb-20 dark:bg-dark-el"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m6-6-6 6 6 6" />
      </svg>
      Back
    </button>
  );
}
