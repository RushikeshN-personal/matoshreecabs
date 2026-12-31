// A cached copy of the cab list, so the booking form can show cabs at once
// even while the backend on Render is asleep (it takes about a minute to wake).
//
// Vercel keeps this response and serves it to every visitor. Once it is more
// than 5 minutes old, the next visitor still gets the saved copy straight away
// and Vercel fetches a fresh list in the background. That background fetch also
// wakes the backend. If it fails, the last good list stays in use.
const BACKEND_ORIGIN = process.env.BACKEND_ORIGIN ?? "http://localhost:4001";

export const revalidate = 300;

export async function GET() {
  try {
    const res = await fetch(`${BACKEND_ORIGIN}/api/cabs`, { next: { revalidate } });
    if (!res.ok) throw new Error(`Backend returned ${res.status}`);
    const cabs: unknown = await res.json();
    if (!Array.isArray(cabs) || cabs.length === 0) throw new Error("Empty cab list");
    return Response.json(cabs);
  } catch (err) {
    // At build time, don't fail the deploy because the backend is asleep:
    // save an empty list, which the browser ignores, and refresh it later.
    if (process.env.NEXT_PHASE === "phase-production-build") return Response.json([]);
    // Later, throwing keeps the last good list in place.
    throw err;
  }
}
