import { generic_img_h } from "../assets";

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-4xl shadow-2xl shadow-spa-charcoal/10 transition-colors duration-300">
        <img
          className="h-[72vh] w-full object-cover object-center"
          src={generic_img_h.banner_2.src}
          alt={generic_img_h.banner_2.alt}
        />
        <div className="absolute inset-0 bg-spa-charcoal/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white transition-colors duration-300">
          <p className="text-sm tracking-[0.35em] text-spa-gold uppercase">
            Restore. Glow. Relax.
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl leading-tight font-semibold sm:text-6xl">
            A luxury spa experience for skin, lashes, and head-to-toe wellness.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
            Discover refined treatment rituals curated for modern beauty,
            relaxation, and radiant self-care.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button className="rounded-full bg-spa-sage px-8 py-3 text-sm font-semibold text-white transition hover:bg-spa-sage-dark">
              Book a Treatment
            </button>
            <button className="rounded-full border border-white/30 bg-white/10 px-8 py-3 text-sm text-white transition hover:bg-white/20">
              Explore Services
            </button>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-4xl border border-spa-border bg-spa-surface p-8 text-left shadow-xl shadow-spa-charcoal/5">
          <p className="text-xs tracking-[0.35em] text-spa-sage uppercase">
            Spa Rituals
          </p>
          <h2 className="mt-4 text-2xl font-semibold text-spa-charcoal">
            Customized facial journeys
          </h2>
          <p className="mt-4 text-spa-body">
            From signature glow treatments to deep hydration, every facial is
            crafted for your skin type.
          </p>
        </div>

        <div className="rounded-4xl border border-spa-border bg-spa-surface p-8 text-left shadow-xl shadow-spa-charcoal/5">
          <p className="text-xs tracking-[0.35em] text-spa-sage uppercase">
            Wellness
          </p>
          <h2 className="mt-4 text-2xl font-semibold text-spa-charcoal">
            Calm spaces, expert care
          </h2>
          <p className="mt-4 text-spa-body">
            Relax in a tranquil atmosphere with therapies that refresh the mind
            and restore the body.
          </p>
        </div>

        <div className="rounded-4xl border border-spa-border bg-spa-surface p-8 text-left shadow-xl shadow-spa-charcoal/5">
          <p className="text-xs tracking-[0.35em] text-spa-sage uppercase">
            Beauty
          </p>
          <h2 className="mt-4 text-2xl font-semibold text-spa-charcoal">
            Lashes, brows, and head spa
          </h2>
          <p className="mt-4 text-spa-body">
            Enhance your natural beauty with bespoke lash and brow treatments
            plus soothing head spa rituals.
          </p>
        </div>
      </section>
    </div>
  );
}
