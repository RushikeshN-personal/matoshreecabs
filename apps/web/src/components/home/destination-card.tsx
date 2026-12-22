import type { Destination } from "@/lib/constants/destination.types";

export function DestinationCard({ item }: { item: Destination }) {
  return (
    <article className="w-[300px] shrink-0 overflow-hidden rounded-2xl bg-white shadow-xl">
      {/* An <img> rather than a CSS background, so off-screen cards load lazily. */}
      <div className="h-40 w-full bg-gradient-to-br from-orange-800 to-orange-500">
        {item.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.image}
            alt={item.title}
            width={640}
            height={478}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-600 line-clamp-5">
          {item.location_details}
        </p>
      </div>
    </article>
  );
}
