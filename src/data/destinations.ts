import type { Faq } from "@/types/faq";
import type { InternalLink, Path, Slug } from "@/types/common";
import type { AircraftCategory } from "@/types/aircraft";
import {
  AIRPORTS,
  AIRPORT_SOURCE,
  type AirportRecord,
} from "./airports.generated";

/**
 * Destination hubs.
 *
 * A city page ships only when there is something true and specific to say about
 * chartering to or from it. The facility data below is sourced and attributed;
 * the reasoning around it is written per city. A template with the city name
 * swapped is not a page, and the twelve near-identical pages this rebuild
 * removed are why that rule is enforced rather than assumed.
 *
 * Every page states only facts from the sourced airport datasets (name,
 * operator, runway length, elevation) plus straight-line distances computed
 * from public-domain coordinates. No prices, no claims about availability.
 */
export interface DestinationPage {
  readonly slug: Slug;
  readonly city: string;
  readonly matchCity: string;
  /** Pick aerodromes by ICAO instead of by city name (Goa's airports are listed under their towns). */
  readonly icaos?: readonly string[];
  readonly title: string;
  readonly summary: string;
  readonly body: readonly string[];
  readonly charterNotes: readonly string[];
  readonly suitableCategories: readonly AircraftCategory[];
  readonly faqs: readonly Faq[];
  readonly related: readonly InternalLink[];
  readonly canonical: Path;
}

