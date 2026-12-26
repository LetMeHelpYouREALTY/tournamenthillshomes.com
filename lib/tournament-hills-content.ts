/**
 * Tournament Hills content — facts, sales figures, FAQs and schema inputs.
 *
 * Every number here carries its source and date. Update the figures from the
 * same sources (Rechat market data, Las Vegas REALTORS®, summerlin.com,
 * tpc.com) rather than from listing samples or memory.
 *
 * @see docs/seo/tournament-hills-hyperlocal-spec.md
 */

import type { FAQItem, NeighborhoodData } from "./schema";

export const LAST_UPDATED = "December 26, 2026";

/**
 * Tournament Hills sales, December 2025 – November 2026.
 * Source: Rechat market data, area "Tournament Hills", all residential.
 * Only four homes sold in 12 months, so a monthly median is not meaningful;
 * the figure shown is an average (total sales volume ÷ homes sold).
 */
export const tournamentHillsMarket = {
  lastUpdated: LAST_UPDATED,
  zip: "89134",
  period: "December 2025 – November 2026",
  source: "Rechat market data, area “Tournament Hills”",
  homesSold12mo: 4,
  averageSaleFormatted: "$4.01M",
  averageSale: 4011250,
  salesRangeFormatted: "$2.92M – $5.8M",
  averageDaysOnMarket: 91,
  averagePricePerSqFt: 674,
  activeListingsNov2026: 2,
  communityType: "Guard-gated custom-home neighborhood",
  golfCourse: "TPC Summerlin (private club)",
};

/** ZIP 89134 sales, November 2026. Source: Rechat market data, "89134, NV". */
export const zip89134Market = {
  period: "November 2026",
  source: "Rechat market data, ZIP code 89134",
  medianSaleFormatted: "$444,944",
  yearOverYear: "-12.8%",
  homesSold: 38,
  daysOnMarket: 45,
  pricePerSqFt: 289,
  activeListings: 252,
};

/** Valley-wide, November 2026. Source: Las Vegas REALTORS®, released Dec 8, 2026. */
export const valleyMarket = {
  label: "Las Vegas Valley, November 2026 · Source: Las Vegas REALTORS®",
  singleFamilyMedianFormatted: "$476,000",
  singleFamilyChange: "down 2.7% from a year earlier",
  condoMedianFormatted: "$263,500",
  condoChange: "down 13.3%",
  singleFamilyWithoutOffers: "7,753",
  condosWithoutOffers: "2,779",
  singleFamilySold: "1,602",
  monthsSupply: "nearly 7 months",
  soldWithin60Days: "69.2% of homes and 59.8% of condos",
  cashShare: "26.7%",
};

/** Community facts from official sources only. */
export const tournamentHillsFacts = [
  {
    label: "Village",
    value: "The Hills South",
    detail:
      "A 725-acre village where Summerlin building began in 1991; home to Summerlin's first custom-home neighborhoods, Eagle Hills and Tournament Hills.",
    source: "summerlin.com, Summerlin history",
  },
  {
    label: "Size",
    value: "95.7 acres · 134 custom homes",
    detail:
      "Guard-gated, next to TPC Summerlin. The Howard Hughes overview lists the neighborhood as sold out, so homes here are resales.",
    source: "Summerlin Overview (Howard Hughes, May 2020)",
  },
  {
    label: "Golf next door",
    value: "TPC Summerlin, opened 1991",
    detail:
      "Par 72, 7,243 yards, designed by Bobby Weed with Fuzzy Zoeller as player consultant. A private, non-equity club: owning a home does not include membership.",
    source: "tpc.com/summerlin",
  },
  {
    label: "Tour history",
    value: "Tiger Woods' first PGA TOUR win, 1996",
    detail:
      "TPC Summerlin hosted the PGA TOUR's Las Vegas event, last played as the Shriners Children's Open. The tournament ran from 1983 to 2024 and ended after the 2024 edition.",
    source: "pgatour.com; shrinerschildrensopen.com",
  },
  {
    label: "Association",
    value: "Tournament Hills HOA + Summerlin North",
    detail:
      "The Tournament Hills association runs the gate access system and a community pool (closes at 10 p.m.). The Summerlin North Community Association's adopted 2026 budget is $74 a month per home.",
    source: "tournamenthillshoa.com; Summerlin North 2026 budget",
  },
  {
    label: "Nearest park",
    value: "The Hills Park, 7.7 acres",
    detail:
      "Lawn amphitheater, play area, two lighted tennis courts, sand volleyball, half-court basketball and picnic ramadas.",
    source: "Summerlin Overview (Howard Hughes)",
  },
];

