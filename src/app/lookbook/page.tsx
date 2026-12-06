import Image from "next/image";
import Link from "next/link";
import { LOOKBOOK_ENTRIES, PRODUCTS } from "@/lib/catalog";
import { formatNgn } from "@/lib/brand";

export default function LookbookPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
          Editorial Study • Harmattan &apos;26
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
          The Harmattan Lookbook
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          Photographed between Ikoyi courtyards, Abeokuta dye pits, and Victoria Island. Select
          any garment featured inside each look to view sizing and atelier availability.
        </p>
      </div>

      <div className="mt-14 space-y-20">
        {LOOKBOOK_ENTRIES.map((look, index) => {
          const featuredProducts = PRODUCTS.filter((p) =>
            look.productSlugs.includes(p.slug)
          );
          const imageFirst = index % 2 === 0;

          return (
            <section
              key={look.id}
              className="glass-panel grid items-center gap-8 rounded-3xl p-6 sm:p-10 lg:grid-cols-12"
            >
              <div
                className={`relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand lg:col-span-6 ${
                  imageFirst ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <Image
                  src={look.image}
                  alt={look.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-[#181512]/70 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FBF8F3] backdrop-blur-md">
                  {look.lookNumber}
                </span>
              </div>

              <div
                className={`flex flex-col justify-center lg:col-span-6 ${
                  imageFirst ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
                  {look.location}
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
                  {look.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-body sm:text-base">
                  {look.story}
                </p>

                <div className="mt-8">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                    Shop This Look
                  </p>
                  <div className="mt-3 space-y-3">
                    {featuredProducts.map((product) => (
                      <Link
                        key={product.id}
                        href={`/products/${product.slug}`}
                        className="glass-pill flex items-center gap-4 rounded-2xl p-3 transition hover:border-terracotta/50"
                      >
                        <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-xl bg-sand">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <p className="font-display text-lg font-semibold text-ink">
                            {product.name}
                          </p>
                          <p className="text-xs text-muted">{product.subtitle}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-semibold text-ink">
                            {formatNgn(product.priceNgn)}
                          </p>
                          <span className="text-[11px] text-terracotta">View →</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
