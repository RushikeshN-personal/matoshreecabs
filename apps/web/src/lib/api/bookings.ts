import { ApiError, apiFetch } from "@/lib/api/client";

export interface BookingCreateInput {
  mode: string;
  vehicleId: string;
  pickupLocationId?: string;
  destination?: string;
  destinationCity?: string;
  tripType?: "ONE_WAY" | "ROUND_TRIP";
  dateTime: string; // ISO
  returnDateTime?: string; // ISO
  passengers?: number;
  riderMobile?: string; // required for guests
}

export interface Booking {
  id: string;
  ref: string;
  mode: string;
  pickup: string;
  destination: string | null;
  tripType: string | null;
  dateTime: string;
  returnDateTime: string | null;
  passengers: number;
  gstNumber?: string | null;
  flightNumber?: string | null;
  trainNumber?: string | null;
  total: string;
  status: string;
  fareBreakdown: Record<string, number> | null;
  vehicle: { id: string; name: string } | null;
  driver: { id: string; user: { name: string; mobile: string } } | null;
  payment: { amount: string; method: string } | null;
  createdAt: string;
}

// A 429 ("too many requests") comes from the hosting in front of the backend,
// mostly while the backend is waking up. The request never reached the backend,
// so sending it again can't create a second booking. Other errors are not
// retried, because the booking might already have been saved.
const BUSY_RETRY_DELAYS_MS = [2000, 5000, 10000];

export async function createBooking(input: BookingCreateInput): Promise<Booking> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await apiFetch<Booking>("/bookings", { method: "POST", body: input, auth: true });
    } catch (err) {
      const busy = err instanceof ApiError && err.status === 429;
      if (!busy) throw err;
      if (attempt >= BUSY_RETRY_DELAYS_MS.length) {
        throw new Error(
          "Our booking system is busy right now. Please wait a minute and tap Request Ride again, or book on WhatsApp.",
        );
      }
      const waitMs = Math.min((err.retryAfterSeconds ?? 0) * 1000 || BUSY_RETRY_DELAYS_MS[attempt], 15000);
      await new Promise((r) => setTimeout(r, waitMs));
    }
  }
}

export function fetchMyBookings(): Promise<Booking[]> {
  return apiFetch<Booking[]>("/bookings", { auth: true });
}

export function fetchMyBooking(id: string): Promise<Booking> {
  return apiFetch<Booking>(`/bookings/${id}`, { auth: true });
}

export function cancelBooking(id: string, reason?: string): Promise<Booking> {
  return apiFetch<Booking>(`/bookings/${id}/cancel`, {
    method: "POST",
    body: { reason },
    auth: true,
  });
}

// Guest self-service — no login, identified by ref + the mobile number the
// booking was made with.
export function trackBooking(ref: string, mobile: string): Promise<Booking> {
  const params = new URLSearchParams({ ref, mobile });
  return apiFetch<Booking>(`/bookings/track?${params.toString()}`);
}

export function cancelGuestBooking(ref: string, mobile: string, reason?: string): Promise<Booking> {
  return apiFetch<Booking>("/bookings/track/cancel", {
    method: "POST",
    body: { ref, mobile, reason },
  });
}
