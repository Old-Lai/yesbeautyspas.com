import { useEffect, useState } from "react";
import { services } from "../api/services";
import { ItemCard } from "../components";
import type { Service } from "../definitions/assets";

export default function Headspa() {
  const [menuItems, setMenuItems] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    getHeadspaMenu();
  }, []);

  function getHeadspaMenu() {
    services.get.headspa.all().then((items) => {
      setMenuItems(Array.isArray(items) ? items : []);
      setIsLoading(false);
    });
  }

  let content: JSX.Element;
  if (isLoading) {
    content = (
      <div className="border-warm-100 bg-surface/95 text-warm-900 rounded-4xl border p-8 shadow-lg shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300 dark:shadow-slate-950/20">
        Loading head spa experiences...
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
        No head spa treatments are available right now. Please try again later.
      </div>
    );
  }

  return (
    <section className="space-y-8">
      <header className="border-warm-100 bg-surface/95 rounded-4xl border p-8 shadow-lg shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-100 dark:shadow-slate-950/20">
        <p className="text-sm tracking-[0.35em] text-amber-600 uppercase">
          Head spa
        </p>
        <h1 className="text-warm-900 mt-3 text-4xl font-semibold dark:text-white">
          Nourishing head spa rituals
        </h1>
        <p className="text-warm-700 mt-4 max-w-3xl dark:text-slate-400">
          Relax deeply with soothing head spa treatments that ease tension and
          restore scalp health.
        </p>
      </header>

      {content}
    </section>
  );
}
