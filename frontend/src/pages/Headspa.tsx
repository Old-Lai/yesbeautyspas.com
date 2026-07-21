import { useEffect, useState, type ReactElement } from "react";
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

  let content: ReactElement;
  if (isLoading) {
    content = (
      <div className="border-spa-border bg-spa-surface text-spa-body shadow-spa-charcoal/5 rounded-4xl border p-8 shadow-lg">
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
      <div className="border-spa-border bg-spa-surface text-spa-body shadow-spa-charcoal/5 rounded-4xl border p-8 shadow-lg">
        No head spa treatments are available right now. Please try again later.
      </div>
    );
  }

  return (
    <section className="space-y-8">
      <header className="border-spa-border from-spa-sage-light via-spa-cream to-spa-surface shadow-spa-charcoal/5 overflow-hidden rounded-4xl border bg-linear-to-br p-10 shadow-lg">
        <p className="text-spa-sage flex items-center gap-3 text-xs tracking-[0.4em] uppercase">
          <span className="bg-spa-sage block h-px w-6" />
          <span>Head spa</span>
        </p>
        <h1 className="text-spa-charcoal mt-4 text-4xl font-semibold">
          Nourishing head spa rituals
        </h1>
        <p className="text-spa-body mt-4 max-w-2xl text-sm leading-7 sm:text-base">
          Relax deeply with soothing head spa treatments that ease tension and
          restore scalp health.
        </p>
      </header>

      {content}
    </section>
  );
}
