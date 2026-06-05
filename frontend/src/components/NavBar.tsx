import {
  Bars3Icon,
  ChevronDownIcon,
  MoonIcon,
  SunIcon,
} from "@heroicons/react/24/solid";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSubmenuOpen, setIsSubmenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavClick = (target: EventTarget & HTMLButtonElement) => {
    if (target.ariaLabel) {
      navigate(target.ariaLabel);
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="bg-primary relative flex w-full items-center justify-between transition-colors duration-300">
      <button
        aria-label="/"
        className="text-warm-900 text-lg font-semibold tracking-[0.18em] uppercase transition hover:text-amber-600"
        onClick={(e) => handleNavClick(e.currentTarget)}
      >
        YesBeautySpas
      </button>

      <div className="flex items-center gap-2 lg:gap-4">
        {/* <button
          type="button"
          onClick={onToggleTheme}
          aria-label="Toggle theme"
          className="border-warm-100 text-warm-900 bg-warm/90 inline-flex h-11 w-11 items-center justify-center rounded-2xl border transition hover:border-amber-300 hover:text-amber-600"
        >
          {theme === "dark" ? (
            <SunIcon className="h-5 w-5" />
          ) : (
            <MoonIcon className="h-5 w-5" />
          )}
        </button> */}

        <button
          className="border-warm-100 bg-surface/90 text-warm-900 inline-flex rounded-2xl border p-3 transition hover:border-amber-300 hover:text-amber-600 lg:hidden"
          onClick={() => setIsMenuOpen((current) => !current)}
          aria-label="Toggle navigation"
        >
          <Bars3Icon className="h-7 w-7" />
        </button>
      </div>

      <div
        className={`bg-surface/95 absolute inset-x-0 top-full z-30 transform px-6 pt-4 pb-6 shadow-2xl shadow-slate-950/40 transition-all duration-300 lg:static lg:top-auto lg:block lg:translate-y-0 lg:rounded-none lg:bg-transparent lg:p-0 lg:shadow-none ${
          isMenuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0 lg:visible lg:opacity-100"
        }`}
      >
        <ul className="space-y-3 lg:flex lg:items-center lg:space-y-0 lg:space-x-6">
          {MENU_CATEGORY.map((category) => (
            <li key={category.name} className="lg:relative lg:min-w-40">
              <div className="border-warm-100 bg-warm-50 flex flex-wrap items-center gap-2 rounded-2xl border p-2 lg:bg-transparent lg:p-0">
                <button
                  aria-label={category.page}
                  className={navButtonStyles}
                  onClick={(e) => handleNavClick(e.currentTarget)}
                >
                  {category.name}
                </button>
                {/*dropdown menu section*/}
                {/* {category.subCategory && (
                  <ChevronDownIcon
                    className="hidden h-4 w-4 cursor-pointer text-amber-300 lg:inline"
                    onClick={() => setIsSubmenuOpen(!isSubmenuOpen)}
                  />
                )} */}
              </div>

              {/* {category.subCategory && (
                <ul
                  className={`border-warm-100 bg-warm-50 space-y-2 rounded-3xl border p-4 opacity-100 lg:absolute lg:top-full lg:left-0 lg:mt-3 lg:w-64 lg:opacity-0 ${isSubmenuOpen ? "lg:opacity-100" : ""}`}
                >
                  {category.subCategory.map((subCategoryObj) => (
                    <li key={subCategoryObj.name}>
                      <button
                        aria-label={subCategoryObj.page}
                        className={`${navButtonStyles} ${subNavButtonStyles}`}
                        onClick={(e) => handleNavClick(e.currentTarget)}
                      >
                        {subCategoryObj.name}
                      </button>
                    </li>
                  ))}
                </ul>
              )} */}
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
  "w-full items-center justify-center rounded-2xl px-4 py-3 text-center text-sm font-medium text-slate-900 transition hover:text-amber-600 ";
const subNavButtonStyles =
  "w-full rounded-2xl border border-warm-100 bg-warm-50 px-4 py-3 text-warm-900 text-sm transition hover:border-amber-300 hover:text-amber-700  lg:w-auto";
