import { SparklesIcon, HeartIcon, StarIcon } from "@heroicons/react/24/outline";
import { generic_img_h } from "../assets";

export default function Home() {
  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="shadow-spa-charcoal/15 relative overflow-hidden rounded-4xl shadow-2xl">
        <img
          className="h-[88vh] w-full object-cover object-center"
          src={generic_img_h.banner_2.src}
          alt={generic_img_h.banner_2.alt}
        />
        {/* gradient: transparent at top, dense at bottom for editorial text */}
        <div className="from-spa-charcoal/85 via-spa-charcoal/30 absolute inset-0 bg-linear-to-t to-transparent" />

        <div className="absolute inset-x-0 bottom-0 px-8 pb-12 sm:px-14 sm:pb-16 lg:max-w-3xl">
          <p className="text-spa-gold flex items-center gap-3 text-xs tracking-[0.4em] uppercase">
            Restore. Glow. Relax.
          </p>
          <h1 className="mt-4 text-4xl leading-snug font-semibold text-white sm:text-5xl lg:text-6xl">
            A luxury spa experience for skin, lashes, and wellness.
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
            Discover refined treatment rituals curated for modern beauty,
            relaxation, and radiant self-care.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="bg-spa-sage shadow-spa-sage/30 hover:bg-spa-sage-dark hover:shadow-spa-sage/40 rounded-full px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition">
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
        <span className="bg-spa-border h-px flex-1" />
        <p className="text-spa-muted text-xs tracking-[0.4em] uppercase">
          Our Offerings
        </p>
        <span className="bg-spa-border h-px flex-1" />
      </div>

      {/* Feature cards */}
      <section className="-mt-6 grid gap-6 lg:grid-cols-3">
        <div className="group border-spa-border border-t-spa-sage bg-spa-surface shadow-spa-charcoal/5 hover:shadow-spa-charcoal/8 flex flex-col gap-5 rounded-4xl border border-t-2 p-8 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl">
          <div className="bg-spa-sage-light text-spa-sage inline-flex h-11 w-11 items-center justify-center rounded-2xl">
            <SparklesIcon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-spa-sage text-xs tracking-[0.35em] uppercase">
              Spa Rituals
            </p>
            <h2 className="text-spa-charcoal mt-2 text-xl font-semibold">
              Customized facial journeys
            </h2>
          </div>
          <p className="text-spa-body text-sm leading-7">
            From signature glow treatments to deep hydration, every facial is
            crafted for your skin type.
          </p>
        </div>

        <div className="group border-spa-border border-t-spa-gold bg-spa-surface shadow-spa-charcoal/5 hover:shadow-spa-charcoal/8 flex flex-col gap-5 rounded-4xl border border-t-2 p-8 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl">
          <div className="text-spa-gold inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F7EFE4]">
            <HeartIcon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-spa-gold text-xs tracking-[0.35em] uppercase">
              Wellness
            </p>
            <h2 className="text-spa-charcoal mt-2 text-xl font-semibold">
              Calm spaces, expert care
            </h2>
          </div>
          <p className="text-spa-body text-sm leading-7">
            Relax in a tranquil atmosphere with therapies that refresh the mind
            and restore the body.
          </p>
        </div>

        <div className="group border-spa-border border-t-spa-blush bg-spa-surface shadow-spa-charcoal/5 hover:shadow-spa-charcoal/8 flex flex-col gap-5 rounded-4xl border border-t-2 p-8 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl">
          <div className="bg-spa-blush-light text-spa-blush inline-flex h-11 w-11 items-center justify-center rounded-2xl">
            <StarIcon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-spa-blush text-xs tracking-[0.35em] uppercase">
              Beauty
            </p>
            <h2 className="text-spa-charcoal mt-2 text-xl font-semibold">
              Lashes, brows, and head spa
            </h2>
          </div>
          <p className="text-spa-body text-sm leading-7">
            Enhance your natural beauty with bespoke lash and brow treatments
            plus soothing head spa rituals.
          </p>
        </div>
      </section>
    </div>
  );
}