/** Summerlin-wide facts. Sources: summerlin.com and the Howard Hughes 2025 annual report. */
export const summerlinFacts = [
  { value: "22,500 acres", label: "Summerlin master plan, building since 1990" },
  { value: "About 132,000", label: "Summerlin residents" },
  { value: "300+ parks", label: "and 200+ miles of trails" },
  { value: "10 golf courses", label: "TPC Summerlin was the first" },
  { value: "About 400 acres", label: "Downtown Summerlin" },
  {
    value: "Nearly 200,000 acres",
    label: "Red Rock Canyon NCA, with a 13-mile scenic drive",
  },
];

export const tournamentHillsNeighborhood: NeighborhoodData = {
  name: "Tournament Hills",
  slug: "tournament-hills",
  description:
    "Guard-gated custom-home neighborhood of 134 homes on 95.7 acres in Summerlin's The Hills South village, Las Vegas (89134), next to the private TPC Summerlin golf course.",
  latitude: 36.169,
  longitude: -115.333,
  containedIn: "Summerlin, Las Vegas",
};

export const tournamentHillsFaqs: FAQItem[] = [
  {
    question: "Where is Tournament Hills located in Las Vegas?",
    answer:
      "Tournament Hills is in Summerlin's The Hills South village, ZIP code 89134, on the west side of Las Vegas. It sits next to TPC Summerlin (1700 Village Center Circle), with Summerlin Parkway and the 215 Beltway nearby for trips to the Strip and the airport.",
  },
  {
    question: "What is special about TPC Summerlin and Tournament Hills?",
    answer:
      "TPC Summerlin opened in 1991 as Summerlin's first golf course. It is a par-72, 7,243-yard course designed by Bobby Weed with Fuzzy Zoeller. Tiger Woods won his first PGA TOUR event there in 1996, and the course hosted the tour's Las Vegas event until it ended after 2024. TPC Summerlin is a private club, so membership is separate from owning a home in Tournament Hills.",
  },
  {
    question: "What price range are Tournament Hills homes?",
    answer:
      "Four Tournament Hills homes sold from December 2025 through November 2026, from $2.92 million to $5.8 million, an average of about $4.01 million and about $674 a square foot (Rechat market data). Two homes were listed for sale in November 2026. With so few sales, each home needs its own price study.",
  },
  {
    question: "Is Tournament Hills guard-gated?",
    answer:
      "Yes. Summerlin's developer lists Tournament Hills as a guard-gated neighborhood. The homeowners association runs the gate access codes and call-box directory; ask the association for current gate staffing hours before you buy.",
  },
  {
    question: "What amenities are near Tournament Hills?",
    answer:
      "Inside The Hills South village are TPC Summerlin, the Summerlin Library and Performing Arts Center, and the Donald W. Reynolds Cultural Center (home of Nevada Ballet Theatre). The Hills Park, with tennis courts, sand volleyball and picnic ramadas, is in the neighboring Hills village. Downtown Summerlin, Tivoli Village, Boca Park and Red Rock Canyon National Conservation Area are a short drive.",
  },
  {
    question: "What schools serve Tournament Hills?",
    answer:
      "Tournament Hills is in the Clark County School District. Ernest A. Becker, Sr. Middle School and William R. Lummis Elementary School are next to The Hills Park in the neighboring Hills village. School zones change, so check the address with CCSD's zoning search before you buy.",
  },
  {
    question:
      "How does Tournament Hills compare to The Ridges or other Summerlin villages?",
    answer:
      "Tournament Hills is one of Summerlin's first custom-home neighborhoods (building began in 1991) and is built out, so every home is a resale. The Ridges is another guard-gated Summerlin community with more sales: 56 homes sold from December 2025 through November 2026 at an average of about $3.34 million (Rechat market data). Dr. Jan Duffy can tour both and compare lot sizes, home ages and dues.",
  },
  {
    question: "Why work with Dr. Jan Duffy for Tournament Hills real estate?",
    answer:
      "Dr. Jan Duffy, REALTOR® (License S.0197614.LLC) with Berkshire Hathaway HomeServices Nevada Properties, has served Las Vegas since 2008. With only a handful of Tournament Hills sales a year, she prices each home against the closest recent sales and the homes listed now. Call (702) 500-1955 for a private consultation.",
  },
];

