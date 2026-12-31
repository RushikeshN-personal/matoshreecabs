// On the client, call the same-origin path — next.config rewrites proxy
// /api/* to the backend, so the browser never makes a cross-origin request.
// On the server (RSC), fetch needs an absolute URL, so hit the backend
// directly (server-to-server has no CORS).
const API =
  typeof window === "undefined"
    ? `${process.env.BACKEND_ORIGIN ?? "http://localhost:4001"}/api`
    : "/api";

export interface RateCard {
  id: string;
  mode: string;
  packageKm: number;
  baseRate: string;
  extraKmRate: string;
  extraHrRate: string;
  driverAllowance: string;
  nightCharge: string;
}

export interface Vehicle {
  id: string;
  name: string;
  description?: string | null;
  seating: number;
  luggage: number;
  ac: boolean;
  fuelType: string;
  features: string[];
  images: string[];
  // The list endpoint includes only the RENTAL rate card, for the home
  // page's daily-rent price — everything else comes from fetchCab().
  rateCards?: RateCard[];
}

export interface VehicleDetail extends Vehicle {
  rateCards: RateCard[];
}

export async function fetchCabs(): Promise<Vehicle[]> {
  const res = await fetch(`${API}/cabs`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load cabs");
  return res.json();
}

// Browser only. The backend can take up to a minute to wake after a quiet
// spell, so a failed or slow attempt is retried instead of shown as an error.
// Components on the same page share one request, and a success is reused.
// Attempts start at about 0s, 3s, 9s, 19s, 34s and 54s.
const RETRY_DELAYS_MS = [3000, 6000, 10000, 15000, 20000];
const ATTEMPT_TIMEOUT_MS = 30000;
let cabsRequest: Promise<Vehicle[]> | null = null;

class NonRetryableError extends Error {}

async function loadCabsWithRetry(): Promise<Vehicle[]> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt++) {
    if (attempt > 0) await new Promise((r) => setTimeout(r, RETRY_DELAYS_MS[attempt - 1]));
    try {
      const res = await fetch(`${API}/cabs`, {
        cache: "no-store",
        signal: AbortSignal.timeout(ATTEMPT_TIMEOUT_MS),
      });
      if (res.ok) return await res.json();
      const error = new Error(`Failed to load cabs (${res.status})`);
      // A 4xx won't fix itself on retry; a 5xx or timeout might.
      if (res.status < 500) throw new NonRetryableError(error.message);
      lastError = error;
    } catch (err) {
      if (err instanceof NonRetryableError) throw err;
      lastError = err;
    }
  }
  throw lastError;
}

// Browser only. The saved copy from /cab-list comes back at once, even while
// the backend is asleep. If it is missing, go to the backend with retries.
async function loadCabs(): Promise<Vehicle[]> {
  try {
    const res = await fetch("/cab-list", { signal: AbortSignal.timeout(8000) });
    if (res.ok) {
      const list: Vehicle[] = await res.json();
      if (Array.isArray(list) && list.length > 0) {
        // Start waking the backend now, so it is ready when the rider books.
        fetch(`${API}/cabs`, { cache: "no-store" }).catch(() => {});
        return list;
      }
    }
  } catch {
    // Fall through to the backend.
  }
  return loadCabsWithRetry();
}

export function fetchCabsWithRetry(): Promise<Vehicle[]> {
  if (!cabsRequest) {
    cabsRequest = loadCabs().catch((err) => {
      cabsRequest = null; // let "Try again" start a fresh request
      throw err;
    });
  }
  return cabsRequest;
}

export async function fetchCab(id: string): Promise<VehicleDetail> {
  const res = await fetch(`${API}/cabs/${id}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Not found");
  return res.json();
}