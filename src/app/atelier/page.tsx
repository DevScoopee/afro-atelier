import Image from "next/image";
import Link from "next/link";
import { BRAND, buildWhatsappUrl } from "@/lib/brand";

const CRAFT_CHAPTERS = [
  {
    step: "01",
    place: "Iseyin, Oyo State",
    title: "Narrow-Strip Looming",
    detail:
      "Master weavers spend days setting warp threads on traditional wooden looms to produce dense, breathable Aso-Oke strips with unmistakable selvedge texture.",
  },
  {
    step: "02",
    place: "Abeokuta, Ogun State",
    title: "Cassava-Resist Indigo Dyeing",
    detail:
      "Adire Eleko patterns are hand-painted with cassava starch paste before immersion in fermented indigo and mineral earth vats—ensuring no two shirts share an identical stroke.",
  },
  {
    step: "03",
    place: "Kano & Victoria Island",
    title: "Vegetable-Tanned Hide & Small-Batch Cut",
    detail:
      "Full-grain leathers from northern tanneries meet modern pattern-cutting in our Lagos studio, where every jacket, kaftan, and tote is individually inspected.",
  },
];

export default function AtelierPage() {
  const appointmentUrl = buildWhatsappUrl(
    "Hello Afro Atelier, I'd like to book a private fitting at the Lagos studio."
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            The House • {BRAND.city}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
            Preserving West African textile craft in everyday silhouettes.
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-body sm:text-base">
            {BRAND.name} partners directly with weaving cooperatives in Iseyin, Adire artisans in
            Abeokuta, and leathercrafters in Kano. Instead of reserving heritage textiles solely
            for ceremonial occasions, we cut them into garments built for daily creative life.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/#shop"
              className="rounded-full bg-terracotta px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-btn hover:text-btn-fg"
            >
              Shop the Collection
            </Link>
            <a
              href={appointmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-ink transition hover:border-terracotta/50"
            >
              Book Studio Fitting →
            </a>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[var(--glass-ring)] bg-sand lg:col-span-6">
          <Image
            src="/images/woven-tote.jpg"
            alt="Vegetable-tanned leather and hand-loomed Aso-Oke craftsmanship"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {CRAFT_CHAPTERS.map((chapter) => (
          <article key={chapter.step} className="glass-panel rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <span className="font-display text-3xl font-semibold text-terracotta">
                {chapter.step}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                {chapter.place}
              </span>
            </div>
            <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
              {chapter.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-body">{chapter.detail}</p>
          </article>
        ))}
      </div>

      <section className="glass-panel mt-16 grid gap-8 rounded-3xl p-8 sm:grid-cols-2 sm:p-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            Visit the Studio
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-ink">
            Private Fittings &amp; Custom Tailoring
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-body">
            Need custom chest, shoulder, or length measurements? Our Lagos patternmakers take
            individual adjustments on all Aso-Oke outerwear, kaftans, and two-piece sets.
          </p>
        </div>

        <div className="flex flex-col justify-center space-y-2 text-sm text-body">
          <p>
            <strong className="text-ink">Location:</strong> {BRAND.city}
          </p>
          <p>
            <strong className="text-ink">Hours:</strong> {BRAND.atelierHours}
          </p>
          <p>
            <strong className="text-ink">Client Concierge:</strong> {BRAND.email}
          </p>
        </div>
      </section>
    </div>
  );
}
