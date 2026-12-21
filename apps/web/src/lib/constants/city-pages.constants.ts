export interface CityPage {
  slug: string;
  // Must match a `cityGroup` name — it selects the city's routes.
  city: string;
  // Browser/search title, without the brand (the root layout adds it).
  title: string;
  // Search-result description; keep under 160 characters.
  description: string;
  intro: string;
  sections: Array<{ title: string; body: string }>;
  pickupPoints: string[];
  faq: Array<{ question: string; answer: string }>;
}

// Landing pages for "cab service in <city>" searches. Write each city's copy by
// hand: near-identical pages with only the name swapped can hurt rankings.
export const CITY_PAGES: CityPage[] = [
  {
    slug: "pune",
    city: "Pune",
    title: "Cab Service in Pune for Airport & Outstation",
    description:
      "Book a cab in Pune for the airport, local travel or outstation trips to Mumbai, Nashik, Kolhapur and more. No advance: pay the driver after the trip.",
    intro:
      "Pune is our home base. Book a cab for Pune Airport, a day around the city, or an outstation trip to Mumbai, Nashik, Kolhapur, Nagpur and beyond. No advance: you pay the driver after the trip.",
    sections: [
      {
        title: "Pune Airport and railway station transfers",
        body: "Pune Airport is at Lohegaon, on the north-east side of the city, so a pickup from Hinjewadi or Pimpri-Chinchwad means crossing Pune. Send us your flight or train number on WhatsApp, and leave extra time during office hours.",
      },
      {
        title: "Pune to Mumbai by cab",
        body: "Pune to Mumbai is our main route: about 150 km on the Mumbai-Pune Expressway, usually around 3 hours. We drop in the city, the suburbs and at Mumbai Airport, one way or round trip.",
      },
      {
        title: "Weekend trips from Pune",
        body: "Lonavala, Mulshi and Mahabaleshwar are the usual hill getaways from Pune, while Alandi is a short pilgrimage trip just north of the city. An Ertiga or Innova Crysta suits families travelling with luggage.",
      },
    ],
    pickupPoints: [
      "Pune Airport",
      "Pune Railway Station",
      "Shivajinagar",
      "Hinjewadi",
      "Wakad",
      "Baner",
      "Kothrud",
      "Kharadi",
      "Hadapsar",
      "Koregaon Park",
      "Kalyani Nagar",
      "Kondhwa",
      "Pimple Saudagar",
      "Pimpri-Chinchwad",
    ],
    faq: [
      {
        question: "Do you pick up from Hinjewadi and Pimpri-Chinchwad?",
        answer:
          "Yes. We pick up across Pune, including Hinjewadi, Wakad, Baner, Kharadi, Hadapsar and Pimpri-Chinchwad. Share your exact address when you book.",
      },
      {
        question: "How long does a cab from Pune to Mumbai take?",
        answer:
          "About 3 hours for roughly 150 km on the Mumbai-Pune Expressway. Allow more time at weekends, in the monsoon, or if you have a flight to catch.",
      },
      {
        question: "Can I book a cab in Pune without paying an advance?",
        answer:
          "Yes. There is no advance or online payment. You pay the driver by cash or UPI once the trip is done.",
      },
    ],
  },
  {
    slug: "mumbai",
    city: "Mumbai",
    title: "Cab Service in Mumbai for Airport & Outstation",
    description:
      "Book a cab in Mumbai for airport T1 and T2 pickups, rides between suburbs, or one-way trips to Pune. No advance: pay the driver after the trip.",
    intro:
      "Book a cab in Mumbai for an airport pickup, a ride between the suburbs, or a one-way trip to Pune. We pick up from South Mumbai to Borivali and Mira Road, and you pay the driver after the trip.",
    sections: [
      {
        title: "Mumbai Airport pickup and drop",
        body: "Chhatrapati Shivaji Maharaj International Airport has two terminals, T1 and T2, with separate entrances. Send us your terminal and flight number on WhatsApp so your driver goes to the right one.",
      },
      {
        title: "Mumbai to Pune by cab",
        body: "Mumbai to Pune is about 150 km and usually takes around 3 hours on the Expressway. Eastern suburbs such as Chembur, Ghatkopar and Vikhroli are closer to the Expressway side; from Borivali or Andheri, add time to cross the city first.",
      },
      {
        title: "Travelling with family or a group",
        body: "Landing with several suitcases? Choose an Ertiga or Innova Crysta instead of a sedan. Tell us how many passengers and bags you have, and we'll help you pick a cab that fits both.",
      },
    ],
    pickupPoints: [
      "Mumbai Airport",
      "South Mumbai",
      "Mumbai Central",
      "Dadar",
      "Bandra",
      "Santacruz",
      "Andheri",
      "Borivali",
      "Mira Road",
      "Kurla",
      "Ghatkopar",
      "Powai",
      "Vikhroli",
      "Bhandup",
      "Chembur",
      "Kalyan",
    ],
    faq: [
      {
        question: "Which Mumbai Airport terminals do you serve?",
        answer:
          "Both Terminal 1 and Terminal 2. Share your terminal and flight number on WhatsApp when you confirm.",
      },
      {
        question: "Can I book a one-way cab from Mumbai to Pune?",
        answer:
          "Yes. You can book Mumbai to Pune as a one-way or a round trip. Choose the trip type when you book, or tell us on WhatsApp.",
      },
      {
        question: "Do you also cover Navi Mumbai and Thane?",
        answer:
          "Yes. Navi Mumbai and Thane are both pickup cities on our booking form, for trips to Mumbai Airport, Pune and other cities.",
      },
    ],
  },
  {
    slug: "nashik",
    city: "Nashik",
    title: "Cab Service in Nashik for Outstation & Shirdi Trips",
    description:
      "Book a cab in Nashik for Trimbakeshwar and Shirdi, or outstation trips to Mumbai, Pune, Thane and Goa. One way or round trip, no advance payment.",
    intro:
      "Book a cab in Nashik for a temple trip to Trimbakeshwar or Shirdi, or an outstation ride to Mumbai, Pune, Thane or Goa. One way or round trip, with no advance payment.",
    sections: [
      {
        title: "Trimbakeshwar and Shirdi by cab",
        body: "Many visitors pair the Trimbakeshwar temple, just outside Nashik, with the Sai Baba temple at Shirdi. Tell us if you want both in one trip, so the cab and driver are planned for the waiting time at each temple.",
      },
      {
        title: "Nashik to Mumbai and Pune",
        body: "Nashik to Pune is about 210 km and takes around 4 hours. We also run from Nashik to Mumbai, Thane, Kalyan and Navi Mumbai, which is useful if you are heading for a flight or a connecting train.",
      },
      {
        title: "Vineyards and hill stations",
        body: "Nashik is known for its vineyards, and Igatpuri in the Sahyadris is popular in the monsoon. Hiring a cab for the day means nobody in your group has to drive back.",
      },
    ],
    pickupPoints: ["Nashik city centre", "Nashik Road Railway Station", "Trimbakeshwar"],
    faq: [
      {
        question: "Can I visit Trimbakeshwar and Shirdi in one trip?",
        answer:
          "Yes, you can ask for both in one booking. Message us on WhatsApp with your date and number of passengers, and we'll confirm the plan and fare before you travel.",
      },
      {
        question: "Do you pick up from Nashik Road Railway Station?",
        answer:
          "Yes. Share your train number and arrival time on WhatsApp when you confirm so the driver knows when to expect you.",
      },
      {
        question: "How far is Pune from Nashik by cab?",
        answer: "About 210 km, which usually takes around 4 hours.",
      },
    ],
  },
];

export function findCityPage(slug: string): CityPage | undefined {
  return CITY_PAGES.find((c) => c.slug === slug);
}