export const DESTINATION_PAGES: readonly DestinationPage[] = [
  {
    slug: "delhi",
    city: "Delhi",
    matchCity: "Delhi",
    title: "Private Jet & Helicopter Charter in Delhi",
    summary:
      "Private jet charter in Delhi often has lower positioning costs (flying the aircraft to you), as more aircraft are based nearby. The airfield matters too.",
    body: [
      "Private jet charter in Delhi starts with one clear benefit. More aircraft are based within reach of Delhi than almost anywhere else in India. So positioning (flying the aircraft to your departure city) often costs less here than for the same trip from a smaller city. The drawback is that the main international airport is busy. A busy airport means taxi time, slot pressure (limited take-off and landing times) and handling costs that a quieter airfield does not have.",
      "Delhi has more than one aerodrome (airfield), and they are not interchangeable. The international airport takes the full range of aircraft and has full handling services. The smaller state and private airfields serve general aviation, and each has its own access rules and limits. The right one for your trip depends on the aircraft, the timing and what is actually available on the day. It is worth asking, not assuming.",
      "Helicopter charter from Delhi into the hills usually means two legs, not one. For Uttarakhand, Himachal or the Garhwal shrines, a plane first flies you to a valley airfield. A helicopter then covers the mountains beyond it, because there is no runway where you are actually going.",
      "Delhi is within easy business-jet range of most Indian cities, and within turboprop range of much of the north. That makes same-day return trips practical from here in a way they are not from every city. It is the most common reason companies charter from Delhi at all.",
    ],
    charterNotes: [
      "Positioning: often cheaper than from smaller cities, because more aircraft are based within reach",
      "Main airport: busy, so expect taxi time and higher handling costs than at a regional airfield",
      "Same-day returns: practical to most of northern and central India",
      "Hill trips: usually a plane leg plus a helicopter leg, not one aircraft",
      "Departure airfield: it changes cost and timing, so choose it rather than default to one",
    ],
    suitableCategories: [
      "private-jet",
      "turboprop",
      "helicopter",
      "executive-airliner",
    ],
    faqs: [
      {
        question: "Which airport does private jet charter in Delhi use?",
        answer:
          "Private jet charter in Delhi can use the full-service international airport or a smaller state or private aerodrome, depending on the aircraft, the handling needed and what is available on your date.",
      },
      {
        question:
          "Is private jet charter cheaper from Delhi than from other cities?",
        answer:
          "Often yes, because more aircraft are based within reach of Delhi, which cuts the positioning flights otherwise added to your quote, though the trip and the destination matter more than the departure city.",
      },
      {
        question: "Can I book a helicopter charter from Delhi to the hills?",
        answer:
          "Usually as part of a two-leg trip, because most hill destinations have no runway, so you fly by plane to a valley airfield and then by helicopter, whose range over that terrain is limited.",
      },
    ],
    related: [
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "How helicopter hire works",
      },
      {
        label: "Char Dham by Helicopter",
        href: "/chardham",
        description: "Himalayan helicopter trips from the north",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "Why positioning affects your price",
      },
    ],
    canonical: "/destinations/delhi",
  },
  {
    slug: "mumbai",
    city: "Mumbai",
    matchCity: "Mumbai",
    title: "Private Jet & Helicopter Charter in Mumbai",
    summary:
      "Private jet charter in Mumbai is shaped by slots and parking more than distance, because the main airport is busy and the city sits on a narrow peninsula.",
    body: [
      "Private jet charter in Mumbai works differently from most cities. The city runs along a narrow peninsula with little spare land. Its main airport is one of the most heavily used in the country. Parking a business aircraft there is a real constraint, not an afterthought. So on a trip out of Mumbai, slots (set take-off and landing times) and ground space often decide what is possible, more than the aircraft does.",
      "The main effect is on timing. At a busy airport, departure and arrival windows are less flexible than at a quiet one. A plan that assumes you can leave whenever you like may find that flexibility is not there. It is also why keeping the aircraft overnight can cost more here than elsewhere. Some operators prefer to fly the aircraft out after dropping you off, rather than leave it parked.",
      "Mumbai is well placed for flights along the west coast and into central India. Many of these are short enough that a turboprop is a real option, not just a jet. On a flight of under an hour from Mumbai, a turboprop often arrives within minutes of a jet for much less money.",
      "Helicopter charter in Mumbai is the usual way to reach places with no runway, such as coastal sites, project locations and event venues. The same site checks apply as anywhere else. The approach path, surface, permission and crowd control must all be confirmed before a date is fixed.",
    ],
    charterNotes: [
      "Slots and ground space: these limit you more than aircraft availability does",
      "Departure times: less flexible than at a quiet airfield",
      "Parking: can be costly, so flying the aircraft out is sometimes better than leaving it parked",
      "Short west-coast and central flights: often favour a turboprop over a jet",
      "Onward legs to places without runways: need a helicopter and a confirmed landing site",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question: "Why is private jet charter timing less flexible in Mumbai?",
        answer:
          "Mumbai’s main airport is heavily used, so departure and arrival windows and ground space are tighter than at quieter airfields.",
      },
      {
        question: "Is a jet or a turboprop better for a charter from Mumbai?",
        answer:
          "On flights under about an hour, which covers much of the west coast and central India, a turboprop usually arrives within minutes of a jet for considerably less, so the destination decides, not preference.",
      },
      {
        question:
          "Can I book a helicopter charter in Mumbai to a coastal site?",
        answer:
          "Yes, as long as the landing site has a clear approach, a suitable surface, controlled surroundings and the needed permission, all confirmed during planning rather than on the day.",
      },
    ],
    related: [
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "Hiring a whole aircraft",
      },
      {
        label: "Aircraft Charter",
        href: "/private-charter/aircraft-charter",
        description: "Turboprops on short flights",
      },
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "Reaching sites without runways",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What sets the cost",
      },
    ],
    canonical: "/destinations/mumbai",
  },
  {
    slug: "bengaluru",
    city: "Bengaluru",
    matchCity: "Bengaluru",
    title: "Private Jet Charter in Bengaluru",
    summary:
      "Private jet charter in Bengaluru flies from Kempegowda International Airport, north of the city at about 3,000 ft, with a runway long enough for any jet.",
    body: [
      "Private jet charter in Bengaluru almost always means Kempegowda International Airport (BLR). It sits at Devanahalli, north of the city, so allow for the drive when you plan the day. Its longest runway is over 13,000 ft, which rules out no business aircraft.",
      "The airport is about 3,000 ft above sea level, higher than India’s other metro airports. On a hot afternoon, thinner air means an aircraft needs more runway and may carry a little less. The operator accounts for this. It rarely changes the trip, but it is why a quote can mention weight limits.",
      "Bengaluru’s older airfields, HAL Airport and Jakkur, are recorded as not operational in our airport list. So a charter is planned from Kempegowda unless the operator confirms otherwise for your date.",
      "For places within about 300 km that have no runway, such as estates, resorts or project sites, a helicopter is the usual answer. The landing site and permission are checked before the date is fixed.",
    ],
    charterNotes: [
      "Airport: Kempegowda International (BLR), north of the city at Devanahalli",
      "Altitude: about 3,000 ft, so hot-day performance is lower than at sea level",
      "Runway: over 13,000 ft, long enough for any business jet",
      "Older airfields: HAL and Jakkur are recorded as not operational",
      "No runway at your destination: a helicopter, once the site is approved",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question: "Which airport does private jet charter in Bengaluru use?",
        answer:
          "Private jet charter in Bengaluru uses Kempegowda International Airport (BLR) at Devanahalli, because the city’s older airfields are recorded as not operational.",
      },
      {
        question: "Does Bengaluru’s altitude affect a private jet?",
        answer:
          "A little: Kempegowda sits at about 3,000 ft, so on a hot day an aircraft needs more runway and may carry slightly less, which the operator plans for.",
      },
      {
        question: "Can I charter a helicopter from Bengaluru?",
        answer:
          "Yes, for trips of up to about 300 km to places without a runway, once the landing site and permission are confirmed.",
      },
    ],
    related: [
      {
        label: "Delhi to Bengaluru",
        href: "/routes/delhi-to-bengaluru",
        description: "Distance, time and aircraft",
      },
      {
        label: "Mumbai to Bengaluru",
        href: "/routes/mumbai-to-bengaluru",
        description: "Distance, time and aircraft",
      },
      {
        label: "Bengaluru to Goa",
        href: "/routes/bengaluru-to-goa",
        description: "Distance, time and aircraft",
      },
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "Reaching places without runways",
      },
    ],
    canonical: "/destinations/bengaluru",
  },
  {
    slug: "hyderabad",
    city: "Hyderabad",
    matchCity: "Hyderabad",
    title: "Private Jet Charter in Hyderabad",
    summary:
      "Private jet charter in Hyderabad can use Rajiv Gandhi International Airport, with one of India’s longest runways, or the older Begumpet Airport in the city.",
    body: [
      "Private jet charter in Hyderabad has two airports to choose from, which few Indian cities do. Rajiv Gandhi International (HYD) at Shamshabad is the main airport. Its longest runway is nearly 14,000 ft, one of the longest in India, so no business aircraft is limited by it.",
      "Begumpet Airport (BPM), the city’s older airport, is also recorded as operational. It is much closer to the centre. Whether your aircraft and your date can use it depends on the operator and the airport’s hours, so it is confirmed during planning rather than assumed.",
      "Hyderabad sits in the middle of the Deccan, so Mumbai, Bengaluru and Chennai are all short-to-medium flights. Delhi is within easy reach of a light jet. That central position makes same-day return trips practical to most of south and west India.",
    ],
    charterNotes: [
      "Two airports: Rajiv Gandhi International (HYD) and Begumpet (BPM)",
      "Runway at HYD: nearly 14,000 ft, one of the longest in India",
      "Begumpet: closer to the city, used when the operator confirms it for your date",
      "Central location: short flights to Mumbai, Bengaluru and Chennai",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question: "Which airport is used for private jet charter in Hyderabad?",
        answer:
          "Private jet charter in Hyderabad usually uses Rajiv Gandhi International Airport (HYD), and Begumpet Airport (BPM) is an option when the operator confirms it for your aircraft and date.",
      },
      {
        question: "How long is a private jet flight from Hyderabad to Delhi?",
        answer:
          "Roughly 2 to 2½ hours by business jet, including taxi, climb and descent, based on the straight-line distance of about 1,270 km.",
      },
      {
        question: "Can I fly a same-day return from Hyderabad by private jet?",
        answer:
          "Yes, for most cities in south and west India, because Hyderabad’s central position keeps the flights short enough to fit a working day.",
      },
    ],
    related: [
      {
        label: "Delhi to Hyderabad",
        href: "/routes/delhi-to-hyderabad",
        description: "Distance, time and aircraft",
      },
      {
        label: "Mumbai to Hyderabad",
        href: "/routes/mumbai-to-hyderabad",
        description: "Distance, time and aircraft",
      },
      {
        label: "Private Jet Charter",
        href: "/private-charter/private-jet-charter",
        description: "Choosing the right jet",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What makes up the price",
      },
    ],
    canonical: "/destinations/hyderabad",
  },
  {
    slug: "chennai",
    city: "Chennai",
    matchCity: "Chennai",
    title: "Private Jet Charter in Chennai",
    summary:
      "Private jet charter in Chennai flies from Chennai International Airport, near sea level with a 12,000 ft runway. Plan around the monsoon season.",
    body: [
      "Private jet charter in Chennai flies from Chennai International Airport (MAA). It is almost at sea level and its longest runway is about 12,000 ft, so aircraft perform at their best and no business jet is limited by the runway.",
      "Chennai gets most of its rain from the northeast monsoon, roughly October to December, when heavy rain and cyclones can close the airport for a time. If your trip falls in those months, keep the plan flexible.",
      "Delhi is one of the longest domestic charter flights from Chennai, at about 1,760 km in a straight line. A midsize or larger jet is the comfortable choice for a full cabin on that trip. Bengaluru and Hyderabad are short flights.",
    ],
    charterNotes: [
      "Airport: Chennai International (MAA), near sea level",
      "Runway: about 12,000 ft",
      "Weather: the northeast monsoon, roughly October to December, is the season to plan around",
      "Delhi: about 1,760 km, so a midsize or larger jet suits a full cabin",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question:
          "When is the best time to charter a private jet from Chennai?",
        answer:
          "Any time of year, but the northeast monsoon, roughly October to December, brings heavy rain and cyclones that can delay flights, so keep plans flexible then.",
      },
      {
        question: "How long is a private jet flight from Chennai to Delhi?",
        answer:
          "Roughly 2 hours 40 minutes to 3 hours by business jet, including taxi, climb and descent, for a straight-line distance of about 1,760 km.",
      },
      {
        question: "Which jet is best from Chennai to Delhi?",
        answer:
          "Most light jets can fly it nonstop, but a midsize or larger jet is more comfortable for a full cabin on a flight of close to three hours.",
      },
    ],
    related: [
      {
        label: "Delhi to Chennai",
        href: "/routes/delhi-to-chennai",
        description: "Distance, time and aircraft",
      },
      {
        label: "Private Jets",
        href: "/aircraft/private-jets",
        description: "Compare jets by size",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What makes up the price",
      },
    ],
    canonical: "/destinations/chennai",
  },
  {
    slug: "kolkata",
    city: "Kolkata",
    matchCity: "Kolkata",
    title: "Private Jet Charter in Kolkata",
    summary:
      "Private jet charter in Kolkata flies from Netaji Subhas Chandra Bose International Airport, near sea level, with a runway of almost 12,000 ft.",
    body: [
      "Private jet charter in Kolkata flies from Netaji Subhas Chandra Bose International Airport (CCU). It is almost at sea level, and its longest runway is nearly 12,000 ft, so aircraft perform well even in summer heat.",
      "Kolkata is the natural base for charter into east and north-east India, where many towns have short runways or none. Turboprops and helicopters come into their own on those trips.",
      "The small Behala Airport is also recorded in the city, but business charter is normally planned from the main airport.",
      "Pre-monsoon thunderstorms in spring and heavy monsoon rain later can cause delays, so timing matters here in the wet months.",
    ],
    charterNotes: [
      "Airport: Netaji Subhas Chandra Bose International (CCU), near sea level",
      "Runway: nearly 12,000 ft",
      "East and north-east India: turboprops and helicopters suit short or missing runways",
      "Weather: spring storms and the monsoon can delay flights",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question: "Which airport is used for private jet charter in Kolkata?",
        answer:
          "Private jet charter in Kolkata uses Netaji Subhas Chandra Bose International Airport (CCU), which is near sea level with a runway of almost 12,000 ft.",
      },
      {
        question: "How long is a private jet flight from Kolkata to Delhi?",
        answer:
          "Roughly 2 hours 5 minutes by business jet, including taxi, climb and descent, for a straight-line distance of about 1,310 km.",
      },
      {
        question: "Can I charter a plane from Kolkata to the north-east?",
        answer:
          "Yes; turboprops suit the shorter runways found across the north-east, and a helicopter reaches places with no runway once the site is approved.",
      },
    ],
    related: [
      {
        label: "Delhi to Kolkata",
        href: "/routes/delhi-to-kolkata",
        description: "Distance, time and aircraft",
      },
      {
        label: "Turboprops",
        href: "/aircraft/turboprops",
        description: "For short runways",
      },
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "Places without runways",
      },
    ],
    canonical: "/destinations/kolkata",
  },
  {
    slug: "goa",
    city: "Goa",
    matchCity: "Goa",
    icaos: ["VOGO", "VOGA"],
    title: "Private Jet Charter to Goa",
    summary:
      "Private jet charter to Goa lands at Dabolim (GOI) in central Goa or Manohar International (GOX) at Mopa in the north. Pick the one nearer your stay.",
    body: [
      "Private jet charter to Goa has a choice most destinations do not: two airports. Dabolim (GOI) is in the middle of the state, near Vasco da Gama. Manohar International (GOX) is at Mopa in north Goa. Both have runways of over 11,000 ft, long enough for any business jet.",
      "Choose by where you are staying. For the northern beaches, Mopa is closer. For the south and central coast, Dabolim usually is. A shorter drive on arrival often matters more than a few minutes in the air.",
      "Dabolim is a naval airfield that also handles civil flights, so its hours and parking can be more limited than at a civil airport. The operator confirms the slot for your date.",
      "Goa is busiest in the winter holiday season, when charter demand and airport slots are at their tightest. Book early for Christmas and New Year.",
    ],
    charterNotes: [
      "Two airports: Dabolim (GOI) in the centre and Manohar International (GOX) at Mopa in the north",
      "Runways: both over 11,000 ft",
      "Choose by your stay: north for Mopa, south and centre for Dabolim",
      "Dabolim: a naval airfield with civil flights, so slots can be limited",
      "Peak season: winter holidays, so book early",
    ],
    suitableCategories: ["private-jet", "turboprop"],
    faqs: [
      {
        question: "Which airport should I fly into for a private jet to Goa?",
        answer:
          "Fly into Manohar International (GOX) at Mopa for north Goa and Dabolim (GOI) for central and south Goa, because both take business jets and the drive after landing is what differs.",
      },
      {
        question: "How long is a private jet flight from Mumbai to Goa?",
        answer:
          "About 1 hour by business jet, including taxi, climb and descent, for a straight-line distance of about 425 km to Dabolim.",
      },
      {
        question: "When should I book a private jet to Goa?",
        answer:
          "Early for the winter holiday season, especially Christmas and New Year, when demand and airport slots are at their tightest.",
      },
    ],
    related: [
      {
        label: "Delhi to Goa",
        href: "/routes/delhi-to-goa",
        description: "Distance, time and aircraft",
      },
      {
        label: "Mumbai to Goa",
        href: "/routes/mumbai-to-goa",
        description: "Distance, time and aircraft",
      },
      {
        label: "Bengaluru to Goa",
        href: "/routes/bengaluru-to-goa",
        description: "Distance, time and aircraft",
      },
      {
        label: "Empty Leg Flights",
        href: "/empty-leg-charter",
        description: "One-way repositioning flights",
      },
    ],
    canonical: "/destinations/goa",
  },
  {
    slug: "jaipur",
    city: "Jaipur",
    matchCity: "Jaipur",
    title: "Private Jet & Helicopter Charter in Jaipur",
    summary:
      "Private jet charter in Jaipur flies from Jaipur International Airport, about 230 km from Delhi, close enough that a helicopter is a real alternative to a jet.",
    body: [
      "Private jet charter in Jaipur flies from Jaipur International Airport (JAI). Its longest runway is over 9,000 ft, enough for business jets and turboprops.",
      "Jaipur is only about 230 km from Delhi in a straight line. On a trip that short, a jet saves little over a turboprop. A helicopter can fly directly to a palace hotel or venue with a suitable landing site, which removes the drive at both ends.",
      "Jaipur is a leading city for weddings and large events. In the wedding season, aircraft and airport slots book up early, and a helicopter arrival needs its site and permission confirmed well ahead.",
    ],
    charterNotes: [
      "Airport: Jaipur International (JAI), runway over 9,000 ft",
      "From Delhi: about 230 km, short enough for a helicopter",
      "Venues: a helicopter can land at a suitable site once it is approved",
      "Wedding season: book aircraft and confirm landing sites early",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question: "Can I take a helicopter from Delhi to Jaipur?",
        answer:
          "Yes; at about 230 km, Delhi to Jaipur is within easy helicopter range, and it can land at a suitable site near your venue once the site and permission are confirmed.",
      },
      {
        question: "How long is a private jet flight from Delhi to Jaipur?",
        answer:
          "About 45 minutes by business jet, including taxi, climb and descent, so a turboprop is often just as practical.",
      },
      {
        question: "Can a helicopter land at a wedding venue in Jaipur?",
        answer:
          "It can if the venue has a suitable open area with a clear approach, and the site and permission are approved before the date.",
      },
    ],
    related: [
      {
        label: "Delhi to Jaipur",
        href: "/routes/delhi-to-jaipur",
        description: "Distance, time and aircraft",
      },
      {
        label: "Wedding Helicopter",
        href: "/helicopter-charter/wedding-helicopter",
        description: "Arrivals and guest transfers",
      },
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "How helicopter hire works",
      },
    ],
    canonical: "/destinations/jaipur",
  },
  {
    slug: "udaipur",
    city: "Udaipur",
    matchCity: "Udaipur",
    title: "Private Jet Charter to Udaipur",
    summary:
      "Private jet charter to Udaipur lands at Maharana Pratap Airport, whose 7,500 ft runway suits business jets and turboprops but can rule out the largest aircraft.",
    body: [
      "Private jet charter to Udaipur lands at Maharana Pratap Airport (UDR), north-east of the city. Its runway is about 7,500 ft, shorter than at the metro airports. Business jets and turboprops use it, but the largest aircraft may be limited or ruled out, which matters for big wedding groups.",
      "Udaipur is one of India’s best-known wedding destinations. Guests often arrive on the same day from several cities, so airport parking and slots can run short in the season. Plan the aircraft and the arrival times together.",
      "Delhi and Mumbai are both a little over 1 hour away by business jet. For groups too big for one jet, two smaller aircraft can be simpler than one large one at this airport.",
    ],
    charterNotes: [
      "Airport: Maharana Pratap (UDR), runway about 7,500 ft",
      "Aircraft size: business jets and turboprops fit; the largest aircraft may not",
      "Wedding season: parking and slots fill up, so plan arrivals together",
      "From Delhi or Mumbai: a little over 1 hour by business jet",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question: "Can a large jet land in Udaipur?",
        answer:
          "Business jets and turboprops use Udaipur’s 7,500 ft runway, but the largest aircraft may be limited or ruled out, so the operator confirms the aircraft for your load.",
      },
      {
        question: "How long is a private jet flight from Delhi to Udaipur?",
        answer:
          "About 1 hour by business jet, including taxi, climb and descent, for a straight-line distance of about 540 km.",
      },
      {
        question: "How do I fly wedding guests to Udaipur by charter?",
        answer:
          "Plan the aircraft and arrival times together, and consider two smaller aircraft instead of one large one, because the runway and parking are limited in the season.",
      },
    ],
    related: [
      {
        label: "Delhi to Udaipur",
        href: "/routes/delhi-to-udaipur",
        description: "Distance, time and aircraft",
      },
      {
        label: "Mumbai to Udaipur",
        href: "/routes/mumbai-to-udaipur",
        description: "Distance, time and aircraft",
      },
      {
        label: "Wedding Helicopter",
        href: "/helicopter-charter/wedding-helicopter",
        description: "Arrivals and guest transfers",
      },
    ],
    canonical: "/destinations/udaipur",
  },
  {
    slug: "dehradun",
    city: "Dehradun",
    matchCity: "Dehradun",
    title: "Private Jet & Helicopter Charter in Dehradun",
    summary:
      "Charter to Dehradun lands at Jolly Grant Airport, the gateway to Rishikesh, Mussoorie and the Char Dham; helicopters fly on to places with no runway.",
    body: [
      "Charter to Dehradun lands at Jolly Grant Airport (DED), between Dehradun and Rishikesh. Its runway is about 7,000 ft, which suits business jets and turboprops.",
      "For most visitors Dehradun is a gateway, not the destination. Mussoorie, Rishikesh and the Garhwal hills are a short drive or a helicopter hop away. For the Char Dham and other high sites, a helicopter continues from the valley, because there is no runway where you are going.",
      "From Delhi, Dehradun is only about 210 km in a straight line. A helicopter can fly the whole way from Delhi, so a trip to the hills can be one aircraft instead of two.",
      "Mountain weather decides helicopter flying here. Low cloud and rain in the monsoon months can stop flights for hours or days, so leave slack in the plan.",
    ],
    charterNotes: [
      "Airport: Jolly Grant (DED), runway about 7,000 ft",
      "Gateway: to Rishikesh, Mussoorie and the Char Dham",
      "From Delhi: about 210 km, so a helicopter can fly the whole way",
      "Hills: helicopters continue to places with no runway",
      "Weather: the monsoon can stop helicopter flights, so leave slack",
    ],
    suitableCategories: ["helicopter", "private-jet", "turboprop"],
    faqs: [
      {
        question: "Can I fly from Delhi to Dehradun by helicopter?",
        answer:
          "Yes; at about 210 km, Delhi to Dehradun is well within helicopter range, and the same helicopter can continue into the hills.",
      },
      {
        question: "Which airport serves Dehradun and Rishikesh?",
        answer:
          "Jolly Grant Airport (DED), which lies between Dehradun and Rishikesh and takes business jets and turboprops.",
      },
      {
        question: "Can I charter a helicopter from Dehradun for the Char Dham?",
        answer:
          "Yes; Dehradun is the usual starting point for a private Char Dham helicopter charter, subject to weather and altitude limits at each helipad.",
      },
    ],
    related: [
      {
        label: "Delhi to Dehradun",
        href: "/routes/delhi-to-dehradun",
        description: "Distance, time and aircraft",
      },
      {
        label: "Char Dham Helicopter Charter",
        href: "/chardham",
        description: "Private helicopter to the dhams",
      },
      {
        label: "Kedarnath Helicopter Charter",
        href: "/chardham/kedarnath-helicopter",
        description: "Private helicopter to Kedarnath",
      },
    ],
    canonical: "/destinations/dehradun",
  },
  {
    slug: "pune",
    city: "Pune",
    matchCity: "Pune",
    icaos: ["VAPO"],
    title: "Private Jet & Helicopter Charter in Pune",
    summary:
      "Private jet charter in Pune uses an airport shared with an Air Force station, so slots and access rules shape your timing. Mumbai is about 124 km away.",
    body: [
      "Private jet charter in Pune works a little differently from most cities. Pune Airport shares its runway with an Air Force station, so civil flights fit around military operations. Slot times (the take-off and landing times you are given) and access for passengers and vehicles follow those rules, and our desk plans around them.",
      "The runway is long, about 10,000 ft in public airport data, so it takes every business jet class. What usually decides the aircraft is the trip itself: a light jet for Goa, Hyderabad or Bengaluru, a midsize or larger jet for Delhi at about 1,155 km in a straight line.",
      "Pune and Mumbai sit about 124 km apart. For some trips it is quicker to fly from Pune than to drive to Mumbai for a departure, and for others a helicopter hop to Mumbai suits the day. We check both when you ask.",
    ],
    charterNotes: [
      "Airport: shared with an Air Force station, so slots and access follow its rules",
      "Runway: long enough for all business jet classes",
      "Mumbai: about 124 km away, so compare the drive with a helicopter",
      "Popular trips: Goa, Bengaluru, Hyderabad and Delhi",
      "Timing: give us your preferred time early so the slot can be requested",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question: "Can I charter a private jet from Pune?",
        answer:
          "Yes. Private jets operate from Pune Airport, which shares its runway with an Air Force station, so departure slots and passenger access follow its rules and are arranged in advance.",
      },
      {
        question:
          "Is it better to fly from Pune or drive to Mumbai for a charter?",
        answer:
          "It depends on your destination and timing. Flying straight from Pune saves the roughly 124 km drive, but Mumbai has more aircraft based nearby. We compare both and tell you which works better for your trip.",
      },
      {
        question: "Which private jet suits Pune to Delhi?",
        answer:
          "Delhi is about 1,155 km from Pune in a straight line. A midsize jet covers it comfortably nonstop; a light jet can work for a small group with light baggage.",
      },
    ],
    related: [
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "Corporate Charter",
        href: "/services/corporate-charter",
        description: "Executive teams and multi-city days",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
      {
        label: "Charter Aircraft",
        href: "/aircraft",
        description: "Seats, range and speed by type",
      },
    ],
    canonical: "/destinations/pune",
  },
  {
    slug: "chandigarh",
    city: "Chandigarh",
    matchCity: "Chandigarh",
    icaos: ["VICG"],
    title: "Jet & Helicopter Charter in Chandigarh",
    summary:
      "Chandigarh is the runway gateway to Shimla, Kasauli and the Himachal hills, about 237 km from Delhi. Jets land here; helicopters carry on into the mountains.",
    body: [
      "Private jet and helicopter charter in Chandigarh is mostly about one thing: getting to the hills quickly. Chandigarh has a long runway, over 12,000 ft in public airport data, so any business jet can land. From there, the hills of Himachal are a short helicopter flight away.",
      "That makes Chandigarh a natural two-leg trip. You fly by jet from Delhi, Mumbai or Bengaluru, then switch to a helicopter for Shimla, Kasauli or further into Himachal, where runways are short or absent. Our desk times the two legs together so you are not left waiting on the ground.",
      "For business, Chandigarh is about 237 km from Delhi in a straight line. That is short enough for a same-day return by turboprop or light jet, and short enough that a helicopter can be the better choice if you need to land near a particular site.",
    ],
    charterNotes: [
      "Runway: long, so every business jet class can land",
      "Hill trips: usually a jet to Chandigarh, then a helicopter onwards",
      "Delhi: about 237 km, so same-day returns are easy",
      "Weather: hill legs depend on visibility, so build in a buffer",
      "Weddings and events: helicopter transfers to venues nearby",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question: "Can I fly a private jet to Chandigarh?",
        answer:
          "Yes. Chandigarh Airport has a long runway that takes every business jet class, which is why it is used as the jet gateway for trips into Himachal Pradesh.",
      },
      {
        question: "How do I get from Chandigarh to Shimla by helicopter?",
        answer:
          "Book a helicopter charter from Chandigarh. Shimla is a short flight, and the helicopter can land at Shimla Airport or an approved helipad, weather permitting. Hill flights need daylight and good visibility.",
      },
      {
        question: "Is a helicopter or a jet better for Delhi to Chandigarh?",
        answer:
          "For the airport-to-airport trip, a light jet or turboprop is usually simplest. If you need to land close to a factory, venue or estate, a helicopter can save the drive at the far end.",
      },
    ],
    related: [
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "How helicopter hire works",
      },
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "Wedding Helicopter",
        href: "/helicopter-charter/wedding-helicopter",
        description: "Arrivals, flower drops and guest transfers",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/destinations/chandigarh",
  },
  {
    slug: "lucknow",
    city: "Lucknow",
    matchCity: "Lucknow",
    icaos: ["VILK"],
    title: "Jet & Helicopter Charter in Lucknow",
    summary:
      "Private jet charter in Lucknow uses an international airport about 424 km from Delhi. Same-day returns and helicopter hops across Uttar Pradesh are common.",
    body: [
      "Private jet charter in Lucknow is practical for both business and family trips. The international airport has a runway of about 9,000 ft in public airport data, which suits every common business jet. Delhi is about 424 km away in a straight line, close enough for a same-day return.",
      "Helicopters make sense in Uttar Pradesh when the destination has no nearby airport. Weddings in smaller towns, site visits and pilgrimage trips are typical. The helicopter can land at an approved helipad or suitable open ground, once the landing site and permissions are confirmed.",
      "For longer trips, such as Mumbai or Bengaluru, a midsize jet usually makes the most sense. Our desk matches the aircraft to the distance, your group and the baggage you are bringing.",
    ],
    charterNotes: [
      "Airport: international, with a runway for all business jet classes",
      "Delhi: about 424 km, so same-day returns are practical",
      "Helicopters: useful for towns and sites without an airport",
      "Weddings: helicopter arrivals need venue and district permissions",
      "Longer trips: a midsize jet suits Mumbai or Bengaluru",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question: "Can I book a private jet from Lucknow to Delhi?",
        answer:
          "Yes. The trip is about 424 km in a straight line, an easy hop for a light jet or turboprop, and same-day returns are common for business travel.",
      },
      {
        question: "Can a helicopter land at a wedding venue near Lucknow?",
        answer:
          "Often yes, at an approved helipad or suitable open ground. The venue, the local district authority and the operator all have to clear the landing site first, so start the request early.",
      },
      {
        question: "Which aircraft suits Lucknow to Mumbai?",
        answer:
          "Mumbai is about 1,184 km from Lucknow. A midsize jet flies it nonstop in comfort, and a light jet can work for a small group with limited baggage.",
      },
    ],
    related: [
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "Wedding Helicopter",
        href: "/helicopter-charter/wedding-helicopter",
        description: "Arrivals, flower drops and guest transfers",
      },
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "How helicopter hire works",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/destinations/lucknow",
  },
  {
    slug: "indore",
    city: "Indore",
    matchCity: "Indore",
    icaos: ["VAID"],
    title: "Jet & Helicopter Charter in Indore",
    summary:
      "Private jet charter in Indore uses a 9,000 ft runway. Mumbai is around 506 km away, and Ujjain and Omkareshwar are short helicopter trips.",
    body: [
      "Private jet charter in Indore covers two kinds of trips. The first is business travel to Mumbai, Delhi or Bengaluru. Mumbai is about 506 km away in a straight line, so a light jet or turboprop handles it easily, often as a same-day return.",
      "The second is pilgrimage. Ujjain and Omkareshwar are close to Indore, and a helicopter can turn a long road day into a short flight, landing at an approved helipad near the temple town. Darshan timings and helipad permissions both matter, so our desk plans the day around them.",
      "Indore Airport has a runway of about 9,000 ft in public airport data, long enough for every common business jet. For larger groups, such as wedding guests, the desk can look at bigger aircraft too.",
    ],
    charterNotes: [
      "Runway: about 9,000 ft, so all common business jets can use it",
      "Mumbai: about 506 km, an easy same-day trip",
      "Pilgrimage: Ujjain and Omkareshwar are short helicopter flights",
      "Helipads: landing sites near temples need approval in advance",
      "Groups: larger aircraft can be arranged for weddings and events",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question: "Can I take a helicopter from Indore to Ujjain?",
        answer:
          "Yes. Ujjain is a short helicopter flight from Indore. The helicopter lands at an approved helipad, so the landing site and your darshan timing are confirmed when we plan the trip.",
      },
      {
        question: "Is private jet charter available in Indore?",
        answer:
          "Yes. Indore Airport has a runway long enough for all common business jets, and trips to Mumbai, Delhi and Bengaluru are the most frequent.",
      },
      {
        question: "How long is a private jet from Indore to Mumbai?",
        answer:
          "Mumbai is about 506 km from Indore in a straight line, roughly an hour in the air by light jet, plus taxi and climb time.",
      },
    ],
    related: [
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "How helicopter hire works",
      },
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
      {
        label: "Charter Aircraft",
        href: "/aircraft",
        description: "Seats, range and speed by type",
      },
    ],
    canonical: "/destinations/indore",
  },
  {
    slug: "kochi",
    city: "Kochi",
    matchCity: "Kochi",
    icaos: ["VOCI"],
    title: "Private Jet & Helicopter Charter in Kochi",
    summary:
      "Private jet charter in Kochi uses Cochin International Airport, with an 11,000 ft runway. Bengaluru is 367 km away; helicopters reach Munnar.",
    body: [
      "Private jet charter in Kochi starts at Cochin International Airport, one of the busiest in South India. Its runway is over 11,000 ft in public airport data, so every business jet class can use it, including large jets for international trips.",
      "For leisure, Kochi is the arrival point for much of Kerala. A helicopter can save hours on the hill road to Munnar or on transfers along the coast, landing at an approved helipad near your resort, weather permitting. During the monsoon, hill flights depend heavily on visibility.",
      "For business, Bengaluru is about 367 km away and Chennai a little further. Both are short hops by light jet or turboprop, and same-day returns are practical.",
    ],
    charterNotes: [
      "Airport: international, with a long runway for all jet classes",
      "Kerala leisure: helicopters to Munnar and coastal resorts",
      "Monsoon: hill flights depend on visibility, so keep a buffer",
      "Bengaluru: about 367 km, a short hop by light jet",
      "International: large jets can fly to the Gulf and beyond",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question: "Can I fly a helicopter from Kochi to Munnar?",
        answer:
          "Often yes, to an approved helipad near Munnar. Hill flights in Kerala depend on weather and visibility, especially in the monsoon, so the desk confirms the landing site and keeps a road back-up in mind.",
      },
      {
        question: "Which airport does private jet charter in Kochi use?",
        answer:
          "Cochin International Airport. It has a long runway and full handling, so every business jet class can operate from it.",
      },
      {
        question: "Is private jet charter from Kochi to Bengaluru worth it?",
        answer:
          "For a group, often yes. Bengaluru is about 367 km away, so a light jet or turboprop makes it a short flight with no airline schedule to fit around.",
      },
    ],
    related: [
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "How helicopter hire works",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
      {
        label: "Empty Legs",
        href: "/empty-leg-charter",
        description: "One-way legs when your dates can move",
      },
    ],
    canonical: "/destinations/kochi",
  },
  {
    slug: "bhubaneswar",
    city: "Bhubaneswar",
    matchCity: "Bhubaneswar",
    icaos: ["VEBS"],
    title: "Private Jet Charter in Bhubaneswar",
    summary:
      "Private jet charter in Bhubaneswar uses an international airport with a runway of about 9,000 ft. Puri and Konark are short helicopter flights away.",
    body: [
      "Private jet charter in Bhubaneswar suits business and family travel across eastern India. The international airport has a runway of about 9,000 ft in public airport data, so every common business jet can land.",
      "Puri and Konark are close by. A helicopter can make a temple visit or a beach stay part of the same day, landing at an approved helipad. Coastal weather and the cyclone season can affect flying, so our desk checks conditions before confirming.",
      "Kolkata is a short hop to the north, while Delhi is about 1,277 km away and better suited to a midsize jet. The desk matches the aircraft to the distance and your group.",
    ],
    charterNotes: [
      "Runway: about 9,000 ft, suitable for all common business jets",
      "Puri and Konark: short helicopter flights",
      "Weather: coastal storms can affect timing, so keep flexibility",
      "Delhi: about 1,277 km, a midsize jet suits it best",
      "Kolkata: a short hop for business trips",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question: "Can I take a helicopter from Bhubaneswar to Puri?",
        answer:
          "Yes. Puri is a short helicopter flight from Bhubaneswar, landing at an approved helipad. Weather on the coast matters, so the desk confirms conditions close to the day.",
      },
      {
        question: "Which private jet suits Bhubaneswar to Delhi?",
        answer:
          "Delhi is about 1,277 km away in a straight line. A midsize jet flies it nonstop in comfort; a light jet can work for a small group with light baggage.",
      },
      {
        question: "Is private jet charter available in Bhubaneswar?",
        answer:
          "Yes. Biju Patnaik International Airport takes all common business jets, with handling for private flights.",
      },
    ],
    related: [
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "How helicopter hire works",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
      {
        label: "Charter Aircraft",
        href: "/aircraft",
        description: "Seats, range and speed by type",
      },
    ],
    canonical: "/destinations/bhubaneswar",
  },
  {
    slug: "ahmedabad",
    city: "Ahmedabad",
    matchCity: "Ahmedabad",
    icaos: ["VAAH"],
    title: "Jet & Helicopter Charter in Ahmedabad",
    summary:
      "Private jet charter in Ahmedabad uses an international airport with a runway of about 11,500 ft. Mumbai is around 444 km away, an easy same-day business trip.",
    body: [
      "Private jet charter in Ahmedabad is driven largely by business. Mumbai is about 444 km away in a straight line and Delhi about 755 km, so both work as same-day returns by light or midsize jet.",
      "The international airport has a long runway, about 11,500 ft in public airport data, so it takes every business jet class, including large jets for international trips. It is a busy airport, so slot times and handling are booked ahead.",
      "Helicopters suit shorter trips around Gujarat, such as factory and site visits or travel to places without a convenient airport. The landing site and permissions are confirmed before the flight.",
    ],
    charterNotes: [
      "Runway: long, suitable for all jet classes including large jets",
      "Mumbai: about 444 km, an easy same-day return",
      "Delhi: about 755 km, a light or midsize jet",
      "Busy airport: book slots and handling early",
      "Helicopters: site visits across Gujarat",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question: "Can I charter a private jet from Ahmedabad to Mumbai?",
        answer:
          "Yes. It is about 444 km in a straight line, roughly an hour by light jet, and one of the most common business charters from Ahmedabad.",
      },
      {
        question: "Does Ahmedabad airport handle private jets?",
        answer:
          "Yes. Sardar Vallabhbhai Patel International Airport has a long runway and private flight handling. As it is busy, slots are arranged in advance.",
      },
      {
        question: "Can I use a helicopter for site visits in Gujarat?",
        answer:
          "Yes. A helicopter can land at an approved helipad or suitable open ground near the site, once the landing site and permissions are confirmed.",
      },
    ],
    related: [
      {
        label: "Corporate Charter",
        href: "/services/corporate-charter",
        description: "Executive teams and multi-city days",
      },
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "How helicopter hire works",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/destinations/ahmedabad",
  },
  {
    slug: "amritsar",
    city: "Amritsar",
    matchCity: "Amritsar",
    icaos: ["VIAR"],
    title: "Jet & Helicopter Charter in Amritsar",
    summary:
      "Private jet charter to Amritsar uses a 12,000 ft runway about 414 km from Delhi, ideal for Golden Temple visits and Punjab weddings.",
    body: [
      "Private jet charter to Amritsar is popular for two reasons: visits to the Golden Temple and weddings across Punjab. The international airport has a runway of about 12,000 ft in public airport data, so every business jet class can land.",
      "Delhi is about 414 km away in a straight line, so a day trip is practical. Fly in the morning, visit the temple and fly back the same evening. For families and larger groups, a bigger aircraft can carry everyone together.",
      "For weddings in smaller towns, a helicopter can carry the couple or guests to the venue. Landing at a private venue needs approval from the venue, the local authorities and the operator, so it pays to ask early.",
    ],
    charterNotes: [
      "Runway: long, so all jet classes can land",
      "Delhi: about 414 km, practical as a day trip",
      "Golden Temple visits: plan the day around darshan timings",
      "Weddings: helicopter arrivals need early approval",
      "Groups: larger aircraft available for families",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question: "Can I do a day trip to Amritsar by private jet?",
        answer:
          "Yes. Amritsar is about 414 km from Delhi in a straight line, so you can fly in, visit the Golden Temple and fly back the same day.",
      },
      {
        question: "Can a helicopter fly to a wedding venue in Punjab?",
        answer:
          "Often yes, if the venue has a suitable landing area and the local authorities approve it. Start the request early so permissions can be arranged.",
      },
      {
        question: "Which airport do private jets use in Amritsar?",
        answer:
          "Sri Guru Ram Dass Jee International Airport, which has a long runway and handling for private flights.",
      },
    ],
    related: [
      {
        label: "Wedding Helicopter",
        href: "/helicopter-charter/wedding-helicopter",
        description: "Arrivals, flower drops and guest transfers",
      },
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "How helicopter hire works",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/destinations/amritsar",
  },
  {
    slug: "jodhpur",
    city: "Jodhpur",
    matchCity: "Jodhpur",
    icaos: ["VIJO"],
    title: "Jet & Helicopter Charter in Jodhpur",
    summary:
      "Private jet charter to Jodhpur uses a civil enclave at a military airfield, 475 km from Delhi. Popular for palace weddings, so book slots early.",
    body: [
      "Private jet charter to Jodhpur is most often about celebrations: palace weddings, milestone birthdays and family gatherings. Jodhpur is about 475 km from Delhi in a straight line, roughly an hour and a quarter by jet.",
      "Jodhpur Airport is a civil enclave at a military airfield. That means civil flights, including charters, follow the airfield's access rules and operating hours. Wedding seasons get busy, so slots and parking for several aircraft need booking well ahead.",
      "The runway is about 9,000 ft in public airport data, long enough for every common business jet. For guests travelling from different cities, the desk can coordinate more than one aircraft to arrive on the same day.",
    ],
    charterNotes: [
      "Airport: civil enclave at a military airfield, so access rules apply",
      "Runway: about 9,000 ft, suitable for common business jets",
      "Wedding season: book slots and parking early",
      "Delhi: about 475 km, around an hour and a quarter by jet",
      "Multiple aircraft: coordinated arrivals for guests",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question: "Can I fly a private jet to Jodhpur for a wedding?",
        answer:
          "Yes. Jodhpur Airport takes common business jets. It is a civil enclave at a military airfield, so slots and access are arranged in advance, especially in wedding season.",
      },
      {
        question: "How long is a private jet from Delhi to Jodhpur?",
        answer:
          "Jodhpur is about 475 km from Delhi in a straight line, roughly an hour and a quarter by light jet including taxi and climb.",
      },
      {
        question: "Can several guests fly in on different aircraft?",
        answer:
          "Yes. The desk can arrange more than one aircraft from different cities and coordinate their arrival times and parking at Jodhpur.",
      },
    ],
    related: [
      {
        label: "Wedding Helicopter",
        href: "/helicopter-charter/wedding-helicopter",
        description: "Arrivals, flower drops and guest transfers",
      },
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "Group Charter",
        href: "/services/group-charter",
        description: "Larger aircraft for groups",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/destinations/jodhpur",
  },
  {
    slug: "jaisalmer",
    city: "Jaisalmer",
    matchCity: "Jaisalmer",
    icaos: ["VIJR"],
    title: "Jet & Helicopter Charter in Jaisalmer",
    summary:
      "Private jet charter to Jaisalmer saves a long road journey through the desert. The airport is a civil enclave at a military airfield, about 641 km from Delhi.",
    body: [
      "Private jet charter to Jaisalmer turns a long desert drive into a short flight. Jaisalmer is about 641 km from Delhi in a straight line, and the road from the nearest big cities takes most of a day.",
      "Jaisalmer Airport is a civil enclave at a military airfield near the border, so civil flights follow its access rules and operating hours. Our desk arranges slots and permissions before your trip, and confirms what can operate on your date.",
      "The runway is about 9,000 ft in public airport data, long enough for common business jets. Jaisalmer is a popular choice for desert weddings and winter stays, so the busy season fills up early.",
    ],
    charterNotes: [
      "Airport: civil enclave at a military airfield, so access rules apply",
      "Runway: about 9,000 ft, suitable for common business jets",
      "Delhi: about 641 km, saving a full day by road",
      "Season: winter weddings and stays fill slots early",
      "Planning: permissions are arranged before the trip",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question: "Can a private jet land in Jaisalmer?",
        answer:
          "Yes. Jaisalmer Airport takes common business jets. It is a civil enclave at a military airfield, so access and timing are arranged in advance.",
      },
      {
        question: "How far is Jaisalmer from Delhi by private jet?",
        answer:
          "About 641 km in a straight line, a flight of roughly an hour and a half by light jet, compared with a full day by road.",
      },
      {
        question: "Is Jaisalmer good for a destination wedding by charter?",
        answer:
          "Many families choose it for winter weddings. Book the aircraft and slots early, because the season is busy and the airfield has set operating hours.",
      },
    ],
    related: [
      {
        label: "Wedding Helicopter",
        href: "/helicopter-charter/wedding-helicopter",
        description: "Arrivals, flower drops and guest transfers",
      },
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "Group Charter",
        href: "/services/group-charter",
        description: "Larger aircraft for groups",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/destinations/jaisalmer",
  },
  {
    slug: "shimla",
    city: "Shimla",
    matchCity: "Shimla",
    icaos: ["VISM"],
    title: "Helicopter & Private Charter to Shimla",
    summary:
      "Shimla Airport sits at about 5,000 ft with a short runway, so helicopters and small turboprops are the usual way in. Delhi is about 281 km away.",
    body: [
      "Charter to Shimla is mostly by helicopter. Shimla Airport sits at about 5,000 ft above sea level, and its runway is only about 4,000 ft long in public airport data. Short and high together rule out most jets, so helicopters and small turboprops are the usual choice. Our desk confirms what can operate on your date.",
      "The most common routes are from Delhi, about 281 km away in a straight line, and from Chandigarh, which is much closer. A popular plan is a jet to Chandigarh and a helicopter on to Shimla.",
      "Mountain flying depends on daylight and visibility. Morning flights are usually the most reliable, and the desk will tell you if the weather on your date is likely to need a backup plan.",
    ],
    charterNotes: [
      "Airport: high and short, so helicopters and small turboprops",
      "Delhi: about 281 km, direct by helicopter",
      "Chandigarh: a short helicopter hop, often paired with a jet leg",
      "Weather: daylight and visibility decide the flight",
      "Mornings: usually the most reliable time to fly",
    ],
    suitableCategories: ["helicopter", "turboprop"],
    faqs: [
      {
        question: "Can a private jet land in Shimla?",
        answer:
          "Usually not. Shimla Airport is at about 5,000 ft with a runway of about 4,000 ft, which rules out most jets. Helicopters and small turboprops are the normal way to fly in.",
      },
      {
        question: "How do I fly from Delhi to Shimla by helicopter?",
        answer:
          "Book a helicopter charter from Delhi. Shimla is about 281 km away in a straight line, and the flight depends on daylight and visibility in the hills.",
      },
      {
        question: "Is it better to go via Chandigarh?",
        answer:
          "Often yes. A jet to Chandigarh followed by a short helicopter flight to Shimla can be quicker and more flexible than one long helicopter flight.",
      },
    ],
    related: [
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "How helicopter hire works",
      },
      {
        label: "Chandigarh charter",
        href: "/destinations/chandigarh",
        description: "The jet gateway to Himachal",
      },
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/destinations/shimla",
  },
  {
    slug: "manali",
    city: "Manali",
    matchCity: "Manali",
    icaos: ["VIBR"],
    title: "Helicopter & Private Charter to Manali",
    summary:
      "Kullu-Manali Airport at Bhuntar has a runway of under 4,000 ft in a narrow valley, so helicopters and small turboprops are the way to fly to Manali.",
    body: [
      "Charter to Manali lands at Kullu-Manali Airport in Bhuntar, about 50 km south of Manali by road. The runway is under 4,000 ft long in public airport data and sits in a narrow valley, so jets cannot use it. Small turboprops and helicopters are the usual way in.",
      "From Delhi, the airport is about 369 km away in a straight line. Some trips work best as a jet to Chandigarh and a helicopter onwards. Others suit a turboprop all the way, if one is available for your date.",
      "Valley weather changes quickly, and flights only operate in good visibility and daylight. In winter, snow and fog can close the airport for days, so the desk plans with a buffer and an alternative.",
    ],
    charterNotes: [
      "Airport: short runway in a narrow valley, so no jets",
      "Distance: about 50 km by road from the airport to Manali",
      "Delhi: about 369 km in a straight line",
      "Weather: daylight and good visibility only",
      "Winter: snow and fog can close the airport, so keep a buffer",
    ],
    suitableCategories: ["helicopter", "turboprop"],
    faqs: [
      {
        question: "Can I fly to Manali by private jet?",
        answer:
          "Not directly. Kullu-Manali Airport has a short runway in a narrow valley that jets cannot use. Helicopters and small turboprops fly in, or you can take a jet to Chandigarh and a helicopter onwards.",
      },
      {
        question: "Where do charter flights to Manali land?",
        answer:
          "At Kullu-Manali Airport in Bhuntar, about 50 km from Manali by road, or at an approved helipad for helicopters.",
      },
      {
        question: "Does weather affect charter flights to Manali?",
        answer:
          "Yes, a lot. Flights need daylight and good visibility, and winter snow and fog can close the airport, so it is worth keeping a day of flexibility.",
      },
    ],
    related: [
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "How helicopter hire works",
      },
      {
        label: "Chandigarh charter",
        href: "/destinations/chandigarh",
        description: "The jet gateway to Himachal",
      },
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/destinations/manali",
  },
  {
    slug: "nainital",
    city: "Nainital",
    matchCity: "Nainital",
    icaos: ["VIPT"],
    title: "Helicopter & Private Charter to Nainital",
    summary:
      "The nearest runway to Nainital is Pantnagar, about 238 km from Delhi, with a runway of about 4,500 ft. Helicopters can fly on to approved helipads in the hills.",
    body: [
      "Charter to Nainital usually means flying to Pantnagar, the nearest airport with a runway, in the plains below the hills. Pantnagar is about 238 km from Delhi in a straight line. Its runway is about 4,500 ft in public airport data, which suits turboprops and some light jets; the desk confirms what can operate.",
      "From Pantnagar, the drive up to Nainital takes a few hours on hill roads. A helicopter can cut that down, landing at an approved helipad in the area, weather permitting.",
      "Jim Corbett National Park is also within reach from Pantnagar, which makes it a popular arrival point for resort stays. Hill and forest flying depend on daylight and visibility.",
    ],
    charterNotes: [
      "Nearest runway: Pantnagar, in the plains below the hills",
      "Runway: about 4,500 ft, so turboprops and some light jets",
      "Delhi: about 238 km to Pantnagar",
      "Hill leg: a helicopter can save the road climb",
      "Corbett: also reached via Pantnagar",
    ],
    suitableCategories: ["helicopter", "turboprop", "private-jet"],
    faqs: [
      {
        question: "Which airport is nearest to Nainital?",
        answer:
          "Pantnagar Airport, in the plains below the hills. From there you drive up to Nainital or continue by helicopter to an approved helipad.",
      },
      {
        question: "Can a private jet fly to Pantnagar?",
        answer:
          "Some light jets can, as the runway is about 4,500 ft. Turboprops are a common choice. The desk confirms what can operate for your trip.",
      },
      {
        question: "Can I fly by helicopter from Delhi to Nainital?",
        answer:
          "Yes, weather permitting, to an approved helipad. Hill flights need daylight and good visibility, so morning departures are usually the most reliable.",
      },
    ],
    related: [
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "How helicopter hire works",
      },
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "Helicopter charter in Delhi",
        href: "/helicopter-charter/delhi",
        description: "Short trips from Delhi",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/destinations/nainital",
  },
  {
    slug: "agra",
    city: "Agra",
    matchCity: "Agra",
    icaos: ["VIAG"],
    title: "Private Jet & Helicopter Charter in Agra",
    summary:
      "Agra is about 177 km from Delhi, close enough for a helicopter day trip. Agra Airport is a civil enclave at an Air Force station, so access is arranged ahead.",
    body: [
      "Charter to Agra is usually a day trip from Delhi. Agra is about 177 km away in a straight line, which makes it one of the easiest helicopter flights out of the capital. A light jet or turboprop also works, but the airport transfer at each end eats into the time saved.",
      "Agra Airport is a civil enclave at an Air Force station. Civil flights, including charters, follow its access rules and operating hours. A helicopter can sometimes land at an approved helipad closer to where you are going.",
      "For events and weddings in and around Agra, a helicopter arrival is a memorable option. The landing site needs approval from the venue and the local authorities, so it is worth asking early.",
    ],
    charterNotes: [
      "Delhi: about 177 km, an easy helicopter day trip",
      "Airport: civil enclave at an Air Force station, so access rules apply",
      "Helicopters: can land at approved helipads near your destination",
      "Events: helicopter arrivals need early approval",
      "Jets: possible, but transfers at each end reduce the time saved",
    ],
    suitableCategories: ["helicopter", "turboprop", "private-jet"],
    faqs: [
      {
        question: "Can I take a helicopter from Delhi to Agra?",
        answer:
          "Yes. Agra is about 177 km from Delhi in a straight line, well within helicopter range, and makes an easy day trip.",
      },
      {
        question: "Can private jets land at Agra Airport?",
        answer:
          "Yes, with arrangements. Agra Airport is a civil enclave at an Air Force station, so slots and access are planned in advance.",
      },
      {
        question: "Is a helicopter or a jet better for Agra?",
        answer:
          "For most trips from Delhi, a helicopter. It can land closer to where you are going, and the distance is short enough that a jet saves little once airport transfers are counted.",
      },
    ],
    related: [
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "How helicopter hire works",
      },
      {
        label: "Helicopter charter in Delhi",
        href: "/helicopter-charter/delhi",
        description: "Short trips from Delhi",
      },
      {
        label: "Wedding Helicopter",
        href: "/helicopter-charter/wedding-helicopter",
        description: "Arrivals, flower drops and guest transfers",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/destinations/agra",
  },
  {
    slug: "varanasi",
    city: "Varanasi",
    matchCity: "Varanasi",
    icaos: ["VEBN"],
    title: "Jet & Helicopter Charter in Varanasi",
    summary:
      "Private jet charter to Varanasi uses a 9,000 ft runway about 667 km from Delhi, and is popular for pilgrimage and family rituals.",
    body: [
      "Private jet charter to Varanasi is often for pilgrimage and family occasions, such as rituals at the ghats. Varanasi is about 667 km from Delhi in a straight line, a flight of around an hour and a half by light jet.",
      "The international airport has a runway of about 9,000 ft in public airport data, so all common business jets can land. For larger family groups, the desk can look at bigger aircraft so everyone travels together.",
      "From Varanasi, a helicopter can reach nearby pilgrimage sites without a convenient airport, landing at an approved helipad. Timings for rituals matter, so the desk plans the flight around them.",
    ],
    charterNotes: [
      "Runway: about 9,000 ft, suitable for all common business jets",
      "Delhi: about 667 km, around an hour and a half by jet",
      "Family groups: larger aircraft can carry everyone together",
      "Pilgrimage: helicopters to nearby sites without airports",
      "Timing: flights planned around ritual timings",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question: "Can I fly a private jet from Delhi to Varanasi?",
        answer:
          "Yes. Varanasi is about 667 km from Delhi in a straight line, roughly an hour and a half by light jet including taxi and climb.",
      },
      {
        question: "Can our whole family fly together to Varanasi?",
        answer:
          "Yes. The desk can arrange a larger aircraft for a family group, depending on how many are travelling and how much baggage you have.",
      },
      {
        question: "Which airport do private jets use in Varanasi?",
        answer:
          "Lal Bahadur Shastri International Airport, which has a runway long enough for all common business jets.",
      },
    ],
    related: [
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "Group Charter",
        href: "/services/group-charter",
        description: "Larger aircraft for groups",
      },
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "How helicopter hire works",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/destinations/varanasi",
  },
  {
    slug: "guwahati",
    city: "Guwahati",
    matchCity: "Guwahati",
    icaos: ["VEGT"],
    title: "Jet & Helicopter Charter in Guwahati",
    summary:
      "Guwahati is the main gateway to Northeast India, with a runway of about 9,000 ft. Helicopters reach hill towns and sites where roads are slow.",
    body: [
      "Private jet charter in Guwahati is about reaching the Northeast quickly. Guwahati is the region's main airport, about 1,456 km from Delhi in a straight line, so a midsize or larger jet suits the trip from the north.",
      "Within the Northeast, distances on the map are short but roads through the hills are slow. A helicopter can link Guwahati with hill towns and project sites, landing at approved helipads, weather permitting.",
      "The international airport has a runway of about 9,000 ft in public airport data, so every common business jet can land. Monsoon weather is heavy in the region, so flights between June and September need extra planning.",
    ],
    charterNotes: [
      "Gateway: the main airport for Northeast India",
      "Delhi: about 1,456 km, a midsize jet suits it",
      "Helicopters: link hill towns and sites where roads are slow",
      "Monsoon: heavy rain, so plan with a buffer",
      "Runway: about 9,000 ft, suitable for common business jets",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question: "Can I charter a private jet from Delhi to Guwahati?",
        answer:
          "Yes. Guwahati is about 1,456 km from Delhi in a straight line. A midsize jet flies it nonstop in comfort.",
      },
      {
        question:
          "Can a helicopter fly from Guwahati to hill towns in the Northeast?",
        answer:
          "Yes, to approved helipads, weather permitting. Hill flying needs daylight and good visibility, and the monsoon can cause delays.",
      },
      {
        question: "When is the best time to fly to the Northeast?",
        answer:
          "The months outside the monsoon, from about October to May, are usually the most reliable for flying in the region.",
      },
    ],
    related: [
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "How helicopter hire works",
      },
      {
        label: "Air Ambulance",
        href: "/services/air-ambulance",
        description: "Patient transfers by air",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/destinations/guwahati",
  },
  {
    slug: "nagpur",
    city: "Nagpur",
    matchCity: "Nagpur",
    icaos: ["VANP"],
    title: "Jet & Helicopter Charter in Nagpur",
    summary:
      "Nagpur sits close to the centre of India, so Delhi, Mumbai and Bengaluru are all under 900 km away. Its runway is about 10,500 ft long.",
    body: [
      "Private jet charter in Nagpur benefits from geography. Nagpur sits close to the centre of India, so Mumbai (about 683 km), Delhi (about 853 km) and Bengaluru (about 889 km) are all similar distances away. A light or midsize jet handles each of them.",
      "The international airport has a runway of about 10,500 ft in public airport data, so every business jet class can land. That central position also makes Nagpur a useful stop on multi-city business trips.",
      "Helicopters suit shorter trips across Vidarbha, such as tiger reserve stays and site visits. The landing site and permissions are confirmed before the flight.",
    ],
    charterNotes: [
      "Central location: Delhi, Mumbai and Bengaluru all under 900 km",
      "Runway: about 10,500 ft, suitable for all jet classes",
      "Multi-city trips: a natural stop in the middle of India",
      "Helicopters: tiger reserves and site visits nearby",
      "Same-day returns: practical to Mumbai",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question: "Can I charter a private jet from Nagpur to Mumbai?",
        answer:
          "Yes. Mumbai is about 683 km from Nagpur in a straight line, about an hour and a half by light jet.",
      },
      {
        question: "Is Nagpur good for multi-city charter trips?",
        answer:
          "Yes. Its central position puts Delhi, Mumbai and Bengaluru at similar distances, which makes it a practical stop on a multi-city day.",
      },
      {
        question: "Can a helicopter fly to a tiger reserve near Nagpur?",
        answer:
          "Often yes, to an approved helipad near the resort. The landing site and permissions are confirmed before the flight.",
      },
    ],
    related: [
      {
        label: "Corporate Charter",
        href: "/services/corporate-charter",
        description: "Executive teams and multi-city days",
      },
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "How helicopter hire works",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/destinations/nagpur",
  },
  {
    slug: "coimbatore",
    city: "Coimbatore",
    matchCity: "Coimbatore",
    icaos: ["VOCB"],
    title: "Jet & Helicopter Charter in Coimbatore",
    summary:
      "Coimbatore is about 252 km from Bengaluru and the airport closest to Ooty and Coonoor. Its runway is about 8,500 ft, suitable for common business jets.",
    body: [
      "Private jet charter in Coimbatore serves business and the Nilgiris. Bengaluru is about 252 km away in a straight line, a short hop by turboprop or light jet. Chennai and Kochi are also close.",
      "Coimbatore is the closest airport to Ooty and Coonoor. The road up into the hills is slow, and a helicopter can save much of the climb, landing at an approved helipad, weather permitting.",
      "The international airport has a runway of about 8,500 ft in public airport data, long enough for common business jets. Hill weather in the Nilgiris changes quickly, so morning flights are usually the most reliable.",
    ],
    charterNotes: [
      "Runway: about 8,500 ft, suitable for common business jets",
      "Bengaluru: about 252 km, a short hop",
      "Nilgiris: the closest airport to Ooty and Coonoor",
      "Hill leg: helicopters can save the slow road climb",
      "Weather: mornings are usually the most reliable",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question: "Which airport is closest to Ooty for a charter?",
        answer:
          "Coimbatore International Airport. From there you can drive up into the Nilgiris or take a helicopter to an approved helipad, weather permitting.",
      },
      {
        question: "Can I fly a private jet from Bengaluru to Coimbatore?",
        answer:
          "Yes. It is about 252 km in a straight line, a short flight by turboprop or light jet.",
      },
      {
        question: "Can a helicopter fly to Ooty?",
        answer:
          "Often yes, to an approved helipad in the area. Hill flights depend on daylight and visibility, so mornings are usually best.",
      },
    ],
    related: [
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "How helicopter hire works",
      },
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
      {
        label: "Charter Aircraft",
        href: "/aircraft",
        description: "Seats, range and speed by type",
      },
    ],
    canonical: "/destinations/coimbatore",
  },
  {
    slug: "thiruvananthapuram",
    city: "Thiruvananthapuram",
    matchCity: "Thiruvananthapuram",
    icaos: ["VOTV"],
    title: "Private Jet Charter in Thiruvananthapuram",
    summary:
      "Private jet charter in Thiruvananthapuram uses an international airport with a runway over 11,000 ft, close to Kovalam and Varkala on the Kerala coast.",
    body: [
      "Private jet charter in Thiruvananthapuram serves the southern tip of Kerala. The international airport sits close to the coast, near the beaches of Kovalam and Varkala, which makes it a popular arrival point for resort stays.",
      "The runway is over 11,000 ft in public airport data, so every business jet class can land, including large jets for international trips to the Gulf. Bengaluru is about 531 km away and Kochi a short hop up the coast.",
      "A helicopter can link the city with resorts along the coast or in the hills, landing at an approved helipad. Monsoon weather affects flying, so the desk plans with a buffer between June and September.",
    ],
    charterNotes: [
      "Runway: long, suitable for all jet classes",
      "Coast: close to Kovalam and Varkala",
      "Bengaluru: about 531 km, a light jet trip",
      "International: large jets can fly to the Gulf",
      "Monsoon: plan with a buffer from June to September",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question: "Can I charter a private jet to Thiruvananthapuram?",
        answer:
          "Yes. Thiruvananthapuram International Airport has a long runway and takes every business jet class.",
      },
      {
        question: "Is Thiruvananthapuram the best airport for Kovalam?",
        answer:
          "For most trips, yes. It is the closest major airport to Kovalam and Varkala.",
      },
      {
        question:
          "Can I fly internationally from Thiruvananthapuram by private jet?",
        answer:
          "Yes. Large business jets can fly from Thiruvananthapuram to the Gulf and beyond, subject to permits and customs clearance.",
      },
    ],
    related: [
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "Empty Legs",
        href: "/empty-leg-charter",
        description: "One-way legs when your dates can move",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
      {
        label: "Charter Aircraft",
        href: "/aircraft",
        description: "Seats, range and speed by type",
      },
    ],
    canonical: "/destinations/thiruvananthapuram",
  },
  {
    slug: "surat",
    city: "Surat",
    matchCity: "Surat",
    icaos: ["VASU"],
    title: "Private Jet & Helicopter Charter in Surat",
    summary:
      "Private jet charter in Surat uses an international airport about 226 km from Mumbai, with a runway of about 9,500 ft. Short business hops are the main use.",
    body: [
      "Private jet charter in Surat is mostly about business. Mumbai is about 226 km away in a straight line, which makes it a short hop by turboprop or light jet, and same-day returns are common.",
      "The international airport has a runway of about 9,500 ft in public airport data, long enough for all common business jets. Delhi is about 936 km away, better suited to a midsize jet.",
      "Helicopters suit shorter trips across south Gujarat, such as site visits and weddings, landing at an approved helipad or suitable open ground once permissions are confirmed.",
    ],
    charterNotes: [
      "Mumbai: about 226 km, a short business hop",
      "Runway: about 9,500 ft, suitable for common business jets",
      "Delhi: about 936 km, a midsize jet suits it",
      "Helicopters: site visits and weddings in south Gujarat",
      "Same-day returns: practical to Mumbai",
    ],
    suitableCategories: ["private-jet", "turboprop", "helicopter"],
    faqs: [
      {
        question: "Can I charter a private jet from Surat to Mumbai?",
        answer:
          "Yes. Mumbai is about 226 km from Surat in a straight line, a short hop by turboprop or light jet.",
      },
      {
        question: "Does Surat airport take private jets?",
        answer:
          "Yes. Surat International Airport has a runway long enough for all common business jets.",
      },
      {
        question: "Which aircraft suits Surat to Delhi?",
        answer:
          "Delhi is about 936 km from Surat. A midsize jet flies it comfortably nonstop; a light jet can work for a small group.",
      },
    ],
    related: [
      {
        label: "Corporate Charter",
        href: "/services/corporate-charter",
        description: "Executive teams and multi-city days",
      },
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "How helicopter hire works",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/destinations/surat",
  },
];

export function destinationBySlug(slug: string): DestinationPage | undefined {
  return DESTINATION_PAGES.find((d) => d.slug === slug);
}

/** Facilities recorded for a city, straight from the sourced airport dataset. */
export function aerodromesFor(page: DestinationPage): readonly AirportRecord[] {
  if (page.icaos)
    return AIRPORTS.filter((a) => a.icao && page.icaos?.includes(a.icao));
  return aerodromesForCity(page.matchCity);
}

export function aerodromesForCity(city: string): readonly AirportRecord[] {
  const needle = city.toLowerCase();
  return AIRPORTS.filter((a) => a.city.toLowerCase().includes(needle));
}

export { AIRPORT_SOURCE };
