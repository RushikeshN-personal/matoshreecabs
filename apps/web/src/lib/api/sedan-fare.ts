import type { RouteService } from "@/lib/constants/route-services.constants";
import type { Vehicle } from "@/lib/api/cabs";
import type { FareQuoteResult } from "@/lib/api/route-fares";
import { cityGroup } from "@/lib/route-content";

const API = `${process.env.BACKEND_ORIGIN ?? "http://localhost:4001"}/api`;

// Cached for an hour, so route pages stay static and pick up fares edited in
// the admin panel without a redeploy.
async function getCached<T>(path: string): Promise<T> {
  const res = await fetch(`${API}${path}`, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}

// Lowest mapped fare among the sedans currently in the public catalogue, or
// null when there is none. Callers must then show no price, never a guess.
export async function fetchSedanFare(route: RouteService): Promise<number | null> {
  const fromCity = cityGroup(route.fromCity);
  const toCity = cityGroup(route.toCity);
  if (fromCity === toCity) return null;

  try {
    const cabs = await getCached<Vehicle[]>("/cabs");
    const sedans = cabs.filter((c) => /sedan/i.test([c.name, ...c.features].join(" ")));
    const quotes = await Promise.all(
      sedans.map((c) => {
        const qs = new URLSearchParams({
          vehicleId: c.id,
          mode: "OUTSTATION",
          fromCity,
          toCity,
        });
        return getCached<FareQuoteResult>(`/fares/quote?${qs}`);
      }),
    );
    const totals = quotes.flatMap((q) => (q.found ? [q.fare.total] : []));
    return totals.length > 0 ? Math.min(...totals) : null;
  } catch {
    return null;
  }
}
