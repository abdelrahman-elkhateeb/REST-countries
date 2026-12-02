import type { ReactNode } from "react";
import Header from "./Header";

type LayoutProps = {
  isDark: boolean;
  onToggleTheme: () => void;
  children: ReactNode;
};

// Page shell: full-height background, header on top, centered content below.
export default function Layout({ isDark, onToggleTheme, children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-light-bg text-light-text dark:bg-dark-bg dark:text-white">
      <Header isDark={isDark} onToggleTheme={onToggleTheme} />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-10 sm:py-12">{children}</main>
    </div>
  );
}
