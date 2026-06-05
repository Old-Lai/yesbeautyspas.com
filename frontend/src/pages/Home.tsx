import { generic_img_h } from "../assets";
export default function Home() {
  return (
    <div className="space-y-12">
      {/*banner image*/}
      <section className="bg-warm-50 relative overflow-hidden rounded-4xl shadow-2xl shadow-slate-900/10 transition-colors duration-300 dark:bg-slate-950/90 dark:shadow-slate-950/40">
        <img
          className="h-[72vh] w-full object-cover object-center"
          src={generic_img_h.banner_2.src}
          alt={generic_img_h.banner_2.alt}
        />
        <div className="bg-surface/70 absolute inset-0 transition-colors duration-300 dark:bg-slate-950/70" />
        <div className="text-warm-900 absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-amber-50/90 transition-colors duration-300">
          <p className="text-sm tracking-[0.35em] text-amber-500 uppercase dark:text-amber-300">
            Restore. Glow. Relax.
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl leading-tight font-semibold sm:text-6xl">
            A luxury spa experience for skin, lashes, and head-to-toe wellness.
          </h1>
          <p className="text-warm-700 mx-auto mt-6 max-w-2xl text-base leading-7 transition-colors duration-300 sm:text-lg dark:text-slate-200/90">
            Discover refined treatment rituals curated for modern beauty,
            relaxation, and radiant self-care.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button className="bg-warm-300 text-warm-900 hover:bg-warm-200 dark:text-warm-900 dark:hover:bg-warm-300 rounded-full px-8 py-3 text-sm font-semibold transition dark:bg-amber-400">
              Book a Treatment
            </button>
            <button className="border-warm-200 bg-surface text-warm-900 hover:bg-warm-50 dark:bg-surface/10 dark:hover:bg-surface/20 rounded-full border px-8 py-3 text-sm transition dark:border-white/20 dark:text-white">
              Explore Services
            </button>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="border-warm-100 bg-surface/95 rounded-4xl border p-8 text-left shadow-xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-100 dark:shadow-slate-950/20">
          <p className="text-xs tracking-[0.35em] text-amber-600 uppercase">
            Spa Rituals
          </p>
          <h2 className="text-warm-900 mt-4 text-2xl font-semibold dark:text-white">
            Customized facial journeys
          </h2>
          <p className="text-warm-700 mt-4 dark:text-slate-400">
            From signature glow treatments to deep hydration, every facial is
            crafted for your skin type.
          </p>
        </div>

        <div className="border-warm-100 bg-surface/95 rounded-4xl border p-8 text-left shadow-xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-100 dark:shadow-slate-950/20">
          <p className="text-xs tracking-[0.35em] text-amber-600 uppercase">
            Wellness
          </p>
          <h2 className="text-warm-900 mt-4 text-2xl font-semibold dark:text-white">
            Calm spaces, expert care
          </h2>
          <p className="text-warm-700 mt-4 dark:text-slate-400">
            Relax in a tranquil atmosphere with therapies that refresh the mind
            and restore the body.
          </p>
        </div>

        <div className="border-warm-100 bg-surface/95 rounded-4xl border p-8 text-left shadow-xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-100 dark:shadow-slate-950/20">
          <p className="text-xs tracking-[0.35em] text-amber-600 uppercase">
            Beauty
          </p>
          <h2 className="text-warm-900 mt-4 text-2xl font-semibold dark:text-white">
            Lashes, brows, and head spa
          </h2>
          <p className="text-warm-700 mt-4 dark:text-slate-400">
            Enhance your natural beauty with bespoke lash and brow treatments
            plus soothing head spa rituals.
          </p>
        </div>
      </section>
    </div>
  );
}
