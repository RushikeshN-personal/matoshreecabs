import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CITY_PAGES, findCityPage } from "@/lib/constants/city-pages.constants";
import type { RouteService } from "@/lib/constants/route-services.constants";
import { BOOK_RIDE_HREF } from "@/lib/constants/nav.constants";
import { SITE } from "@/lib/constants/site.constants";
import { routesForCity } from "@/lib/city-routes";
import { estimateTripInfo } from "@/lib/route-content";
import { buildCityJsonLd } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { RouteVehicles } from "@/components/services/route-vehicles";

type Props = { params: Promise<{ city: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CITY_PAGES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = findCityPage((await params).city);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/cab-service/${page.slug}` },
  };
}

function RouteChips({ title, routes }: { title: string; routes: RouteService[] }) {
  if (routes.length === 0) return null;
  return (
    <div className="mt-10">
      <h2 className="text-xl font-bold text-gray-900">{title}</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {routes.map((r) => (
          <Link
            key={r.slug}
            href={`/services/${r.slug}`}
            className="rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700"
          >
            {r.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default async function CityPage({ params }: Props) {
  const page = findCityPage((await params).city);
  if (!page) notFound();

  const { city } = page;
  const routes = routesForCity(city);
  const message = `Hi, I'd like to book a cab in ${city}.`;
  const whatsappHref = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <div className="bg-white">
      <JsonLd data={buildCityJsonLd(page)} />
      <section className="bg-gradient-to-b from-orange-50 to-white">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Cab Service in {city}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600">{page.intro}</p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href={BOOK_RIDE_HREF}
              className="rounded-lg bg-orange-600 px-6 py-3 text-sm font-bold text-white hover:bg-orange-700"
            >
              Book a cab
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-green-600 px-6 py-3 text-sm font-bold text-white hover:bg-green-700"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12">
        <div className="grid gap-6 md:grid-cols-3">
          {page.sections.map((s) => (
            <div key={s.title} className="rounded-2xl border border-gray-100 p-5 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-bold text-gray-900">Outstation cabs from {city}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {routes.outbound.map((r) => {
              const trip = estimateTripInfo(r);
              return (
                <li key={r.slug}>
                  <Link
                    href={`/services/${r.slug}`}
                    className="block rounded-xl border border-gray-100 p-4 shadow-sm hover:border-orange-300 hover:bg-orange-50"
                  >
                    <span className="font-semibold text-gray-900">
                      {city} to {r.toCity}
                    </span>
                    <span className="mt-1 block text-xs text-gray-500">
                      {trip ? `Approx. ${trip.km} km · ${trip.duration}` : "View trip details"}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-sm text-gray-600">
            Tariff for each cab is in the{" "}
            <Link href="/price-catalog" className="font-semibold text-orange-700 underline">
              price catalog
            </Link>
            .
          </p>
        </div>

        <RouteChips title={`Airport and local rides in ${city}`} routes={routes.local} />
        <RouteChips title={`More trips from around ${city}`} routes={routes.fromLocalities} />

        <div className="mt-10 rounded-2xl bg-orange-50 p-6">
          <h2 className="text-xl font-bold text-orange-800">Where we pick up in {city}</h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-700">
            {page.pickupPoints.join(", ")}. If your area isn&apos;t listed, ask us on WhatsApp.
          </p>
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-bold text-gray-900">Cabs you can book</h2>
          <div className="mt-5">
            <RouteVehicles />
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-bold text-gray-900">Frequently asked questions</h2>
          <div className="mt-4 divide-y divide-gray-100 rounded-2xl border border-gray-100">
            {page.faq.map((item) => (
              <details key={item.question} className="group p-4 open:bg-gray-50">
                <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-gray-900">
                  {item.question}
                  <span className="ml-4 shrink-0 text-orange-600 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
