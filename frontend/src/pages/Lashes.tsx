import { useEffect, useState, type ReactElement } from "react";
import { services } from "../api/services";
import { ItemCard } from "../components";
import type { Service } from "../definitions/assets";

export default function Lashes() {
  const [menuItems, setMenuItems] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    getLashesMenu();
  }, []);

  function getLashesMenu() {
    services.get.lashes.all().then((items) => {
      setMenuItems(Array.isArray(items) ? items : []);
      setIsLoading(false);
    });
  }

  let content: ReactElement;
  if (isLoading) {
    content = (
      <div className="rounded-4xl border border-spa-border bg-spa-surface p-8 text-spa-body shadow-lg shadow-spa-charcoal/5">
        Loading lash and brow services...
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
        No lash and brow services are available at this time. Check back soon.
      </div>
    );
  }

  return (
    <section className="space-y-8">
      <header className="overflow-hidden rounded-4xl border border-spa-border bg-gradient-to-br from-spa-blush-light via-spa-cream to-spa-surface p-10 shadow-lg shadow-spa-charcoal/5">
        <p className="flex items-center gap-3 text-xs tracking-[0.4em] text-spa-blush uppercase">
          <span className="block h-px w-6 bg-spa-blush" />
          <span>Lash &amp; brow</span>
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-spa-charcoal">
          Beautiful lashes and sculpted brows
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-spa-body sm:text-base">
          Elevate your gaze with precision lash lifts, extensions, and brow
          enhancements that feel effortless.
        </p>
      </header>

      {content}
    </section>
  );
}
