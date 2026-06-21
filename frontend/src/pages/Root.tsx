import { Outlet } from "react-router-dom";
import { NavBar } from "../components";

export default function Root() {
  return (
    <div className="min-h-screen transition-colors duration-300">
      <header className="sticky top-0 z-50 border-b border-spa-border bg-spa-cream/95 backdrop-blur-xl transition-colors duration-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <NavBar />
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>

      <footer className="border-t border-spa-border bg-spa-surface px-4 py-6 text-sm text-spa-muted transition-colors duration-300 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>YesBeautySpas — calm, curated skin and wellness.</p>
          <p>© 2026 YesBeautySpas</p>
        </div>
      </footer>
    </div>
  );
}
