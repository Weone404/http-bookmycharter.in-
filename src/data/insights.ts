import type { Insight } from "@/types/insight";

/**
 * The knowledge hub.
 *
 * Every article here exists to answer a question people actually ask before
 * chartering, and every one links to the commercial page it supports. An
 * article that links nowhere is a dead end and does not ship.
 *
 * Guides are credited to the Book My Charter team (the organisation), never
 * to an invented person. A paragraph starting with "## " renders as a
 * question-style section heading.
 */
export const INSIGHTS: readonly Insight[] = [
  {
    slug: "how-private-jet-charter-pricing-works-in-india",
    category: "pricing",
    title: "Private Jet Charter Pricing in India",
    summary:
      "Private jet charter pricing in India is the hourly rate times billed hours, plus positioning, airport fees, crew duty, waiting time and taxes.",
    published: "2026-09-17",
    body: [
      "Private jet charter is priced for the whole aircraft, not per seat. That one fact explains most first-quote surprises. A one-way trip is not half a return. An empty aircraft still costs money to move. And two extra passengers barely change the price.",
      "The base of any quote is the aircraft’s hourly rate times its block time (engine start to engine stop). It is not the published flight time between two cities. Block time includes taxi, holding and the real route flown. So a 55-minute flight is rarely billed as 55 minutes.",
      "Positioning (flying the aircraft to your city) most often explains a gap between two quotes. Every aircraft has a base. If it is not at your departure airport, the flight that brings it is part of your trip. If you are not flying back, the flight that takes it home usually is too.",
      "So a quote from an operator whose aircraft is already near you can be much cheaper. The other operator may be flying the exact same aircraft type across the country.",
      "Airport charges come next: landing, parking and ground handling. Each airport sets its own, and they vary widely. A metro airport with full handling costs much more than a regional airport. An overnight stop adds parking.",
      "Crew duty is a legal limit, not a sales choice. Crews may only work a set number of hours. If your day runs longer, you need a second crew flown in to meet the aircraft, or an overnight stop with a hotel. Both add to the price, and neither can be negotiated away.",
      "Ground waiting is charged because an aircraft waiting for you cannot fly anyone else. On a site visit or an event, waiting can be the largest single line. A four-hour hold is four hours of the aircraft’s day.",
      "Taxes and statutory charges are added on top and depend on the type of flight. International flights also add permits, clearances and handling that domestic trips do not need.",
      "Two quotes can only be compared when both list what they include. A lower hourly rate without positioning is not a better price. It is an incomplete one. Ask each operator to show the same items. That is the fastest way to see which is really cheaper.",
    ],
    supports: [
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "Every part of a charter quote",
      },
      {
        label: "Private Jet Charter",
        href: "/private-charter/private-jet-charter",
        description: "Choosing the cabin class",
      },
      {
        label: "Empty Legs",
        href: "/empty-leg-charter",
        description: "When positioning works in your favour",
      },
    ],
    canonical: "/insights/how-private-jet-charter-pricing-works-in-india",
  },
  {
    slug: "what-is-an-empty-leg-flight",
    category: "charter-guide",
    title: "What Is an Empty Leg Flight?",
    summary:
      "An empty leg flight is a charter aircraft flying without passengers to reach its next client or return to base, which an operator may sell for less.",
    published: "2026-09-17",
    body: [
      "An empty leg is a one-way repositioning flight with no passengers on board. Every charter can create one. Say an aircraft based in Delhi is booked from Mumbai to Bengaluru. First it must fly Delhi to Mumbai empty. Afterwards it must fly Bengaluru to Delhi empty.",
      "Those two flights are the empty legs. The operator pays for them whether anyone is on board or not.",
      "That is why empty legs can be sold cheaply. The aircraft, the crew and the fuel are already paid for. A passenger on that flight is extra income against a cost the operator has already accepted. It is not a shop-style discount. It is simply how an unavoidable flight is paid for.",
      "The catch is that someone else’s trip sets the empty leg. Its route, its date and often its departure time are fixed by the charter that created it. You fit yourself to an existing flight instead of booking your own. That is the opposite of what charter normally offers.",
      "Empty legs can also change. If the original charter moves, changes route or cancels, the empty leg moves, changes or disappears too. An empty leg is firm only once the operator confirms it. The closer to departure, the firmer it gets. If you need certainty weeks ahead, an empty leg is the wrong choice.",
      "Empty legs suit flexible travellers who have a direction, not a deadline. For example, someone who would like to be in Goa this week, can leave at a day’s notice, and can live with the trip not happening. For a board meeting on Thursday morning, book a regular charter.",
      "An empty leg is not a lower class of service. It is the same aircraft with the same crew that would have flown the paid flight. The only differences are which way it is going and who pays for it.",
    ],
    supports: [
      {
        label: "Empty Leg Charter",
        href: "/empty-leg-charter",
        description: "How empty leg availability works",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "Why positioning costs what it does",
      },
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "When you need a flight on your own schedule",
      },
    ],
    canonical: "/insights/what-is-an-empty-leg-flight",
  },
  {
    slug: "private-jet-vs-commercial-flight",
    category: "charter-guide",
    title: "Private Jet or Commercial Flight?",
    summary:
      "A private jet is not much faster in the air than a commercial flight, but the trip is often far shorter: no connections, early check-in or distant hubs.",
    published: "2026-09-17",
    body: [
      "A private jet saves time on the ground, not in the air. The cruise speed of a business jet and an airliner is similar, and on some routes the airliner is faster. The time you save comes from how the journey is built.",
      "Take a trip from Delhi to a district town with no direct flight. By airline: drive to the airport, arrive two hours early, fly to a hub, wait, take a second flight to the nearest airport, then drive three hours by road. That is a full day, and often a night in a hotel.",
      "By charter: a shorter drive to a general aviation terminal (for private flights), a short wait, one flight to a nearer airfield, and a much shorter drive. The flying time may be similar. The day is not.",
      "On a busy route the answer flips. Delhi to Mumbai has many daily flights. A commercial ticket, especially for one person, is much cheaper. The time saved is an hour or two, not a day.",
      "The cost comparison depends on how many people travel. Charter is priced per aircraft, not per seat. Six premium tickets, six airport transfers and a hotel night caused by a bad connection add up to far more than one economy fare. Compare the full cost of the airline journey, including the working days it uses up.",
      "Time is not the only reason. On a charter, you can talk freely in a private cabin. You can move the departure time when a meeting runs late. And you can reach airports that airlines do not serve. Whether that is worth the extra cost depends on the trip.",
      "The simple rule: for one person on a busy route, fly commercial. For a group going somewhere hard to reach, or a day that cannot work any other way, charter often wins once you count the full cost, not just the fare.",
    ],
    supports: [
      {
        label: "Private Jet Charter",
        href: "/private-charter/private-jet-charter",
        description: "How private jet charter works",
      },
      {
        label: "Corporate Charter",
        href: "/services/corporate-charter",
        description: "The business case in detail",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What a trip really costs",
      },
    ],
    canonical: "/insights/private-jet-vs-commercial-flight",
  },
  {
    slug: "helicopter-vs-private-jet",
    category: "helicopter-guide",
    title: "Helicopter or Private Jet: Which to Book?",
    summary:
      "Choose a helicopter or private jet by destination: a helicopter for short trips to places with no runway, a jet for longer trips between runways.",
    published: "2026-09-17",
    body: [
      "Your destination usually decides between a helicopter and a private jet, not your preference. The two aircraft solve different problems and are rarely true alternatives.",
      "A helicopter cuts out the road journey. It lands at a site, not an airport: a plant, a venue, a hill town or a ridge. That makes it the only choice where there is no runway, and poor value where there is one. Over long distances it is slower than a jet, and its range is a fraction of a jet’s.",
      "A jet needs a runway at both ends. That often means a drive at one or both ends. In return you get speed over distance, flight above most weather, and a cabin where you can work or rest.",
      "On a flight shorter than about an hour, most of the jet’s speed advantage is lost in the climb and descent.",
      "Often the two are used together, not compared. A jet flies the long leg between cities. A helicopter flies the last leg to a site no aeroplane can reach. This is common for site visits in difficult terrain, and it is planned as one trip, not two bookings.",
      "Cost works differently too. Helicopter trips are often driven by ground waiting time, not flying time. A helicopter held at a site for a ceremony or meeting is booked for the whole period. Jet charters are driven by block hours and positioning. So comparing hourly rates across the two tells you very little about a real trip’s cost.",
      "A quick test: if your destination has a runway and a good road, start with an aeroplane. If it has neither, start with a helicopter. If it has one but not the other, the answer is usually both.",
    ],
    supports: [
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "How helicopter charter works",
      },
      {
        label: "Private Jet Charter",
        href: "/private-charter/private-jet-charter",
        description: "When distance is the problem",
      },
      {
        label: "Helicopters for Charter",
        href: "/aircraft/helicopters",
        description: "Helicopter types and terrain",
      },
    ],
    canonical: "/insights/helicopter-vs-private-jet",
  },
  {
    slug: "how-aircraft-positioning-affects-charter-pricing",
    category: "pricing",
    title: "How Positioning Affects Charter Cost",
    summary:
      "Aircraft positioning is flying the aircraft to your city and back to base, and it is the most common reason two charter quotes for one trip differ.",
    published: "2026-09-17",
    body: [
      "Aircraft positioning adds the cost of getting the aircraft to you, and often back again. Unlike an airline, a charter operator does not run a network of linked flights. A charter aircraft sits at its base until someone books it. Then it has to fly to the passenger.",
      "Say you fly Mumbai to Goa and the aircraft is already in Mumbai. You pay for Mumbai to Goa, plus whatever it takes to get the aircraft home. If the same aircraft type is based in Delhi, you also pay for an empty Delhi to Mumbai flight before your trip starts. The aircraft is the same. The price is not.",
      "This is why a one-way charter is not half the price of a return. On a return, the aircraft carries you both ways. On a one-way, it flies out with you and back empty. That empty return usually appears in your quote.",
      "It is also why being flexible about the airport can pay. A second airport thirty minutes further by road may have a suitable aircraft already there. The positioning you save can be worth more than the extra drive, sometimes by a lot.",
      "Positioning also creates empty legs. When an aircraft has to reposition anyway, the operator would rather sell that flight than fly it empty. That is why empty leg prices look oddly low. The flight was going to happen either way.",
      "Two simple steps help. Ask where the aircraft is based. Then ask whether the quote includes positioning both ways. A quote without positioning is not cheaper than one with it. It just covers less of the trip.",
    ],
    supports: [
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "Every part of a charter quote",
      },
      {
        label: "Empty Legs",
        href: "/empty-leg-charter",
        description: "Positioning that works in your favour",
      },
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How a charter is planned",
      },
    ],
    canonical: "/insights/how-aircraft-positioning-affects-charter-pricing",
  },
  {
    slug: "how-to-choose-an-aircraft-for-a-charter",
    category: "aircraft-guide",
    title: "How to Choose a Charter Aircraft",
    summary:
      "To choose a charter aircraft, check the airfield first, then flight length, then passengers and baggage, then comfort. The first three rule options out.",
    published: "2026-09-17",
    body: [
      "Choose a charter aircraft by starting with the trip, not the aircraft. Most people do it the other way round. Starting with the trip is faster and cheaper, because limits make most of the decision for you.",
      "Start with the airfield at both ends. Runway length, surface, landing aids and opening hours rule aircraft in or out before anything else. A short regional runway may rule out every jet in the class you wanted. No budget changes that.",
      "Next, the flight length. On flights under roughly an hour, a turboprop often arrives within minutes of a jet for much less money. That is because a jet spends most of a short flight climbing and descending. On flights over about two hours, the jet’s speed saves real hours.",
      "Then the load. Count passengers and be honest about baggage. In light aircraft, space runs out before weight does. Six people with golf bags or camera kit need a different aircraft from six people with briefcases.",
      "In helicopters, passenger weight and air temperature matter more than most people expect, especially at altitude.",
      "Only now does comfort come in, and it is a real factor. A cabin you can stand up in changes what a three-hour flight feels like. On a working flight, that has business value. But you choose it from what is left after the limits, not before.",
      "One last check: ask what the quote assumes about ground time. An aircraft that waits is charged for waiting. A trip with a long stop in the middle may be cheaper with a different aircraft, or as two shorter flights, than with the obvious choice.",
    ],
    supports: [
      {
        label: "Aircraft & Fleet",
        href: "/aircraft",
        description: "Aircraft types by category",
      },
      {
        label: "Aircraft Charter",
        href: "/private-charter/aircraft-charter",
        description: "Choosing across aircraft categories",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "How your aircraft choice affects cost",
      },
    ],
    canonical: "/insights/how-to-choose-an-aircraft-for-a-charter",
  },
  {
    slug: "how-to-book-a-private-jet-in-india",
    category: "charter-guide",
    title: "How to Book a Private Jet in India",
    summary:
      "To book a private jet in India, share your route, date and group size with a charter desk, compare the aircraft offered and confirm the quote.",
    published: "2026-12-01",
    body: [
      "Booking a private jet in India takes less than most people expect. You share the trip, the charter desk finds aircraft that can fly it, and you choose. Most of the work happens on the charter side.",
      "## What do I need to book a private jet?",
      "Just three things to start: where you are flying from and to, the date (and a rough time), and how many people are travelling. Baggage, return plans and any special requests can follow. You do not need to know which aircraft you want.",
      "## How does the booking actually work?",
      "First, the desk checks which aircraft can do the trip. Runway length, distance and group size narrow the choice quickly. Then it confirms availability for your date with operators. You receive options with a quote for each, explained line by line. When you confirm, the flight is planned: crew, slots, handling and catering.",
      "## Who actually flies the aircraft?",
      "In India, a charter flight must be operated by a company holding a Non-Scheduled Operator Permit (NSOP) from the DGCA, the aviation regulator. A booking desk arranges the trip; the permit holder operates it. It is fair to ask which operator will fly you.",
      "## How early should I book?",
      "A few days ahead gives the widest choice of aircraft. Charters can be arranged at shorter notice, sometimes the same day, but the options narrow. Busy dates, such as wedding season and long weekends, fill up first.",
      "## What happens on the day?",
      "You arrive at the airport much closer to departure than for an airline, carry a valid photo ID, and board with your group. There is no queue at a shared check-in desk. The crew will brief you before take-off.",
    ],
    supports: [
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "Private Jet Charter",
        href: "/private-charter/private-jet-charter",
        description: "Choosing the cabin class",
      },
      {
        label: "How Booking Works",
        href: "/how-it-works",
        description: "From request to take-off",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/insights/how-to-book-a-private-jet-in-india",
  },
  {
    slug: "can-you-rent-a-private-jet-for-a-day",
    category: "charter-guide",
    title: "Can You Rent a Private Jet for a Day?",
    summary:
      "Yes. You can charter a private jet for a day trip in India: fly out in the morning, back in the evening, with the aircraft waiting for you.",
    published: "2026-12-01",
    body: [
      "Yes, you can rent a private jet for a single day. It is one of the most common charters in India: fly to a meeting, a site or an event in the morning and come home the same evening.",
      "## How does a day charter work?",
      "The aircraft flies you out, waits on the ground while you are busy, then flies you back. You set the times. If your meeting runs late, the departure can usually move, within the crew’s legal duty limits.",
      "## What does the day include?",
      "A day charter has three parts: the outbound flight, the waiting time on the ground, and the return. Waiting is charged because the aircraft cannot fly anyone else while it waits for you. Parking at the destination airport is added too.",
      "## How long can the day be?",
      "Crew duty limits set by the regulator decide this. A crew can only be on duty for a set number of hours. A very long day may need a second crew or an overnight stop. The charter desk checks this when planning.",
      "## Is a day charter worth it?",
      "It is often worth it for a group, or for a trip airlines cannot do in a day. A team of six visiting a plant in a town with no direct flight saves a night in a hotel and two days of travel. For one person on a busy route, an airline ticket is usually the sensible choice.",
    ],
    supports: [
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
        label: "How Booking Works",
        href: "/how-it-works",
        description: "From request to take-off",
      },
    ],
    canonical: "/insights/can-you-rent-a-private-jet-for-a-day",
  },
  {
    slug: "how-to-book-a-helicopter-in-india",
    category: "helicopter-guide",
    title: "How to Book a Helicopter in India",
    summary:
      "To book a helicopter in India, share your pickup and landing points, date and group size. The landing site needs the landowner’s consent.",
    published: "2026-12-01",
    body: [
      "Booking a helicopter is different from booking a jet in one important way: the landing site. A jet flies airport to airport. A helicopter can land almost anywhere suitable, which is why it is useful, and why the landing site needs planning.",
      "## What do I need to tell the charter desk?",
      "Where you want to be picked up, where you want to land, your date and time, and how many people are travelling, with their approximate baggage weight. Helicopters are sensitive to weight, so honest numbers help.",
      "## Can a helicopter land anywhere?",
      "No. The site must be level, clear of obstacles and large enough for the helicopter type. The landowner must agree. For flights to a helipad, operators file a landing request on the government’s Heli Sewa portal, which notifies the district administration. Some districts add their own conditions, so planning starts early.",
      "## How far can a helicopter fly?",
      "Most charter helicopters suit trips of a few hundred kilometres. Beyond that, a jet or turboprop to the nearest airport, with a helicopter for the last stretch, is usually faster and simpler.",
      "## Does weather matter more for helicopters?",
      "Yes. Most charter helicopter flights in India operate in daylight and good visibility. Hills, fog and monsoon cloud can delay or cancel a flight, so build a little flexibility into your plans.",
    ],
    supports: [
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "How helicopter hire works",
      },
      {
        label: "Wedding Helicopter",
        href: "/helicopter-charter/wedding-helicopter",
        description: "Arrivals, flower drops and guest transfers",
      },
      {
        label: "Charter Aircraft",
        href: "/aircraft",
        description: "Seats, range and speed by type",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/insights/how-to-book-a-helicopter-in-india",
  },
  {
    slug: "helicopter-landing-permission-in-india",
    category: "helicopter-guide",
    title: "Helicopter Landing Permission in India",
    summary:
      "Landing a helicopter outside an airport in India needs a suitable site, the landowner’s consent and a landing request filed by the operator.",
    published: "2026-12-01",
    body: [
      "Helicopter landing permission is the part of a helicopter charter people worry about most. It is manageable, as long as it starts early and the operator handles the filing.",
      "## Who gives permission for a helicopter to land?",
      "The owner of the land must agree. The helicopter operator then files the landing request on the Ministry of Civil Aviation’s Heli Sewa portal, which sends it to the district administration. Government guidance says the district is to be informed, while the landowner’s consent is what is required. In practice, some districts set their own conditions, such as security arrangements.",
      "## What makes a site suitable?",
      "The aviation regulator sets minimum safety requirements for temporary landing areas. The ground should be level, firm and free of loose stones and debris, with a clear approach and take-off path and no tall obstacles nearby. The operator’s pilot or team checks the site before confirming.",
      "## How early should I start?",
      "For a wedding or event, start as soon as the date and venue are fixed. Filing and any local conditions take time, and a venue change late in the day means starting again.",
      "## Can permission be refused?",
      "It can. Election periods, security restrictions and local rules have stopped helicopter landings in the past. A good operator will tell you early if a site is unlikely to work, and suggest an alternative nearby.",
    ],
    supports: [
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
        label: "Aerial Flower Dropping",
        href: "/services/aerial-flower-dropping",
        description: "Flower showers from a helicopter",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/insights/helicopter-landing-permission-in-india",
  },
  {
    slug: "wedding-helicopter-in-india",
    category: "helicopter-guide",
    title: "Wedding Helicopter in India: A Guide",
    summary:
      "A wedding helicopter in India can fly the couple in, shower flowers or move guests. It needs a suitable landing site, early filing and a weather plan.",
    published: "2026-12-01",
    body: [
      "A helicopter arrival is one of the most memorable moments a wedding can have. It also needs more planning than almost anything else on the day. Here is how it works.",
      "## What can a wedding helicopter do?",
      "Three things, usually. Fly the couple in for a grand arrival or departure. Shower flower petals over the ceremony. Or move guests between an airport and a venue that is hard to reach by road.",
      "## What does the venue need?",
      "A suitable landing area close to the venue: level, firm, clear of wires and trees, and large enough for the helicopter. Many palace hotels and farmhouses have one. If not, a nearby field may work, with the landowner’s agreement.",
      "## How early should we book?",
      "As soon as the date and venue are confirmed. Peak wedding season dates are popular, and the operator needs time to file the landing request and meet any local conditions.",
      "## What if the weather is bad?",
      "Helicopters fly in daylight and good visibility. Plan the moment for daytime and keep a road plan ready. A good operator will make the call early on the day, not at the last minute.",
      "## Is a flower drop safe for guests?",
      "Yes, when it is planned properly. The helicopter flies at a safe height over a clear area, and guests are kept back from the landing site. The operator briefs the event team beforehand.",
    ],
    supports: [
      {
        label: "Wedding Helicopter",
        href: "/helicopter-charter/wedding-helicopter",
        description: "Arrivals, flower drops and guest transfers",
      },
      {
        label: "Aerial Flower Dropping",
        href: "/services/aerial-flower-dropping",
        description: "Flower showers from a helicopter",
      },
      {
        label: "Helicopter Charter",
        href: "/helicopter-charter",
        description: "How helicopter hire works",
      },
      {
        label: "Group Charter",
        href: "/services/group-charter",
        description: "Larger aircraft for groups",
      },
    ],
    canonical: "/insights/wedding-helicopter-in-india",
  },
  {
    slug: "how-air-ambulance-works-in-india",
    category: "charter-guide",
    title: "How Air Ambulance Works in India",
    summary:
      "An air ambulance moves a patient by aircraft between cities or hospitals, with a medical team on board. Booking starts with the treating doctor.",
    published: "2026-12-01",
    body: [
      "An air ambulance is a hospital transfer by air. The flight is only part of it. The treating doctor, the receiving hospital and the medical team on board matter just as much as the aircraft.",
      "## When is an air ambulance needed?",
      "When a patient must move a long distance and the road journey would be too slow or too hard on them. Typical cases: moving to a specialist hospital in another city, or bringing someone home after an illness or injury far away.",
      "## How do I book one?",
      "Start with the treating doctor. They confirm the patient is fit to fly and what care is needed on the way. The receiving hospital must accept the patient and have a bed ready. The charter desk then matches the aircraft and medical team to the case.",
      "## Which aircraft are used?",
      "It depends on distance and the patient’s needs. Turboprops and jets fitted with a stretcher and medical equipment cover long distances between airports. Helicopters suit shorter trips and can land closer to a hospital when a helipad is available.",
      "## Can a family member travel along?",
      "Often one family member can, if there is space after the stretcher, equipment and medical team. Ask when booking.",
      "## Is an air ambulance the same as an emergency service?",
      "No. In a life-threatening emergency, call 112 first. An air ambulance is arranged for a planned transfer, once the patient is stable enough to travel.",
    ],
    supports: [
      {
        label: "Air Ambulance",
        href: "/services/air-ambulance",
        description: "Patient transfers by air",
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
    canonical: "/insights/how-air-ambulance-works-in-india",
  },
  {
    slug: "private-jet-baggage-allowance",
    category: "aircraft-guide",
    title: "Private Jet Baggage Allowance Explained",
    summary:
      "Private jet baggage depends on the aircraft’s hold and its weight limits, not a fixed allowance. Light jets carry least; tell the charter desk your bags early.",
    published: "2026-12-01",
    body: [
      "There is no single baggage allowance on a private jet. Each aircraft has a hold of a certain size and a maximum weight it can carry with its fuel and passengers. That decides what fits.",
      "## Why does baggage matter so much?",
      "On a small aircraft, weight is shared between passengers, baggage and fuel. More bags can mean less fuel, and on a long trip that can mean an extra stop. On a big aircraft it rarely matters.",
      "## How much do light jets carry?",
      "Light jets have the smallest holds. A small group with soft bags is usually fine. Golf bags, large hard cases and wedding trousseaus may not be. If you are packing a lot, a midsize jet is often the better choice.",
      "## What should I tell the charter desk?",
      "The number of bags, their rough size and anything unusual: sports equipment, musical instruments, medical equipment or pets. It is easier to choose the right aircraft at the start than to leave bags behind on the day.",
      "## Can I carry anything I like?",
      "No. Aviation security rules on dangerous goods apply to private flights as they do to airlines. If you are unsure about an item, ask before you pack.",
    ],
    supports: [
      {
        label: "Charter Aircraft",
        href: "/aircraft",
        description: "Seats, range and speed by type",
      },
      {
        label: "Private Jet Charter",
        href: "/private-charter/private-jet-charter",
        description: "Choosing the cabin class",
      },
      {
        label: "Light Jets",
        href: "/aircraft/private-jets",
        description: "Private jet classes compared",
      },
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
    ],
    canonical: "/insights/private-jet-baggage-allowance",
  },
  {
    slug: "documents-for-a-private-jet-flight-in-india",
    category: "charter-guide",
    title: "What ID Do You Need on a Private Jet?",
    summary:
      "For a domestic private jet flight in India, carry a valid government photo ID, as for an airline. International charters also need passports and visas.",
    published: "2026-12-01",
    body: [
      "Flying privately does not mean flying without paperwork. The checks are faster and more personal, but they still happen.",
      "## What ID do I need for a domestic charter?",
      "A valid government photo ID for every adult passenger, the same kind you would show for an airline flight. The charter desk will also ask for each passenger’s full name in advance, for the passenger list.",
      "## What about children?",
      "Children travel on the passenger list too. Carry ID for them as you would for an airline flight, and tell the desk their ages when booking.",
      "## What do I need for an international charter?",
      "Passports with enough validity, visas for the destination, and whatever health or entry documents the destination requires. Customs and immigration are cleared at the departure and arrival airports. The operator must also be certified for international flights.",
      "## Is security screening still done?",
      "Yes. Passengers and baggage are screened under aviation security rules, usually through a smaller, quicker process than an airline terminal.",
    ],
    supports: [
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "How Booking Works",
        href: "/how-it-works",
        description: "From request to take-off",
      },
      {
        label: "Private Jet Charter",
        href: "/private-charter/private-jet-charter",
        description: "Choosing the cabin class",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/insights/documents-for-a-private-jet-flight-in-india",
  },
  {
    slug: "light-jet-vs-midsize-jet",
    category: "aircraft-guide",
    title: "Light Jet vs Midsize Jet: Which to Book?",
    summary:
      "Choose a light jet for up to about six passengers on trips of up to two or three hours. Choose a midsize jet for more people, more baggage or longer flights.",
    published: "2026-12-01",
    body: [
      "The difference between a light jet and a midsize jet is not only size. It is how far you can go, how much you can bring and how comfortable the cabin is on a longer flight.",
      "## Who is a light jet for?",
      "Small groups, typically four to six people, on trips of up to two or three hours. Light jets are efficient and can use shorter runways, which opens up smaller airports. The cabin is compact: you sit, but you cannot stand up straight.",
      "## Who is a midsize jet for?",
      "Groups of around seven to nine, travellers with more baggage, and longer trips across India. The cabin is taller and wider, and many have a proper washroom. On a three-hour flight, that comfort matters.",
      "## Does a light jet always cost less?",
      "Per hour, usually yes. But if a light jet needs a fuel stop that a midsize jet would not, the gap shrinks. Positioning also matters: a nearby midsize jet can beat a distant light jet.",
      "## What about the runway?",
      "Light jets reach more airports because they need less runway. For a small airfield, the runway can decide the aircraft before anything else does.",
    ],
    supports: [
      {
        label: "Light Jets",
        href: "/aircraft/private-jets",
        description: "Private jet classes compared",
      },
      {
        label: "Charter Aircraft",
        href: "/aircraft",
        description: "Seats, range and speed by type",
      },
      {
        label: "Private Jet Charter",
        href: "/private-charter/private-jet-charter",
        description: "Choosing the cabin class",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/insights/light-jet-vs-midsize-jet",
  },
  {
    slug: "turboprop-vs-jet",
    category: "aircraft-guide",
    title: "Turboprop or Jet: Which Is Better?",
    summary:
      "A turboprop suits short trips and small or high airfields; a jet suits longer trips where speed matters. Under an hour, the time difference is small.",
    published: "2026-12-01",
    body: [
      "A turboprop is a propeller aircraft powered by a turbine engine. It is reliable, efficient and good at using short or high runways. A jet is faster and flies higher. Which is better depends on the trip.",
      "## When is a turboprop the better choice?",
      "On short trips, to small airfields, and in the hills. Turboprops can operate from runways where most jets cannot, such as some hill airports. On a flight of under an hour, a jet saves only a few minutes.",
      "## When is a jet the better choice?",
      "On longer trips, where speed adds up, and when you want to fly above most of the weather. A jet’s higher cruising height also usually means a smoother ride.",
      "## Is a turboprop less safe?",
      "No. Turboprops are widely used by airlines and operators around the world. Safety depends on the operator, the crew and the maintenance, not on whether the aircraft has propellers.",
      "## Is a turboprop cheaper?",
      "Often, per hour. On a short trip it can be the best value. On a long trip, the extra time in the air can cancel out the lower rate.",
    ],
    supports: [
      {
        label: "Turboprops",
        href: "/aircraft/turboprops",
        description: "Turboprop aircraft for charter",
      },
      {
        label: "Charter Aircraft",
        href: "/aircraft",
        description: "Seats, range and speed by type",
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
    canonical: "/insights/turboprop-vs-jet",
  },
  {
    slug: "how-far-in-advance-to-book-a-private-jet",
    category: "charter-guide",
    title: "How Far Ahead Should You Book a Charter?",
    summary:
      "Book a private charter in India a few days ahead for the widest choice. Same-day flights are possible, but options narrow in peak season.",
    published: "2026-12-01",
    body: [
      "There is no fixed booking window for a private charter. But the earlier you ask, the more aircraft you can choose from, and the more time there is for slots, handling and landing requests.",
      "## Can I book a private jet for today?",
      "Sometimes. If a suitable aircraft and crew are available nearby, a same-day flight can be arranged. Choice is limited, and positioning from further away may be needed.",
      "## How early for a normal trip?",
      "A few days ahead is comfortable for most domestic jet trips. It gives time to compare aircraft and confirm airport slots at busy airports.",
      "## When should I book further ahead?",
      "For peak dates such as the wedding season, festivals and long weekends. For helicopter landings away from airports, which need a filed landing request. And for international charters, which need permits and clearances.",
      "## What if my plans might change?",
      "Ask about changes when you book. A charter is planned around your times, so moving it is often possible, but positioning and crew rosters can make late changes harder.",
    ],
    supports: [
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "How Booking Works",
        href: "/how-it-works",
        description: "From request to take-off",
      },
      {
        label: "Empty Leg Charter",
        href: "/empty-leg-charter",
        description: "One-way legs when your dates can move",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/insights/how-far-in-advance-to-book-a-private-jet",
  },
  {
    slug: "one-way-private-jet-charter",
    category: "pricing",
    title: "One-Way Private Jet Charter, Explained",
    summary:
      "A one-way private jet charter often costs close to a return, because the aircraft still has to fly home. Empty legs and well-placed aircraft can lower it.",
    published: "2026-12-01",
    body: [
      "One-way charter surprises people. Booking half the trip rarely costs half the price. The reason is simple once you see how charter is priced.",
      "## Why is one-way not half the price of a return?",
      "You hire the whole aircraft, and it has a home base. If it flies you one way, it usually has to fly back empty. That return flight is still flown, so it is usually part of your quote.",
      "## How can a one-way trip cost less?",
      "Three ways. An aircraft based at your destination needs no return leg. An empty leg already heading your way can be sold for less. Or the aircraft may have another booking from your destination.",
      "## What is an empty leg?",
      "A flight an aircraft has to make with no passengers, usually to reach its next client or go home. If its route and date suit you, you may be able to fly on it. The trade-off is flexibility: the empty leg’s timing is set by someone else’s trip.",
      "## Should I book one-way or return?",
      "If you are coming back within a day or two, ask for a return quote with the aircraft waiting. If you are staying longer, a one-way each way may work out better. The charter desk can price both.",
    ],
    supports: [
      {
        label: "Empty Leg Charter",
        href: "/empty-leg-charter",
        description: "One-way legs when your dates can move",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "What Is an Empty Leg Flight?",
        href: "/insights/what-is-an-empty-leg-flight",
        description: "How empty legs work",
      },
    ],
    canonical: "/insights/one-way-private-jet-charter",
  },
  {
    slug: "group-charter-for-weddings-and-events",
    category: "charter-guide",
    title: "Group Charter for Weddings and Events",
    summary:
      "A group charter flies wedding or event guests together on one aircraft, on your schedule. It suits groups of 15 or more going to the same place.",
    published: "2026-12-01",
    body: [
      "When dozens of guests need to reach one place on one day, airlines become a puzzle of different flights, connections and arrival times. A group charter turns it into one flight.",
      "## What size of group needs a group charter?",
      "Usually 15 people or more travelling together. Smaller groups often fit on a large private jet. For bigger groups, regional airliners and larger aircraft can carry dozens of passengers.",
      "## What are the benefits?",
      "Everyone travels together and arrives at the same time. The flight leaves when you choose, from the airport that suits most guests. Baggage, special meals and seating can be planned in advance.",
      "## What should I plan early?",
      "The guest list and baggage, as early as possible. Large aircraft need suitable airports at both ends, and wedding destinations can have limited parking for aircraft in peak season.",
      "## Can guests from different cities be included?",
      "Yes. One option is several smaller aircraft from different cities, timed to arrive together. Another is one larger aircraft that collects guests along the way. The charter desk can compare both.",
    ],
    supports: [
      {
        label: "Group Charter",
        href: "/services/group-charter",
        description: "Larger aircraft for groups",
      },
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
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/insights/group-charter-for-weddings-and-events",
  },
  {
    slug: "international-private-jet-charter-from-india",
    category: "charter-guide",
    title: "International Private Jet Charter, India",
    summary:
      "An international private jet charter from India needs an operator certified for international flights, permits for each country and border clearance.",
    published: "2026-12-01",
    body: [
      "Flying privately out of India works much like a domestic charter, with three extra layers: the operator’s certification, permits for each country, and border formalities.",
      "## Can any charter operator fly abroad?",
      "No. In India, a non-scheduled operator must be specifically certified for international operations before it can fly them. It is a fair question to ask before you book.",
      "## What permits are needed?",
      "Overflight and landing permits for each country on the route, and slots at busy foreign airports. The operator arranges these. They take time, so international trips need more notice than domestic ones.",
      "## What about immigration and customs?",
      "Passengers clear immigration and customs at an international airport on departure and arrival, with passports, visas and any required documents. The process is usually quicker than for airline passengers.",
      "## Which aircraft suit international trips?",
      "It depends on distance. The Gulf is within range of many midsize and super-midsize jets from western India. Europe or Southeast Asia usually needs a large, long-range jet or a fuel stop.",
    ],
    supports: [
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "Private Jet Charter",
        href: "/private-charter/private-jet-charter",
        description: "Choosing the cabin class",
      },
      {
        label: "Charter Aircraft",
        href: "/aircraft",
        description: "Seats, range and speed by type",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/insights/international-private-jet-charter-from-india",
  },
  {
    slug: "how-to-check-a-charter-operator-in-india",
    category: "charter-guide",
    title: "How to Check a Charter Operator in India",
    summary:
      "A charter flight in India must be run by an operator holding a DGCA Non-Scheduled Operator Permit. Ask who operates your flight, then check the list.",
    published: "2026-12-01",
    body: [
      "Before you fly, it is worth knowing who is actually operating your flight. In India, that is easy to check.",
      "## Who is allowed to run charter flights?",
      "Only companies holding a Non-Scheduled Operator Permit (NSOP), granted by the DGCA under the Aircraft Rules, 1937. The permit covers the airworthiness, crew training and operational standards the company must meet.",
      "## How do I check an operator?",
      "Ask your charter desk which company will operate your flight. Then look for that company on the list of non-scheduled operators published by the DGCA on its website.",
      "## What else should I ask?",
      "Which aircraft type you will fly on, and whether the crew and aircraft are the operator’s own. For international trips, ask whether the operator is certified for international operations.",
      "## Is a booking desk the same as an operator?",
      "Not always. Some companies operate aircraft, some arrange flights with operators, and some do both. A good desk is open about which it is doing for your trip.",
    ],
    supports: [
      {
        label: "Private Charter",
        href: "/private-charter",
        description: "How whole-aircraft hire works",
      },
      {
        label: "How Booking Works",
        href: "/how-it-works",
        description: "From request to take-off",
      },
      {
        label: "Charter Aircraft",
        href: "/aircraft",
        description: "Seats, range and speed by type",
      },
      {
        label: "Charter Pricing",
        href: "/pricing",
        description: "What shapes a charter quote",
      },
    ],
    canonical: "/insights/how-to-check-a-charter-operator-in-india",
  },
];

export function insightBySlug(slug: string): Insight | undefined {
  return INSIGHTS.find((i) => i.slug === slug);
}

export const INSIGHT_CATEGORY_LABEL: Record<string, string> = {
  "charter-guide": "Charter guide",
  "aircraft-guide": "Aircraft guide",
  "helicopter-guide": "Helicopter guide",
  pricing: "Pricing",
  travel: "Travel",
  routes: "Routes",
  aviation: "Aviation",
  "case-study": "Case study",
};
