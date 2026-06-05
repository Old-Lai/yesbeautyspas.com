import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { NavBar } from "../components";

type ThemeMode = "light" | "dark";

export default function Root() {
  // useEffect(() => {
  //   const selectedTheme = localStorage.getItem("theme");
  //   if (selectedTheme) {
  //     document.body.classList.add(selectedTheme);
  //   } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
  //     document.body.classList.add("dark");
  //   } else {
  //     document.body.classList.add("light");
  //   }
  // }, []);

  return (
    <div className={`min-h-screen transition-colors duration-300`}>
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <NavBar />
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>

      <footer className="border-warm-100/80 bg-surface/95 text-warm-700 border-t px-4 py-6 text-sm transition-colors duration-300 sm:px-6 lg:px-8 dark:border-slate-900/80 dark:bg-slate-950/90 dark:text-slate-400">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>YesBeautySpas — calm, curated skin and wellness.</p>
          <p>© 2026 YesBeautySpas</p>
        </div>
      </footer>
    </div>
  );
}
