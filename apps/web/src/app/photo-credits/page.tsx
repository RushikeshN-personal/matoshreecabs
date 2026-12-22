import type { Metadata } from "next";
import { PHOTO_CREDITS, PHOTO_CREDITS_NOTE } from "@/lib/constants/photo-credits.constants";

export const metadata: Metadata = {
  title: "Photo Credits",
  alternates: { canonical: "/photo-credits" },
  description: "Credits and licences for the cab photos used on the Matoshree Cabs website.",
};

export default function PhotoCreditsPage() {
  return (
    <div className="bg-white">
      <section className="bg-gradient-to-b from-orange-50 to-white">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">Photo Credits</h1>
          <p className="mt-4 text-sm text-gray-500">
            Our cab photos are from Wikimedia Commons, used under Creative Commons licences.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12">
        <p className="text-sm leading-relaxed text-gray-600">{PHOTO_CREDITS_NOTE}</p>
        <ul className="mt-8 divide-y divide-gray-100">
          {PHOTO_CREDITS.map((c) => (
            <li key={c.file} className="flex gap-4 py-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/images/vehicles/${c.file}`}
                alt={c.car}
                width={120}
                height={80}
                loading="lazy"
                className="h-20 w-28 flex-none rounded-lg object-cover"
              />
              <div className="text-sm text-gray-600">
                <p className="font-semibold text-gray-900">{c.car}</p>
                <p className="mt-1">
                  Photo:{" "}
                  <a href={c.source} target="_blank" rel="noopener noreferrer" className="text-orange-700 underline">
                    {c.author}
                  </a>
                  , licence{" "}
                  <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer license" className="text-orange-700 underline">
                    {c.license}
                  </a>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
