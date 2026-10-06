import type { Service } from '@/types/service';

/** Specialist services. Each solves a problem the general charter pages do not. */
export const SPECIALIST_SERVICES: readonly Service[] = [
  {
    slug: 'services',
    cluster: 'services',
    name: 'Charter Services',
    keyword: 'charter services',
    headings: {
      quote: 'Get a charter quote',
      aircraft: 'Charter aircraft',
      how: 'How charter services work',
      cost: 'Charter cost',
      fit: 'Which charter service is right for you?',
      what: 'What are charter services?',
      book: 'Book a charter',
    },
    headline: 'Charter Services in India',
    summary:
      'Charter services in India are flights planned around the purpose of the trip, such as corporate travel, weddings, medical transfers, aerial work and events, not around the aircraft alone.',
    definition: [
      'A charter for a board meeting, a wedding arrival and a medical transfer are three different jobs that happen to use aircraft. The aircraft is usually the last decision, not the first. The purpose sets the limits, the limits decide the aircraft, and only then is it worth talking about cost. That is why good charter services start with what the trip is for.',
      'The planning is what changes between them. A corporate programme needs repeatable trips and cost control. A wedding has a fixed moment that cannot slip. A medical transfer needs the right equipment, crew and timing. Aerial work needs approvals and the right aircraft set-up. Treat them all as "book an aircraft" and details get missed.',
    ],
    whoItIsFor: [
      'Companies with regular, recurring travel',
      'Families planning weddings and large events',
      'Anyone arranging an urgent medical transfer',
      'Production, survey and inspection teams',
    ],
    whenToUseIt: [
      'When the trip has a special need the aircraft must meet',
      'When an event, not your preference, fixes the timing',
      'When the flight needs equipment, a special set-up or approvals',
    ],
    howItWorks: [
      {
        title: 'Start with the purpose',
        description: 'What has to happen, by when, and what would count as the trip failing.',
      },
      {
        title: 'List the fixed limits',
        description: 'Fixed times, sites, equipment and approvals. These cannot be changed later.',
      },
      {
        title: 'Choose the aircraft to fit',
        description:
          'The aircraft and route are picked to meet those limits, not the other way round.',
      },
      {
        title: 'Plan a backup',
        description:
          'For anything exposed to weather or tight timing, the backup is part of the plan.',
      },
    ],
    suitableCategories: ['private-jet', 'helicopter', 'turboprop', 'group-charter'],
    missions: ['corporate', 'wedding', 'medical', 'film-and-aerial', 'group'],
    considerations: [
      'Events with a fixed moment need a backup plan, not hope.',
      'Special equipment and aircraft set-ups take weeks to arrange, not days.',
      'Approvals for sites and special operations are usually what takes longest.',
    ],
    pricingFactors: [
      {
        factor: 'Mission complexity',
        explanation:
          'A simple transfer and a multi-site day with equipment are very different jobs.',
      },
      {
        factor: 'Aircraft and configuration',
        explanation:
          'Special fittings and configurations (how the aircraft is set up) add their own cost and lead time.',
      },
      {
        factor: 'Standby and waiting',
        explanation: 'An aircraft held for your fixed moment cannot fly anyone else in that time.',
      },
    ],
    faqs: [
      {
        question: 'Do charter services include ground arrangements as well as the flight?',
        answer:
          'Ground coordination around a charter, such as airport handling, transfers and timing at each end, is part of planning the trip and is arranged case by case for your itinerary.',
      },
      {
        question: 'How early should I book a wedding or event charter?',
        answer:
          'Book as soon as the date is fixed, because event charters usually depend on a landing site that must be confirmed and permissions that take time, not just on aircraft availability.',
      },
    ],
    related: [
      {
        label: 'Corporate Charter',
        href: '/services/corporate-charter',
        description: 'Regular business travel',
      },
      {
        label: 'Aerial Flower Dropping',
        href: '/services/aerial-flower-dropping',
        description: 'Flower showers by helicopter',
      },
      { label: 'Air Ambulance', href: '/services/air-ambulance', description: 'Bed-to-bed patient transfers' },
      { label: 'Cargo Charter', href: '/services/cargo-charter', description: 'Urgent and oversized freight' },
      { label: 'Group Charter', href: '/services/group-charter', description: 'Airliners for 50 to 189 people' },
      {
        label: 'Helicopter Charter',
        href: '/helicopter-charter',
        description: 'Flights to sites without a runway',
      },
      { label: 'Private Charter', href: '/private-charter', description: 'Hire a whole aircraft' },
    ],
    canonical: '/services',
  },
  {
    slug: 'corporate-charter',
    cluster: 'services',
    name: 'Corporate Charter',
    keyword: 'corporate charter',
    headings: {
      book: 'Book a corporate charter',
    },
    headline: 'Corporate Charter in India',
    summary:
      'Corporate charter in India is private air travel used as a business tool: it moves teams to places scheduled flights serve badly and fits multi-city trips into one working day.',
    definition: [
      'Business travel by charter is rarely about comfort. It is about time. A plant visit that takes two days by airline and road can take one day by charter. The day you save is the real gain: salaries, hotel nights and the meetings that did not have to move.',
      'The cost comparison also changes with team size. Charter is priced for the whole aircraft, so a team of six shares one cost. Compare that with six premium tickets, plus transfers, plus a hotel night because the return flight does not connect. The gap narrows a lot, and sometimes closes.',
      'If your company flies the same routes often, corporate charter becomes a programme rather than a string of one-off bookings. You get known routes, known aircraft options, a repeatable approval path and costs you can forecast in advance instead of finding out afterwards.',
    ],
    whoItIsFor: [
      'Companies with plants, sites or projects far from major airports',
      'Executive teams travelling together to the same place',
      'Businesses running site visits, audits or inspections on a schedule',
      'Organisations whose travel is driven by urgency, not planning',
    ],
    whenToUseIt: [
      'When several people fly to the same place on the same day',
      'When flight timings alone would force an overnight stay',
      'When you need to cover two or three sites in one day',
      'When a decision cannot wait for the next airline flight',
    ],
    howItWorks: [
      {
        title: 'Map the routes you really fly',
        description: 'Your regular city pairs and sites, and the limits each one has.',
      },
      {
        title: 'Set the aircraft options per route',
        description:
          'Runway length and distance usually narrow it to two or three sensible choices.',
      },
      {
        title: 'Build a repeatable request process',
        description: 'So you can arrange a trip in one message instead of starting from scratch.',
      },
      {
        title: 'Track the real comparison',
        description:
          'Compare with the full cost of flying by airline, including the working days it uses up.',
      },
    ],
    suitableCategories: ['private-jet', 'turboprop', 'helicopter', 'group-charter'],
    missions: ['corporate', 'group', 'regional'],
    considerations: [
      'Compare with the total cost of the alternative, not just the airfare.',
      'Plan regular routes once, not every time you fly.',
      'A same-day multi-city trip can hit crew duty limits (legal limits on crew working hours). Check the whole day, not just each flight.',
      'Passenger lists often change late in corporate travel, so choose an aircraft with spare seats.',
    ],
    pricingFactors: [
      {
        factor: 'Route and aircraft',
        explanation:
          'Distance and runway length decide the aircraft type, and the type decides most of the cost.',
      },
      {
        factor: 'Number of sectors (flights) in the day',
        explanation:
          'Each landing adds handling and ground time. A long day can also add crew cost.',
      },
      {
        factor: 'Positioning',
        explanation:
          'Positioning (flying the aircraft to your city) costs less on a regular route from a base with suitable aircraft than on an occasional one.',
      },
      {
        factor: 'Waiting time',
        explanation:
          'If the aircraft waits on the ground during a site visit, that time is charged.',
      },
    ],
    faqs: [
      {
        question: 'Is corporate charter in India cheaper than business-class tickets?',
        answer:
          'Not for one traveller on a busy route, but for a team of five or more going somewhere poorly served, the full cost comparison is often much closer than expected.',
        elaboration: [
          'Count everything on both sides: fares, airport transfers, hotel nights and working days lost. Charter is priced for the aircraft, so the whole team shares one cost.',
        ],
      },
      {
        question: 'Can we use corporate charter for regular, repeat travel?',
        answer:
          'Yes, and regular routes are worth planning once as a programme, because the same limits and the same aircraft options apply every time.',
      },
      {
        question: 'What happens if our meeting runs late?',
        answer:
          'If the aircraft is waiting for you, the extra ground time is charged, and a long delay can run into crew duty limits, so give an honest estimate of your ground time when you plan.',
      },
    ],
    related: [
      {
        label: 'Private Jet Charter',
        href: '/private-charter/private-jet-charter',
        description: 'Jet sizes and which routes suit them',
      },
      {
        label: 'Aircraft Charter',
        href: '/private-charter/aircraft-charter',
        description: 'Turboprops for regional sites',
      },
      {
        label: 'Helicopter Charter',
        href: '/helicopter-charter',
        description: 'Site visits without a runway',
      },
      { label: 'Charter Pricing', href: '/pricing', description: 'How to compare quotes fairly' },
    ],
    canonical: '/services/corporate-charter',
    parent: '/services',
  },
  {
    slug: 'aerial-flower-dropping',
    cluster: 'services',
    name: 'Aerial Flower Dropping',
    keyword: 'helicopter flower dropping',
    headings: {
      aircraft: 'Helicopters for flower dropping',
    },
    headline: 'Helicopter Flower Dropping',
    summary:
      'Helicopter flower dropping is a short helicopter flight that releases petals over a wedding, temple event or ceremony, and the site and crowd below matter more than the flying.',
    definition: [
      'Helicopter flower dropping, also called a flower shower by helicopter or pushpa varsha, is a short and simple flight. The hard part is on the ground: a crowd, a fixed moment and a helicopter flying low over people. That is why it is planned as a ground operation with a flying part, not as a flight with a flourish at the end.',
      'The essentials are a surveyed drop area and an approach and departure path clear of obstacles and of the crowd. The crowd must be controlled so nobody moves under the helicopter. You need permission from whoever controls the venue and the airspace. The petals must be prepared so they spread out as they fall, instead of dropping in a clump.',
      'Timing is the other fixed limit. A ceremony runs at its own pace, and the helicopter cannot wait around forever. So the drop is planned for a time window, and a named person on the ground confirms the moment.',
    ],
    whoItIsFor: [
      'Wedding families planning a ceremonial arrival or blessing',
      'Temple and religious event organisers',
      'Public event and civic ceremony organisers',
    ],
    whenToUseIt: [
      'For one ceremonial moment with a set time window',
      'Where the venue can safely allow a helicopter to fly over',
      'Where organisers can keep the area under the drop clear',
    ],
    howItWorks: [
      {
        title: 'Survey the site',
        description:
          'Drop area, approach and departure paths, obstacles, and where the crowd will actually stand on the day.',
      },
      {
        title: 'Get permissions',
        description:
          'From the venue and local authority, plus any airspace approvals the location needs.',
      },
      {
        title: 'Plan the moment',
        description:
          'A time window, not an exact minute, with a named ground contact who confirms it.',
      },
      {
        title: 'Brief the ground team',
        description:
          'Crowd control, marshals on the ground, and what happens if the flight has to break off.',
      },
    ],
    suitableCategories: ['helicopter'],
    missions: ['wedding', 'film-and-aerial'],
    considerations: [
      'The crowd is the main safety concern, not the flight.',
      'Petals must be prepared so they spread out. The wrong material is a hazard, not a detail.',
      'Ceremonies run late, and a helicopter cannot wait indefinitely.',
      'Wind and poor visibility can move or cancel the drop on the day.',
      'Some venues and locations will not allow a flower drop at all, so check this early.',
    ],
    pricingFactors: [
      {
        factor: 'Helicopter type and flight time',
        explanation:
          'The flight is usually short. Getting the helicopter to the venue is often the bigger part.',
      },
      {
        factor: 'Positioning',
        explanation: 'Flying the helicopter to the venue area and back to its base.',
      },
      {
        factor: 'Standby time',
        explanation: 'Keeping the helicopter available around a ceremony window that may move.',
      },
      {
        factor: 'Site preparation and permissions',
        explanation: 'Survey, approvals and ground coordination. These vary completely by venue.',
      },
    ],
    faqs: [
      {
        question: 'What does helicopter flower dropping need at the venue?',
        answer:
          'Helicopter flower dropping needs a clear drop area with open approach and departure paths, crowd control below, permission from the venue and local authority, and a named ground contact to confirm the moment.',
      },
      {
        question: 'Can a helicopter flower shower be done at any venue?',
        answer:
          'No, because obstacles, crowd layout, nearby airspace limits and local permissions all decide it, so the site is checked before a date is confirmed.',
      },
      {
        question: 'What happens if the wedding or ceremony runs late?',
        answer:
          'The drop is planned for a time window rather than an exact minute, but a helicopter cannot wait indefinitely, so a realistic window and a ground contact who can confirm timing matter most.',
      },
    ],
    related: [
      {
        label: 'Helicopter Charter',
        href: '/helicopter-charter',
        description: 'How helicopter flights are planned',
      },
      {
        label: 'Charter Services',
        href: '/services',
        description: 'Charter planned around your purpose',
      },
      {
        label: 'Helicopters for Charter',
        href: '/aircraft/helicopters',
        description: 'Types used for event flights',
      },
      {
        label: 'Request a Charter',
        href: '/request-a-charter',
        description: 'Tell us the venue and the date',
      },
    ],
    canonical: '/services/aerial-flower-dropping',
    parent: '/services',
  },  {
    slug: 'air-ambulance',
    cluster: 'services',
    name: 'Air Ambulance',
    keyword: 'air ambulance',
    headings: {
      quote: 'Get an air ambulance quote',
      aircraft: 'Aircraft used as air ambulances',
      how: 'How air ambulance booking works',
      fit: 'Is an air ambulance the right choice?',
      book: 'Book an air ambulance',
    },
    headline: 'Air Ambulance Booking in India',
    summary:
      'An air ambulance moves a patient between hospitals or cities in an aircraft fitted with a stretcher and medical equipment, with a medical team on board, when the journey is too long or too slow by road.',
    definition: [
      'An air ambulance is not a faster ambulance. It is a hospital transfer that includes a flight, and the flight is often the shortest part. The real work is at the two ends: the treating doctor confirming the patient can fly, a bed held at the receiving hospital, and a road ambulance waiting at each airport. A transfer planned this way is called bed to bed, and it is the only kind worth booking.',
      'The aircraft is chosen around the patient and the distance. A helicopter can lift a patient from a hospital helipad or a nearby approved site, but its range is shorter and it is more exposed to weather. A turboprop such as the King Air B200 or Pilatus PC-12, or a jet fitted with a stretcher, covers long distances and flies above most weather, but it needs an airport at both ends. The medical team, equipment and oxygen on board are matched to the patient’s condition.',
      'Some airlines carry stable patients on a stretcher, but only on their own routes and timings, and on their own conditions. When the patient needs intensive care on the way, or time matters more than cost, a dedicated air ambulance is the option.',
    ],
    whoItIsFor: [
      'Families moving a patient to a specialist hospital in another city',
      'Hospitals arranging an inter-hospital transfer',
      'Travellers taken ill or injured far from home who need to be brought back',
      'Insurers and employers arranging a medical repatriation',
    ],
    whenToUseIt: [
      'When the road journey would take many hours and the patient’s condition cannot wait',
      'When the patient needs a stretcher and medical care for the whole journey',
      'When the receiving hospital is in another state or another country',
    ],
    howItWorks: [
      {
        title: 'Share the medical details',
        description:
          'The patient’s condition, the treating doctor’s contact, both hospitals and when the transfer is needed.',
      },
      {
        title: 'Confirm fitness to fly',
        description:
          'The treating doctor and the air ambulance medical team agree the patient can make the flight, and what care is needed on board.',
      },
      {
        title: 'Match the aircraft and crew',
        description:
          'The distance, the airports or helipads near both hospitals and the equipment needed decide the aircraft.',
      },
      {
        title: 'Plan bed to bed',
        description:
          'Road ambulances at both ends, the receiving bed confirmed and the documents ready before take-off.',
      },
    ],
    suitableCategories: ['turboprop', 'private-jet', 'helicopter'],
    missions: ['medical'],
    considerations: [
      'For an emergency happening right now, call 112 first. An air ambulance is arranged for a transfer, not as a first response.',
      'The receiving hospital has to accept the patient before the flight is confirmed.',
      'Some conditions make flying unsafe without special care, which is why the doctor’s clearance comes first.',
      'Some smaller airports do not operate at night, which can move a departure to the morning.',
      'Space for relatives travelling with the patient depends on the aircraft and the equipment on board.',
    ],
    pricingFactors: [
      {
        factor: 'Aircraft type',
        explanation:
          'A helicopter, a turboprop and a jet each have their own hourly rate, and the distance decides which of them can fly the trip.',
      },
      {
        factor: 'Flying hours and positioning',
        explanation:
          'The transfer itself, plus flying the aircraft to the departure airport if it is based elsewhere, and back afterwards.',
      },
      {
        factor: 'Medical team and equipment',
        explanation:
          'The level of care on board, from a paramedic to a doctor-led intensive care team, and the equipment it needs.',
      },
      {
        factor: 'Ground ambulances',
        explanation: 'Road transfers between each hospital and its airport or helipad.',
      },
      {
        factor: 'International requirements',
        explanation: 'Permits, clearances and documents when the transfer crosses a border.',
      },
    ],
    faqs: [
      {
        question: 'How do I book an air ambulance in India?',
        answer:
          'Call or WhatsApp with the patient’s condition, the two hospitals and when the transfer is needed. Share the treating doctor’s details early, because fitness to fly is confirmed before the aircraft and medical team are fixed.',
      },
      {
        question: 'How much does an air ambulance cost in India?',
        answer:
          'Air ambulance cost in India depends on the aircraft, the flying hours including positioning, the level of medical care on board, the ground ambulances at both ends and taxes, so each transfer is quoted for that patient and route.',
      },
      {
        question: 'Can a family member travel with the patient?',
        answer:
          'Often yes, but the space depends on the aircraft and the medical equipment on board, so the number of companions is confirmed with the quote.',
      },
      {
        question: 'Is a helicopter or an aeroplane better as an air ambulance?',
        answer:
          'A helicopter suits shorter transfers where it can land close to the hospital. An aeroplane suits longer transfers between cities with airports, with a road ambulance at each end.',
      },
      {
        question: 'Can an air ambulance take a patient abroad?',
        answer:
          'An international transfer can be arranged, but it needs permits, clearances and documents for both countries and the receiving hospital’s acceptance, so it takes longer to set up than a domestic one.',
      },
    ],
    related: [
      {
        label: 'Helicopter Charter',
        href: '/helicopter-charter',
        description: 'Short transfers to a helipad',
      },
      {
        label: 'Turboprops',
        href: '/aircraft/turboprops',
        description: 'King Air and PC-12 seats and range',
      },
      {
        label: 'Private Jet Charter',
        href: '/private-charter/private-jet-charter',
        description: 'Long transfers between cities',
      },
      { label: 'Charter Services', href: '/services', description: 'All specialist services' },
    ],
    canonical: '/services/air-ambulance',
    parent: '/services',
  },
  {
    slug: 'cargo-charter',
    cluster: 'services',
    name: 'Cargo Charter',
    keyword: 'cargo charter',
    headings: {
      quote: 'Get a cargo charter quote',
      aircraft: 'Aircraft for cargo charter',
      how: 'How cargo charter booking works',
      book: 'Book a cargo charter',
    },
    headline: 'Cargo Aircraft Charter Booking in India',
    summary:
      'Cargo charter means hiring a whole aircraft to carry freight on your schedule, used when a shipment is too urgent, too large or too sensitive to wait for space on an airline.',
    definition: [
      'On a scheduled flight, cargo travels in the space left after passengers and their bags, on the airline’s routes and timetable. A cargo charter turns that around. The aircraft flies for your shipment, from the airport nearest the pickup to the one nearest the delivery, when the load is ready. In India, a non-scheduled operator’s permit from the DGCA covers carrying goods as well as passengers.',
      'Two numbers decide the aircraft: the total weight and the size of the biggest piece. A small part for a stopped production line may fit in the cabin of a private jet. A turboprop with a large cargo door, such as the Pilatus PC-12, takes awkward items a jet cannot. Pallets and heavy loads need a freighter. Measuring every piece properly at the start saves more time than anything else.',
      'Some goods count as dangerous goods in the air, including many batteries, chemicals, gases and some medical items. They fly only if they are declared, packed and labelled to India’s rules for carrying dangerous goods by air, and the operator can still refuse them. Declare them at the start, not at the airport.',
    ],
    whoItIsFor: [
      'Manufacturers with a production line waiting on a part',
      'Companies moving urgent, high-value or time-critical goods',
      'Event, film and exhibition teams moving equipment on a deadline',
      'Relief and project teams sending supplies to hard-to-reach places',
    ],
    whenToUseIt: [
      'When the cost of waiting is higher than the cost of the aircraft',
      'When the load will not fit on, or will not be accepted by, a scheduled flight',
      'When the pickup or delivery point is far from an airline cargo route',
    ],
    howItWorks: [
      {
        title: 'Measure and weigh the load',
        description: 'Total weight, the size of each piece and what the goods are.',
      },
      {
        title: 'Declare anything special',
        description:
          'Dangerous goods, temperature limits, high value or fragile items are flagged before an aircraft is offered.',
      },
      {
        title: 'Match the aircraft',
        description: 'The load, the cargo door size and both airports decide which aircraft can do it.',
      },
      {
        title: 'Plan handling at both ends',
        description:
          'Loading, customs where needed, and road transport to and from each airport.',
      },
    ],
    suitableCategories: ['turboprop', 'private-jet', 'executive-airliner'],
    missions: ['regional', 'corporate'],
    considerations: [
      'The size of the biggest piece rules out more aircraft than the total weight does. Check it against the cargo door, not just the cabin.',
      'Dangerous goods must be declared at the start. An undeclared item can stop the flight on the day.',
      'International shipments need customs clearance, which takes its own time.',
      'Smaller airports may not handle cargo outside their operating hours.',
    ],
    pricingFactors: [
      {
        factor: 'Aircraft size',
        explanation:
          'Set by the weight and the largest piece. An aircraft bigger than the load needs costs more for nothing.',
      },
      {
        factor: 'Flying hours and positioning',
        explanation:
          'The flight itself, plus flying the aircraft to the pickup airport if it is based elsewhere.',
      },
      {
        factor: 'Handling and airport charges',
        explanation: 'Loading, unloading, cargo handling and parking at each airport.',
      },
      {
        factor: 'Special handling',
        explanation: 'Dangerous goods, temperature control or security add their own cost.',
      },
      {
        factor: 'Customs and permits',
        explanation: 'Clearances and documents when the shipment crosses a border.',
      },
    ],
    faqs: [
      {
        question: 'How do I book a cargo aircraft charter in India?',
        answer:
          'Share what the goods are, the total weight, the size of each piece, the pickup and delivery locations and when the load is ready. With those, the aircraft that can carry it are found and quoted, with handling at both ends shown.',
      },
      {
        question: 'What is the difference between air cargo and a cargo charter?',
        answer:
          'Air cargo shares space on a scheduled flight at the airline’s timing, while a cargo charter hires the whole aircraft for one shipment on your route and timing.',
      },
      {
        question: 'Can a private jet carry cargo?',
        answer:
          'Yes, for small, light items that fit through the door, such as urgent spare parts or documents. Anything larger or heavier needs a turboprop with a cargo door or a freighter.',
      },
      {
        question: 'Can dangerous goods go on a cargo charter?',
        answer:
          'Some can, if they are declared, packed and labelled to India’s rules for dangerous goods by air, but the operator decides and some items cannot fly at all, so declare them before booking.',
      },
    ],
    related: [
      {
        label: 'Turboprops',
        href: '/aircraft/turboprops',
        description: 'Cargo doors and short runways',
      },
      {
        label: 'Private Aircraft Charter',
        href: '/private-charter/aircraft-charter',
        description: 'Every aircraft type compared',
      },
      {
        label: 'Corporate Charter',
        href: '/services/corporate-charter',
        description: 'Regular business travel',
      },
      { label: 'Charter Services', href: '/services', description: 'All specialist services' },
    ],
    canonical: '/services/cargo-charter',
    parent: '/services',
  },
  {
    slug: 'group-charter',
    cluster: 'services',
    name: 'Group Charter',
    keyword: 'group charter',
    headings: {
      quote: 'Get a group charter quote',
      aircraft: 'Aircraft for group charter',
      how: 'How group charter booking works',
      book: 'Book a group charter',
    },
    headline: 'Group Aircraft Charter Booking in India',
    summary:
      'Group charter means hiring a whole airliner for one group, from about 50 to 189 people, so a company, wedding party or event crew travels together on its own flight and timing.',
    definition: [
      'Once a group is bigger than a private jet can carry, buying airline seats means splitting people across flights, chasing the same fares and hoping nobody misses a connection. A group charter puts everyone on one aircraft that leaves when the group is ready, from the airport that suits it, with the whole cabin to itself.',
      'The aircraft are regional airliners and narrow-body jets. On the typical figures in our aircraft list, an ERJ 145 seats about 50, an ATR 72 about 68 to 78, a Q400 about 70 to 90, an ERJ 175 about 76 to 88, and a Boeing 737 about 130 to 189 depending on the model and layout. The turboprops suit shorter runways and regional routes. The jets suit longer flights.',
      'Plan a group charter further ahead than a private jet. Fewer of these aircraft are free for charter at any time, so a fixed date such as a wedding or a conference should be requested as soon as it is known.',
    ],
    whoItIsFor: [
      'Companies flying staff to a conference, offsite or incentive trip',
      'Families moving guests to a destination wedding',
      'Sports teams, tour groups and event crews',
      'Organisations moving a large group to a place with few flights',
    ],
    whenToUseIt: [
      'When the group is too big for a private jet but needs to travel together',
      'When the destination has few scheduled flights, or none from your city',
      'When everyone must arrive at the same time for a fixed event',
    ],
    howItWorks: [
      {
        title: 'Fix the head count and dates',
        description: 'How many are travelling, the dates and the airports at both ends.',
      },
      {
        title: 'Match the aircraft',
        description: 'Seat count, runway length and flight distance narrow it to one or two types.',
      },
      {
        title: 'Agree the schedule and baggage',
        description: 'Departure times, the return flight and any extra baggage or equipment.',
      },
      {
        title: 'Send the passenger list',
        description: 'Names and ID details for everyone flying are needed before departure.',
      },
    ],
    suitableCategories: ['executive-airliner'],
    missions: ['group', 'corporate', 'wedding'],
    considerations: [
      'An airliner needs an airport that can handle it. Runway length and airport facilities rule some destinations out.',
      'The price is for the aircraft, so the cost per person falls as more seats are filled. A half-empty aircraft costs the same.',
      'If the aircraft waits at the destination for days, or flies home empty and comes back, that time is part of the price.',
      'Passenger names and ID details are needed in advance, and late changes take time.',
    ],
    pricingFactors: [
      {
        factor: 'Aircraft size',
        explanation: 'More seats means a bigger aircraft and a higher hourly rate.',
      },
      {
        factor: 'Flying hours and positioning',
        explanation:
          'The flights themselves, plus flying the aircraft to your departure airport and back to base.',
      },
      {
        factor: 'Waiting or empty return',
        explanation:
          'An aircraft that waits at the destination, or flies home empty and returns, is charged either way.',
      },
      {
        factor: 'Airport and handling charges',
        explanation: 'Larger aircraft pay higher landing, parking and ground handling charges.',
      },
      {
        factor: 'Catering and extras',
        explanation: 'On-board catering and any special requests.',
      },
    ],
    faqs: [
      {
        question: 'How do I book a group aircraft charter in India?',
        answer:
          'Share the number of people, the dates and the airports at both ends. The aircraft that can carry the group and use both airports are found and quoted, with the return flight and any waiting shown separately.',
      },
      {
        question: 'How many people can fly on a group charter?',
        answer:
          'From about 50 on a regional jet such as the ERJ 145 up to about 189 on a Boeing 737-800, depending on the aircraft and its seating layout.',
      },
      {
        question: 'Is a group charter cheaper than buying airline tickets?',
        answer:
          'Sometimes, on routes with few flights or high fares, but not always. The charter price is for the whole aircraft, so it compares best when nearly every seat is filled.',
      },
      {
        question: 'How far in advance should a group charter be booked?',
        answer:
          'As soon as the date is fixed, because fewer airliners are free for charter than private jets, and a fixed event date leaves no room to move.',
      },
    ],
    related: [
      {
        label: 'Private Jet Charter',
        href: '/private-charter/private-jet-charter',
        description: 'Groups of four to twelve',
      },
      {
        label: 'Corporate Charter',
        href: '/services/corporate-charter',
        description: 'Regular business travel',
      },
      {
        label: 'Helicopter for Wedding',
        href: '/helicopter-charter/wedding-helicopter',
        description: 'The couple’s arrival and flower shower',
      },
      { label: 'Charter Services', href: '/services', description: 'All specialist services' },
    ],
    canonical: '/services/group-charter',
    parent: '/services',
  },
];
