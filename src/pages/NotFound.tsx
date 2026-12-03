import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="flex flex-col items-center gap-6 py-24 text-center">
      <p className="text-7xl font-extrabold text-light-input/60 dark:text-white/30">404</p>
      <div className="space-y-2">
        <h2 className="text-2xl font-extrabold">Page not found</h2>
        <p className="text-sm font-light">
          The page you're looking for doesn't exist or was moved.
        </p>
      </div>
      <Link
        to="/"
        className="rounded-md bg-white px-8 py-2 text-sm font-semibold shadow-md transition hover:shadow-lg dark:bg-dark-el"
      >
        Back home
      </Link>
    </section>
  );
}
