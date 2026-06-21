import { useEffect, useState } from "react";
import { services } from "../api/services";
import { ItemCard } from "../components";
import type { Service } from "../definitions/assets";

export default function Massage() {
  const [menuItems, setMenuItems] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    getMassageMenu();
  }, []);

  function getMassageMenu() {
    services.get.massage.all().then((items) => {
      setMenuItems(Array.isArray(items) ? items : []);
      setIsLoading(false);
    });
  }

  let content;
  if (isLoading) {
    content = (
      <div className="rounded-4xl border border-spa-border bg-spa-surface p-8 text-spa-body shadow-lg shadow-spa-charcoal/5">
        Loading massage services...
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
        No massage services are available now. Please check back later.
      </div>
    );
  }

  return (
    <section className="space-y-8">
      <header className="rounded-4xl border border-spa-border bg-spa-surface p-8 shadow-lg shadow-spa-charcoal/5">
        <p className="text-sm tracking-[0.35em] text-spa-sage uppercase">
          Massage therapy
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-spa-charcoal">
          Massage rituals for balance
        </h1>
        <p className="mt-4 max-w-3xl text-spa-body">
          Release tension and restore energy with personalized massage therapies
          tailored to your wellness needs.
        </p>
      </header>

      {content}
    </section>
  );
}
