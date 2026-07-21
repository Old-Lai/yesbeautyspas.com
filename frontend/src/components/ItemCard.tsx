import type { Service } from "../definitions/assets";

interface ItemCardProps {
  className?: string;
  item: Service;
}

export default function ItemCard({ className, item }: Readonly<ItemCardProps>) {
  return (
    <article
      className={`${className} group flex min-h-80 flex-col gap-5 rounded-4xl border border-t-2 border-spa-border border-t-spa-sage bg-spa-surface p-7 shadow-[0_20px_60px_-20px_rgba(44,36,32,0.10)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_70px_-20px_rgba(44,36,32,0.14)]`}
    >
      {/* Tags */}
      {item.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-spa-sage-light px-3 py-1 text-xs tracking-[0.15em] text-spa-sage uppercase"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3">
        <h2 className="text-xl font-semibold leading-snug text-spa-charcoal">
          {item.displayName}
        </h2>
        <p className="text-sm leading-7 text-spa-body">{item.description}</p>
      </div>

      {/* Footer: price, duration, subcategory */}
      <div className="flex flex-wrap items-center gap-2 border-t border-spa-border-light pt-5 text-sm">
        <span className="rounded-full border border-spa-border bg-spa-cream px-3.5 py-1.5 text-spa-body">
          {`${item.totalDuration} min`}
        </span>
        <span className="rounded-full bg-spa-sage px-3.5 py-1.5 font-semibold text-white">
          {item.price}
        </span>
        {item.subCategoryName && (
          <span className="ml-auto rounded-full bg-spa-blush-light px-3.5 py-1.5 text-spa-blush">
            {item.subCategoryName}
          </span>
        )}
      </div>
    </article>
  );
}
