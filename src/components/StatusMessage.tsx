// Three small state screens: loading, error, empty.

export function LoadingState() {
  return (
    <div role="status" className="flex flex-col items-center gap-4 py-24">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-light-input/30 border-t-light-text dark:border-t-white" />
      <p className="text-sm font-semibold">Loading countries...</p>
    </div>
  );
}

type ErrorStateProps = {
  message: string;
  onRetry?: () => void;   // leave it out when retrying can't help (e.g. "not found")
};

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div role="alert" className="flex flex-col items-center gap-4 py-24 text-center">
      <p className="text-lg font-extrabold">Something went wrong</p>
      <p className="text-sm font-light">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-md bg-white px-8 py-2 text-sm font-semibold shadow-md dark:bg-dark-el"
        >
          Try again
        </button>
      )}
    </div>
  );
}

export function EmptyState({ message = "No countries match your search." }: { message?: string }) {
  return (
    <div className="flex flex-col items-center gap-2 py-24 text-center">
      <p className="text-lg font-extrabold">No results</p>
      <p className="text-sm font-light">{message}</p>
    </div>
  );
}
