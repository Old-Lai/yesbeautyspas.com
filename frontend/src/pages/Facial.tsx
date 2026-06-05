import { useEffect, useState } from "react";
import { services } from "../api/services";
import { ItemCard } from "../components";
import type { Service } from "../definitions/assets";

export default function Facial() {
  const [menuItems, setMenuItems] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    getFacialMenu();
  }, []);

  function getFacialMenu() {
    services.get.facial.all().then((items) => {
      setMenuItems(Array.isArray(items) ? items : []);
      setIsLoading(false);
    });
  }

  let content;
  if (isLoading) {
    content = (
      <div className="border-warm-100 bg-surface/95 text-warm-900 rounded-4xl border p-8 shadow-lg shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300 dark:shadow-slate-950/20">
        Loading facial treatments...
      </div>
    );
  } else if (menuItems.length > 0) {
    content = (
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {menuItems.map((item: Service) => (
          <ItemCard item={item} key={item.id} />
        ))}
      </div>
    );
  } else {
    content = (
      <div className="border-warm-100 bg-surface/95 text-warm-900 rounded-4xl border p-8 shadow-lg shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300 dark:shadow-slate-950/20">
        No facial treatments are available at the moment. Please check back
        soon.
      </div>
    );
  }

  return (
    <section className="space-y-8">
      <header className="border-warm-100 bg-surface/95 rounded-4xl border p-8 shadow-lg shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-100 dark:shadow-slate-950/20">
        <p className="text-sm tracking-[0.35em] text-amber-600 uppercase">
          Facial treatments
        </p>
        <h1 className="text-warm-900 mt-3 text-4xl font-semibold dark:text-white">
          Glow-forward facial therapies
        </h1>
        <p className="text-warm-700 mt-4 max-w-3xl dark:text-slate-400">
          Choose from signature, luxury and advanced facial rituals designed to
          hydrate, brighten, and reset your skin.
        </p>
      </header>

      {content}
    </section>
  );
}
