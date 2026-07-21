import { useEffect, useState, type ReactElement } from "react";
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

  let content: ReactElement;
  if (isLoading) {
    content = (
      <div className="rounded-4xl border border-spa-border bg-spa-surface p-8 text-spa-body shadow-lg shadow-spa-charcoal/5">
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
      <div className="rounded-4xl border border-spa-border bg-spa-surface p-8 text-spa-body shadow-lg shadow-spa-charcoal/5">
        No facial treatments are available at the moment. Please check back
        soon.
      </div>
    );
  }

  return (
    <section className="space-y-8">
      <header className="overflow-hidden rounded-4xl border border-spa-border bg-gradient-to-br from-spa-sage-light via-spa-cream to-spa-surface p-10 shadow-lg shadow-spa-charcoal/5">
        <p className="flex items-center gap-3 text-xs tracking-[0.4em] text-spa-sage uppercase">
          <span className="block h-px w-6 bg-spa-sage" />
          <span>Facial treatments</span>
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-spa-charcoal">
          Glow-forward facial therapies
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-spa-body sm:text-base">
          Choose from signature, luxury and advanced facial rituals designed to
          hydrate, brighten, and reset your skin.
        </p>
      </header>

      {content}
    </section>
  );
}
