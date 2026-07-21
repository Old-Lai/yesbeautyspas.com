import { useEffect, useMemo, useState, type ReactElement } from "react";
import { services } from "../api/services";
import { ItemCard } from "../components";
import type { Service } from "../definitions/assets";

const ALL = "All";

export default function Services() {
  const [items, setItems] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(ALL);

  useEffect(() => {
    setIsLoading(true);
    services.get.all().then((data) => {
      setItems(Array.isArray(data) ? data : []);
      setIsLoading(false);
    });
  }, []);

  const categories = useMemo(
    () => [ALL, ...Array.from(new Set(items.map((s) => s.categoryName)))],
    [items],
  );

  const filtered = useMemo(
    () =>
      activeCategory === ALL
        ? items
        : items.filter((s) => s.categoryName === activeCategory),
    [items, activeCategory],
  );

  // When showing all, group into sections per category
  const grouped = useMemo(() => {
    if (activeCategory !== ALL) return null;
    const map = new Map<string, Service[]>();
    for (const item of filtered) {
      const group = map.get(item.categoryName) ?? [];
      group.push(item);
      map.set(item.categoryName, group);
    }
    return map;
  }, [filtered, activeCategory]);

  let content: ReactElement;
  if (isLoading) {
    content = (
      <div className="border-spa-border bg-spa-surface text-spa-body shadow-spa-charcoal/5 rounded-4xl border p-8 shadow-lg">
        Loading services...
      </div>
    );
  } else if (items.length === 0) {
    content = (
      <div className="border-spa-border bg-spa-surface text-spa-body shadow-spa-charcoal/5 rounded-4xl border p-8 shadow-lg">
        No services are available at the moment. Please check back soon.
      </div>
    );
  } else if (grouped) {
    content = (
      <div className="space-y-12">
        {Array.from(grouped.entries()).map(([category, categoryItems]) => (
          <div key={category} className="space-y-5">
            <div className="flex items-center gap-4">
              <h2 className="text-spa-charcoal text-lg font-semibold">
                {category}
              </h2>
              <span className="bg-spa-border h-px flex-1" />
              <span className="text-spa-muted text-xs">
                {`${categoryItems.length} service${categoryItems.length === 1 ? "" : "s"}`}
              </span>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {categoryItems.map((item) => (
                <ItemCard item={item} key={item.id} />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  } else {
    content = (
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => (
          <ItemCard item={item} key={item.id} />
        ))}
      </div>
    );
  }

  return (
    <section className="space-y-8">
      {/* Page header */}
      <header className="border-spa-border from-spa-sage-light via-spa-cream to-spa-surface shadow-spa-charcoal/5 overflow-hidden rounded-4xl border bg-linear-to-br p-10 shadow-lg">
        <p className="text-spa-sage flex items-center gap-3 text-xs tracking-[0.4em] uppercase">
          Full menu
        </p>
        <h1 className="text-spa-charcoal mt-4 text-4xl font-semibold">
          All services
        </h1>
        <p className="text-spa-body mt-4 max-w-2xl text-sm leading-7 sm:text-base">
          Browse every treatment we offer — from facial rituals and head spa
          experiences to lash enhancements and massage therapies.
        </p>
      </header>

      {/* Category filter tabs */}
      {!isLoading && categories.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition ${
                activeCategory === cat
                  ? "border-spa-sage bg-spa-sage shadow-spa-sage/30 text-white shadow-sm"
                  : "border-spa-border bg-spa-surface text-spa-body hover:border-spa-sage hover:text-spa-sage"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {content}
    </section>
  );
}
