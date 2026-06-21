import type { Service } from "../definitions/assets";

interface ItemCardProps {
  className?: string;
  item: Service;
}

export default function ItemCard({ className, item }: Readonly<ItemCardProps>) {
  return (
    <article
      className={`${className} flex min-h-80 flex-col gap-6 rounded-4xl border border-spa-border bg-spa-surface p-7 shadow-[0_30px_70px_-40px_rgba(44,36,32,0.10)] transition duration-300 hover:-translate-y-1 hover:shadow-spa-charcoal/10`}
    >
      <div className="flex flex-wrap gap-2">
        {item.tags.length > 0 &&
          item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-spa-sage-light px-3 py-1 text-xs tracking-[0.18em] text-spa-sage uppercase"
            >
              {tag}
            </span>
          ))}
      </div>

      <div>
        <h2 className="text-2xl font-semibold text-spa-sage">
          {item.displayName}
        </h2>
        <p className="mt-4 text-sm leading-7 text-spa-body">
          {item.description}
        </p>
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-3 text-sm text-spa-body">
        <span className="rounded-full border border-spa-border bg-spa-cream px-3 py-2">
          {item.totalDuration} minutes
        </span>
        <span className="rounded-full border border-spa-border bg-spa-cream px-3 py-2">
          {item.price}
        </span>
        {item.subCategoryName && (
          <span className="rounded-full bg-spa-blush-light px-3 py-2 text-spa-blush">
            {item.subCategoryName}
          </span>
        )}
      </div>
    </article>
  );
}