/** Google “People also search for” / PAA-style queries — mirrored in FAQPage schema. */
export const tournamentHillsPeopleAlsoSearchFaqs: FAQItem[] = [
  {
    question:
      "Are there Tournament Hills gated community homes for sale in Summerlin Las Vegas?",
    answer:
      "Yes. Homes come up for sale rarely: four Tournament Hills homes sold from December 2025 through November 2026, and two were listed in November 2026 (Rechat market data). The neighborhood is guard-gated, in ZIP 89134 next to TPC Summerlin. Browse current listings on this site or call Dr. Jan Duffy at (702) 500-1955 to hear about new listings first.",
  },
  {
    question:
      "Tournament Hills gated community Las Vegas Summerlin — homes for sale?",
    answer:
      "Tournament Hills homes for sale are marketed through the Las Vegas MLS. Recent sales ran from $2.92 million to $5.8 million (four sales, December 2025 – November 2026, Rechat market data). Search current listings on tournamenthillshomes.com or request a tour from Dr. Jan Duffy, Berkshire Hathaway HomeServices Nevada Properties.",
  },
  {
    question:
      "What do reviews say about Tournament Hills in Summerlin Las Vegas?",
    answer:
      "Buyers point to the guard gate, the custom homes and the location next to TPC Summerlin in central Summerlin. For agent reviews, see the client reviews on this site and ask Dr. Jan Duffy for recent references. The HOA documents and seller disclosures are the authoritative source for community rules during a purchase.",
  },
  {
    question: "Are Tournament Hills Summerlin rentals available?",
    answer:
      "Long-term rentals in Tournament Hills come up only now and then. Leasing rules are set in the association's governing documents, so read them before you plan to rent a home out. Contact Dr. Jan Duffy at (702) 500-1955 if you need lease options in Summerlin or other guard-gated neighborhoods.",
  },
  {
    question: "Where is Tournament Hills on the map in Summerlin Las Vegas?",
    answer:
      "Tournament Hills is in Summerlin's The Hills South village, Las Vegas, Nevada 89134, next to TPC Summerlin at 1700 Village Center Circle. Use the map on our Tournament Hills neighborhood guide or search “TPC Summerlin” in Google Maps for directions.",
  },
  {
    question: "What are Tournament Hills HOA fees in Summerlin?",
    answer:
      "Homes pay two associations. The Summerlin North Community Association's adopted 2026 budget is $74 a month per home. The Tournament Hills association does not publish its dues on its website, so the current amount comes from the resale package the seller provides. The Tournament Hills association runs the gate access system and the community pool. Ask for the resale package early and check dues, reserves and any special assessments before you offer.",
  },
  {
    question: "Can I find Tournament Hills Las Vegas homes on Zillow?",
    answer:
      "Zillow and similar sites may show some Tournament Hills history, but details on third-party sites can be incomplete or late. For current Las Vegas MLS listings, use the home search on tournamenthillshomes.com or work with Dr. Jan Duffy for direct MLS access and private showings.",
  },
  {
    question: "What kind of homes are in Tournament Hills Las Vegas?",
    answer:
      "Tournament Hills has 134 custom homes on 95.7 acres, built individually rather than by a production builder. Recent sales were roughly $2.9 million to $5.8 million, and many lots back onto TPC Summerlin. Because each home was custom-built, size, layout and updates vary widely from house to house.",
  },
];

/** Full FAQ set for homepage, neighborhood hub, and FAQPage JSON-LD. */
export const tournamentHillsAllFaqs: FAQItem[] = [
  ...tournamentHillsFaqs,
  ...tournamentHillsPeopleAlsoSearchFaqs,
];

export const tournamentHillsPeopleAlsoSearchQueries = [
  "Tournament Hills gated community Las Vegas Summerlin homes for sale",
  "Tournament Hills gated community Las Vegas Summerlin reviews",
  "Tournament Hills gated community Las Vegas Summerlin rentals",
  "Tournament Hills gated community Las Vegas Summerlin map",
  "Tournament Hills gated community Las Vegas Summerlin for sale",
  "Tournament Hills gated community Las Vegas Summerlin HOA fees",
  "Tournament Hills Las Vegas Zillow",
  "Tournament Hills Las Vegas custom homes",
];

export const tournamentHillsBreadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Neighborhoods", url: "/neighborhoods" },
  { name: "Tournament Hills", url: "/neighborhoods/tournament-hills" },
];
