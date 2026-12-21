import { ROUTE_SERVICES, type RouteService } from "@/lib/constants/route-services.constants";
import { cityGroup } from "@/lib/route-content";

export interface CityRoutes {
  // One per destination, so query variants of the same trip aren't repeated.
  outbound: RouteService[];
  // Trips that start in one of the city's localities.
  fromLocalities: RouteService[];
  // Trips that stay inside the city, such as airport legs.
  local: RouteService[];
}

export function routesForCity(city: string): CityRoutes {
  const outbound = new Map<string, RouteService>();
  const fromLocalities: RouteService[] = [];
  const local: RouteService[] = [];

  for (const r of ROUTE_SERVICES) {
    if (cityGroup(r.fromCity) !== city) continue;
    if (cityGroup(r.toCity) === city) local.push(r);
    else if (r.fromCity !== city) fromLocalities.push(r);
    else {
      // Prefer a general route page over one for a specific car.
      const current = outbound.get(r.toCity);
      if (!current || /ertiga|innova/i.test(current.label)) outbound.set(r.toCity, r);
    }
  }
  return { outbound: [...outbound.values()], fromLocalities, local };
}
