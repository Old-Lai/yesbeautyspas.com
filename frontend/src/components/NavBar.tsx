import { Bars3Icon } from "@heroicons/react/24/solid";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavClick = (target: EventTarget & HTMLButtonElement) => {
    if (target.ariaLabel) {
      navigate(target.ariaLabel);
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="relative flex w-full items-center justify-between transition-colors duration-300">
      <button
        aria-label="/"
        className="text-lg font-semibold tracking-[0.18em] text-spa-charcoal uppercase transition hover:text-spa-sage"
        onClick={(e) => handleNavClick(e.currentTarget)}
      >
        YesBeautySpas
      </button>

      <div className="flex items-center gap-2 lg:gap-4">
        <button
          className="inline-flex rounded-2xl border border-spa-border bg-spa-surface p-3 text-spa-body transition hover:border-spa-sage hover:text-spa-sage lg:hidden"
          onClick={() => setIsMenuOpen((current) => !current)}
          aria-label="Toggle navigation"
        >
          <Bars3Icon className="h-7 w-7" />
        </button>
      </div>

      <div
        className={`absolute inset-x-0 top-full z-30 transform bg-spa-surface px-6 pt-4 pb-6 shadow-2xl shadow-spa-charcoal/10 transition-all duration-300 lg:static lg:top-auto lg:block lg:translate-y-0 lg:rounded-none lg:bg-transparent lg:p-0 lg:shadow-none ${
          isMenuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0 lg:visible lg:opacity-100"
        }`}
      >
        <ul className="space-y-3 lg:flex lg:items-center lg:space-y-0 lg:space-x-6">
          {MENU_CATEGORY.map((category) => (
            <li key={category.name} className="lg:relative lg:min-w-40">
              <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-spa-border-light bg-spa-surface-alt p-2 lg:border-0 lg:bg-transparent lg:p-0">
                <button
                  aria-label={category.page}
                  className={navButtonStyles}
                  onClick={(e) => handleNavClick(e.currentTarget)}
                >
                  {category.name}
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

type MENU_CATEGORY = {
  name: string;
  page: string;
  subCategory?: MENU_CATEGORY[];
};

const MENU_CATEGORY: MENU_CATEGORY[] = [
  {
    name: "Facial",
    page: "/facial",
    subCategory: [
      { name: "Signature Facial Treatments", page: "/facial" },
      { name: "Luxury Facial Treatments", page: "/facial" },
      { name: "Advanced Facial Treatments", page: "/facial" },
      { name: "Add-on & Enhancements", page: "/facial" },
    ],
  },
  {
    name: "Lash & Brow",
    page: "/lashes",
  },
  {
    name: "Massage Therapy",
    page: "/massage",
  },
  {
    name: "Head Spa",
    page: "/headspa",
  },
];

const navButtonStyles =
  "w-full items-center justify-center rounded-2xl px-4 py-3 text-center text-sm font-medium text-spa-body transition hover:text-spa-sage";
