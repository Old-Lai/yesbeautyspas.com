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
      <div className="border-spa-border bg-spa-surface text-spa-body shadow-spa-charcoal/5 rounded-4xl border p-8 shadow-lg">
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
      <div className="border-spa-border bg-spa-surface text-spa-body shadow-spa-charcoal/5 rounded-4xl border p-8 shadow-lg">
        No lash and brow services are available at this time. Check back soon.
      </div>
    );
  }

  return (
    <section className="space-y-8">
      <header className="border-spa-border from-spa-blush-light via-spa-cream to-spa-surface shadow-spa-charcoal/5 overflow-hidden rounded-4xl border bg-linear-to-br p-10 shadow-lg">
        <p className="text-spa-blush flex items-center gap-3 text-xs tracking-[0.4em] uppercase">
          <span className="bg-spa-blush block h-px w-6" />
          <span>Lash &amp; brow</span>
        </p>
        <h1 className="text-spa-charcoal mt-4 text-4xl font-semibold">
          Beautiful lashes and sculpted brows
        </h1>
        <p className="text-spa-body mt-4 max-w-2xl text-sm leading-7 sm:text-base">
          Elevate your gaze with precision lash lifts, extensions, and brow
          enhancements that feel effortless.
        </p>
      </header>

      {content}
    </section>
  );
}
