export interface DemoVehicle {
  id: string;
  name: string;
  seats: number;
  image?: string; // optional: /public/vehicles/<file>; falls back to a car icon
}

export const DEMO_VEHICLES: DemoVehicle[] = [
  { id: "sedan", name: "Sedan", seats: 4, image: "/images/vehicles/sedan.webp" },
  { id: "ertiga", name: "Ertiga", seats: 6, image: "/images/vehicles/Ertiga.webp" },
  { id: "suv", name: "SUV", seats: 7, image: "/images/vehicles/suv.webp" },
];