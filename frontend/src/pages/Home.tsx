import { SparklesIcon, HeartIcon, StarIcon } from "@heroicons/react/24/outline";
import { generic_img_h } from "../assets";

export default function Home() {
  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-4xl shadow-2xl shadow-spa-charcoal/15">
        <img
          className="h-[88vh] w-full object-cover object-center"
          src={generic_img_h.banner_2.src}
          alt={generic_img_h.banner_2.alt}
        />
        {/* gradient: transparent at top, dense at bottom for editorial text */}
        <div className="absolute inset-0 bg-gradient-to-t from-spa-charcoal/85 via-spa-charcoal/30 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 px-8 pb-12 sm:px-14 sm:pb-16 lg:max-w-3xl">
          <p className="flex items-center gap-3 text-xs tracking-[0.4em] text-spa-gold uppercase">
            <span className="block h-px w-8 bg-spa-gold" />
            Restore. Glow. Relax.
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-snug text-white sm:text-5xl lg:text-6xl">
            A luxury spa experience for skin, lashes, and wellness.
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
            Discover refined treatment rituals curated for modern beauty,
            relaxation, and radiant self-care.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="rounded-full bg-spa-sage px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-spa-sage/30 transition hover:bg-spa-sage-dark hover:shadow-spa-sage/40">
              Book a Treatment
            </button>
            <button className="rounded-full border border-white/25 bg-white/10 px-8 py-3.5 text-sm text-white backdrop-blur-sm transition hover:bg-white/20">
              Explore Services
            </button>
          </div>
        </div>
      </section>

      {/* Section divider */}
      <div className="flex items-center gap-5">
        <span className="h-px flex-1 bg-spa-border" />
        <p className="text-xs tracking-[0.4em] text-spa-muted uppercase">
          Our Offerings
        </p>
        <span className="h-px flex-1 bg-spa-border" />
      </div>

      {/* Feature cards */}
      <section className="-mt-6 grid gap-6 lg:grid-cols-3">
        <div className="group flex flex-col gap-5 rounded-4xl border border-t-2 border-spa-border border-t-spa-sage bg-spa-surface p-8 shadow-lg shadow-spa-charcoal/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-spa-charcoal/8">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-spa-sage-light text-spa-sage">
            <SparklesIcon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs tracking-[0.35em] text-spa-sage uppercase">
              Spa Rituals
            </p>
            <h2 className="mt-2 text-xl font-semibold text-spa-charcoal">
              Customized facial journeys
            </h2>
          </div>
          <p className="text-sm leading-7 text-spa-body">
            From signature glow treatments to deep hydration, every facial is
            crafted for your skin type.
          </p>
        </div>

        <div className="group flex flex-col gap-5 rounded-4xl border border-t-2 border-spa-border border-t-spa-gold bg-spa-surface p-8 shadow-lg shadow-spa-charcoal/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-spa-charcoal/8">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F7EFE4] text-spa-gold">
            <HeartIcon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs tracking-[0.35em] text-spa-gold uppercase">
              Wellness
            </p>
            <h2 className="mt-2 text-xl font-semibold text-spa-charcoal">
              Calm spaces, expert care
            </h2>
          </div>
          <p className="text-sm leading-7 text-spa-body">
            Relax in a tranquil atmosphere with therapies that refresh the mind
            and restore the body.
          </p>
        </div>

        <div className="group flex flex-col gap-5 rounded-4xl border border-t-2 border-spa-border border-t-spa-blush bg-spa-surface p-8 shadow-lg shadow-spa-charcoal/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-spa-charcoal/8">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-spa-blush-light text-spa-blush">
            <StarIcon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs tracking-[0.35em] text-spa-blush uppercase">
              Beauty
            </p>
            <h2 className="mt-2 text-xl font-semibold text-spa-charcoal">
              Lashes, brows, and head spa
            </h2>
          </div>
          <p className="text-sm leading-7 text-spa-body">
            Enhance your natural beauty with bespoke lash and brow treatments
            plus soothing head spa rituals.
          </p>
        </div>
      </section>
    </div>
  );
}
