import Image from "next/image";
import Link from "next/link";
import { CatalogBrowser } from "@/components/CatalogBrowser";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BRAND } from "@/lib/brand";

const CRAFT_PILLARS = [
  {
    region: "Iseyin, Oyo State",
    title: "Hand-Loomed Aso-Oke",
    copy: "Narrow-strip cotton woven on wooden floor looms by third-generation weavers, cut into structured modern outerwear.",
  },
  {
    region: "Abeokuta, Ogun State",
    title: "Natural Indigo Adire",
    copy: "Hand-painted cassava-paste resist patterns dipped in deep fermented indigo and warm terracotta earth pigments.",
  },
  {
    region: "Kano & Lagos",
    title: "Tanned Leather & Tailoring",
    copy: "Full-grain vegetable-tanned hides and subtle geometric embroidery finished in small, traceable Lagos atelier runs.",
  },
];

const MARQUEE_ITEMS = [
  "Harmattan Drop '26",
  "Hand-Loomed in Iseyin",
  "Natural Indigo Adire",
  "Bespoke Sizing Available",
  "Tailored in Lagos",
  "Paystack Card & Bank Transfer",
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-linen bg-gradient-to-br from-[#161310] via-[#1c1814] to-[#1f2a44] text-[#FBF8F3]">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-12">
          <div className="flex flex-col justify-center px-4 py-14 sm:px-8 lg:col-span-5 lg:py-24">
            <span className="inline-block w-fit rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D9AF5B] backdrop-blur-md">
              Lagos • Harmattan &apos;26
            </span>
            <h1 className="mt-6 font-display text-5xl leading-[1.02] font-semibold tracking-tight sm:text-6xl">
              Woven Heritage.
              <br />
              Modern Form.
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#CFC6B8] sm:text-base">
              {BRAND.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/#shop"
                className="rounded-full bg-[#B85D3B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-lg shadow-[#B85D3B]/20 transition hover:bg-[#C59B4A] hover:text-[#181512]"
              >
                Shop Collection
              </Link>
              <Link
                href="/lookbook"
                className="rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF8F3] backdrop-blur-md transition hover:border-white/50 hover:bg-white/15"
              >
                View Lookbook
              </Link>
            </div>
          </div>

          <div className="relative min-h-[400px] sm:min-h-[500px] lg:col-span-7 lg:min-h-[620px]">
            <Image
              src="/images/hero-atelier.jpg"
              alt="Afro Atelier Harmattan Drop wearing tailored indigo Aso-Oke jacket"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#181512]/55 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#181512] lg:via-transparent lg:to-transparent" />

            <Link
              href="/products/iseyin-cropped-aso-oke-jacket"
              className="absolute bottom-5 right-5 hidden max-w-xs rounded-2xl border border-white/20 bg-[#181512]/65 p-4 text-[#FBF8F3] backdrop-blur-xl transition hover:border-[#D9AF5B]/60 sm:block"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D9AF5B]">
                Featured Silhouette
              </p>
              <p className="mt-1 font-display text-lg font-semibold">
                Iseyin Cropped Aso-Oke Jacket
              </p>
              <p className="mt-0.5 text-xs text-[#CFC6B8]">
                ₦165,000 • View piece →
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Editorial Marquee */}
      <div className="overflow-hidden border-b border-linen bg-sand/70 py-3">
        <div className="aa-marquee-track items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
            <span key={`${text}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{text}</span>
              <span className="h-1 w-1 rounded-full bg-terracotta" />
            </span>
          ))}
        </div>
      </div>

      {/* Catalog Grid */}
      <CatalogBrowser />

      {/* Craftsmanship Strip */}
      <section id="craft" className="border-y border-linen bg-gradient-to-b from-sand/70 via-sand/40 to-transparent">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                Provenance &amp; Textiles
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
                Every textile carries a city, a loom, and a hand.
              </h2>
            </div>
            <Link
              href="/atelier"
              className="glass-pill w-fit rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-terracotta/50"
            >
              Inside the Atelier →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CRAFT_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="glass-panel rounded-2xl p-6 transition hover:-translate-y-0.5"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-terracotta">
                  {pillar.region}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {pillar.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lookbook Callout */}
      <section id="lookbook" className="mx-auto max-w-7xl px-4 py-16 sm:px-8">
        <div className="grid items-center gap-10 rounded-3xl border border-white/15 bg-gradient-to-br from-[#1c263e] via-[#1f2a44] to-[#2d2320] p-8 text-[#FBF8F3] shadow-xl sm:p-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C59B4A]">
              Atelier Dispatch • Lagos &amp; Beyond
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
              Built for Lagos, Abuja, Accra, and the diaspora.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#D8DFEC]">
              Crafted in limited runs and dispatched directly from our Lagos studio. Explore
              styled Harmattan &apos;26 silhouettes or pay effortlessly in Naira via Card, Bank
              Transfer, or USSD through Paystack.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/lookbook"
                className="rounded-full bg-[#FBF8F3] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#181512] transition hover:bg-[#C59B4A]"
              >
                Explore Lookbook
              </Link>
              <Link
                href="/checkout"
                className="rounded-full border border-[#FBF8F3]/40 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FBF8F3] transition hover:border-[#FBF8F3]"
              >
                Go to Checkout
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl">
              <Image
                src="/images/adire-shirt.jpg"
                alt="Abeokuta Adire Camp Shirt"
                fill
                sizes="(max-width: 1024px) 45vw, 22vw"
                className="object-cover"
              />
            </div>
            <div className="relative mt-6 aspect-[3/4] overflow-hidden rounded-xl">
              <Image
                src="/images/kente-kaftan.jpg"
                alt="Kumasi Draped Kaftan Tunic"
                fill
                sizes="(max-width: 1024px) 45vw, 22vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ & Client Care */}
      <FaqAccordion />
    </div>
  );
}
