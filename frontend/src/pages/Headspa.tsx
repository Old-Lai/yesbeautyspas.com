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
      <div className="rounded-4xl border border-spa-border bg-spa-surface p-8 text-spa-body shadow-lg shadow-spa-charcoal/5">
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
      <div className="rounded-4xl border border-spa-border bg-spa-surface p-8 text-spa-body shadow-lg shadow-spa-charcoal/5">
        No head spa treatments are available right now. Please try again later.
      </div>
    );
  }

  return (
    <section className="space-y-8">
      <header className="overflow-hidden rounded-4xl border border-spa-border bg-gradient-to-br from-spa-sage-light via-spa-cream to-spa-surface p-10 shadow-lg shadow-spa-charcoal/5">
        <p className="flex items-center gap-3 text-xs tracking-[0.4em] text-spa-sage uppercase">
          <span className="block h-px w-6 bg-spa-sage" />
          <span>Head spa</span>
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-spa-charcoal">
          Nourishing head spa rituals
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-spa-body sm:text-base">
          Relax deeply with soothing head spa treatments that ease tension and
          restore scalp health.
        </p>
      </header>

      {content}
    </section>
  );
}
