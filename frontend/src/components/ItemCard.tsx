import type { Service } from "../definitions/assets";
interface ItemCardProps {
  className?: string;
  item: Service;
}
export default function ItemCard({ className, item }: Readonly<ItemCardProps>) {
  return (
    <article
      className={`${className} border-warm-100 bg-surface text-warm-900 flex min-h-80 flex-col gap-6 rounded-4xl border p-7 shadow-[0_30px_70px_-40px_rgba(15,23,42,0.12)] transition duration-300 hover:-translate-y-1 hover:shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-950/95 dark:text-slate-100 dark:shadow-slate-950/40`}
    >
      <div className="flex flex-wrap gap-2">
        {item.tags.length > 0 &&
          item.tags.map((tag) => {
            return (
              <span
                key={tag}
                className="bg-warm-100 rounded-full px-3 py-1 text-xs tracking-[0.18em] text-amber-700 uppercase dark:bg-slate-900/90 dark:text-slate-300"
              >
                {tag}
              </span>
            );
          })}
      </div>

      <div>
        <h2 className="text-2xl font-semibold text-amber-600 dark:text-amber-300">
          {item.displayName}
        </h2>
        <p className="text-warm-700 mt-4 text-sm leading-7 dark:text-slate-300">
          {item.description}
        </p>
      </div>

      <div className="text-warm-700 mt-auto flex flex-wrap items-center gap-3 text-sm dark:text-slate-400">
        <span className="border-warm-100 bg-warm-50 rounded-full border px-3 py-2 dark:border-slate-700 dark:bg-slate-900/80">
          {item.totalDuration} minutes
        </span>
        <span className="border-warm-100 bg-warm-50 rounded-full border px-3 py-2 dark:border-slate-700 dark:bg-slate-900/80">
          {item.price}
        </span>
        {item.subCategoryName && (
          <span className="bg-warm-300/10 rounded-full px-3 py-2 text-amber-700 dark:text-amber-200">
            {item.subCategoryName}
          </span>
        )}
      </div>
    </article>
  );
}
