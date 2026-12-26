import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import {
  Phone,
  MapPin,
  TreePine,
  Mountain,
  GraduationCap,
  ShoppingBag,
  Shield,
  Flag,
} from "lucide-react";
import type { Metadata } from "next";
import SchemaScript from "@/components/SchemaScript";
import {
  generateFAQSchema,
  generateNeighborhoodSchema,
  combineSchemas,
} from "@/lib/schema";
import {
  LAST_UPDATED,
  tournamentHillsAllFaqs,
  tournamentHillsMarket,
  tournamentHillsNeighborhood,
  tournamentHillsPeopleAlsoSearchQueries,
} from "@/lib/tournament-hills-content";
import { agentInfo, officeInfo } from "@/lib/site-config";

export const metadata: Metadata = {
  alternates: { canonical: '/neighborhoods/tournament-hills' },
  title:
    "Tournament Hills Homes for Sale | Next to TPC Summerlin | Summerlin 89134",
  description:
    "Tournament Hills: 134 guard-gated custom homes beside TPC Summerlin in Summerlin's The Hills South village (89134). Recent sales, HOA dues and buying tips from Dr. Jan Duffy, BHHS Nevada. Call (702) 500-1955.",
  keywords: [
    "Tournament Hills homes for sale",
    "Tournament Hills gated community Summerlin",
    "Tournament Hills Summerlin reviews",
    "Tournament Hills Summerlin map",
    "Tournament Hills HOA fees",
    "Tournament Hills Las Vegas Zillow",
    "Tournament Hills custom homes",
    "TPC Summerlin real estate",
    "Tournament Hills Summerlin",
    "89134 luxury homes",
    "Berkshire Hathaway Tournament Hills",
  ],
};

const pageSchemas = combineSchemas(
  generateNeighborhoodSchema(tournamentHillsNeighborhood),
  generateFAQSchema(tournamentHillsAllFaqs),
);

export default function TournamentHillsPage() {
  return (
    <>
      <SchemaScript schema={pageSchemas} id="tournament-hills-schema" />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Guard-Gated · The Hills South · ZIP {tournamentHillsMarket.zip}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Tournament Hills Real Estate in Summerlin
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              134 custom homes on 95.7 guard-gated acres beside TPC Summerlin,
              where Tiger Woods won his first PGA TOUR event in 1996.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={agentInfo.phoneTel}
                className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-blue-700 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                {agentInfo.phoneFormatted}
              </a>
              <Link
                href="/listings"
                className="inline-flex items-center border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-md font-semibold hover:bg-blue-50 transition-colors"
              >
                Search Listings
              </Link>
            </div>
          </div>

          {/* Market snapshot */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  label: "Homes sold, 12 months",
                  value: String(tournamentHillsMarket.homesSold12mo),
                },
                {
                  label: "Average sale",
                  value: tournamentHillsMarket.averageSaleFormatted,
                },
                {
                  label: "Sale price range",
                  value: tournamentHillsMarket.salesRangeFormatted,
                },
                {
                  label: "Average days on market",
                  value: String(tournamentHillsMarket.averageDaysOnMarket),
                },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="bg-white border border-slate-200 rounded-lg p-6 text-center shadow-sm"
                >
                  <div className="text-2xl font-bold text-blue-600 mb-1">
                    {value}
                  </div>
                  <div className="text-slate-500 text-sm">{label}</div>
                </div>
              ))}
            </div>
            <p className="text-center text-slate-500 text-sm mt-4">
              Source: {tournamentHillsMarket.source},{" "}
              {tournamentHillsMarket.period}. With only four sales, the figure
              is an average (total sales ÷ homes sold), not a median. Two homes
              were listed for sale in November 2026.
            </p>
          </section>

          {/* Main content */}
          <section className="mb-16 max-w-4xl mx-auto prose prose-slate prose-lg">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 not-prose">
              Living in Tournament Hills, Summerlin
            </h2>
            <p>
              <strong>Tournament Hills</strong> is a 95.7-acre, guard-gated
              neighborhood of 134 custom homes in Summerlin&apos;s{" "}
              <strong>The Hills South</strong> village. Summerlin&apos;s
              history names it, with Eagle Hills, as one of the master
              plan&apos;s first custom-home neighborhoods; building in the
              village began in 1991, the same year{" "}
              <strong>TPC Summerlin</strong> opened next door.
            </p>
            <p>
              Unlike Summerlin villages built by production builders, each
              Tournament Hills home was designed and built on its own lot, many
              backing onto the course. The neighborhood is sold out, so every
              purchase is a resale, and size, layout and updates vary from
              house to house. Recent sales ran from $2.92 million to $5.8
              million (Rechat market data, December 2025 – November 2026).
            </p>

            <h2 className="text-3xl font-bold text-slate-900 mb-6 mt-12 not-prose">
              TPC Summerlin & Golf Lifestyle
            </h2>
            <p>
              TPC Summerlin is a private, non-equity club in the PGA
              TOUR&apos;s TPC Network. Its par-72, 7,243-yard course was
              designed by Bobby Weed with Fuzzy Zoeller as player consultant,
              and it was the first course in Nevada certified by the Audubon
              Cooperative Sanctuary program. Tiger Woods won his first PGA TOUR
              event here in 1996. The course hosted the tour&apos;s Las Vegas
              event, last called the Shriners Children&apos;s Open, until that
              tournament ended after 2024. Membership is sold by the club and
              is separate from owning a home in Tournament Hills.
            </p>
            <p>
              For buyers comparing{" "}
              <Link href="/neighborhoods/the-ridges">The Ridges</Link> or other
              guard-gated Summerlin communities, Tournament Hills offers a
              distinctly golf-centric identity with central Summerlin
              convenience rather than west-village seclusion.
            </p>

            <h2 className="text-3xl font-bold text-slate-900 mb-6 mt-12 not-prose">
              Location, Commute & Nearby Amenities
            </h2>
            <div className="grid md:grid-cols-2 gap-8 not-prose mb-8">
              <div className="bg-slate-50 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <ShoppingBag className="h-6 w-6 text-blue-600" />
                  <h3 className="font-bold text-slate-900">
                    Shopping & Dining
                  </h3>
                </div>
                <ul className="text-slate-600 text-sm space-y-2">
                  <li>
                    <strong>Downtown Summerlin:</strong> City National Arena,
                    Las Vegas Ballpark, retail, dining.
                  </li>
                  <li>
                    <strong>Tivoli Village & Boca Park:</strong> Boutique
                    shopping and chef-driven restaurants minutes away.
                  </li>
                  <li>
                    <strong>Costco & Trader Joe&apos;s:</strong> Everyday
                    errands along Summerlin Parkway corridor.
                  </li>
                </ul>
              </div>
              <div className="bg-slate-50 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Mountain className="h-6 w-6 text-blue-600" />
                  <h3 className="font-bold text-slate-900">
                    Recreation & Outdoors
                  </h3>
                </div>
                <ul className="text-slate-600 text-sm space-y-2">
                  <li>
                    <strong>Red Rock Canyon:</strong> Hiking, climbing, and
                    scenic drives west of Summerlin.
                  </li>
                  <li>
                    <strong>The Hills Park (7.7 acres):</strong> lawn
                    amphitheater, play area, two lighted tennis courts, sand
                    volleyball, half-court basketball, picnic ramadas.
                  </li>
                  <li>
                    <strong>Summerlin parks & trails:</strong> 300+ parks and
                    200+ miles of trails across the master plan.
                  </li>
                </ul>
              </div>
              <div className="bg-slate-50 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <GraduationCap className="h-6 w-6 text-blue-600" />
                  <h3 className="font-bold text-slate-900">Schools (CCSD)</h3>
                </div>
                <ul className="text-slate-600 text-sm space-y-2">
                  <li>
                    William R. Lummis Elementary and Ernest A. Becker, Sr.
                    Middle School sit beside The Hills Park, next door.
                  </li>
                  <li>
                    Zones change: check the home&apos;s address with CCSD&apos;s
                    zoning search before you buy.
                  </li>
                  <li>
                    Private schools in the area include The Meadows School and
                    Bishop Gorman High School.
                  </li>
                </ul>
              </div>
              <div className="bg-slate-50 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <MapPin className="h-6 w-6 text-blue-600" />
                  <h3 className="font-bold text-slate-900">
                    Healthcare & Commute
                  </h3>
                </div>
                <ul className="text-slate-600 text-sm space-y-2">
                  <li>
                    <strong>Summerlin Hospital</strong> and Red Rock medical
                    campus for full-service care.
                  </li>
                  <li>
                    Summerlin Parkway, US-95, and 215 Beltway for Strip and
                    airport access.
                  </li>
                  <li>Car-oriented enclave; most errands are a short drive.</li>
                </ul>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-slate-900 mb-6 mt-12 not-prose">
              Adjacent Summerlin Villages
            </h2>
            <p>
              Tournament Hills shares The Hills South village with Eagle Hills,
              Summerlin&apos;s other first custom-home neighborhood, plus the
              Summerlin Library and Performing Arts Center and the Donald W.
              Reynolds Cultural Center, home of Nevada Ballet Theatre. The
              Hills village and The Hills Park are next door. Dr. Jan Duffy can
              tour several nearby neighborhoods in one day so you can compare
              before you write an offer.
            </p>

            <h2 className="text-3xl font-bold text-slate-900 mb-6 mt-12 not-prose">
              Buying or Selling in Tournament Hills
            </h2>
            <p>
              With only four sales in the past 12 months, there is rarely a
              close match for any one Tournament Hills home. Pricing means
              comparing golf frontage, lot size, square footage and updates
              against the few recent sales and the homes listed now. As a{" "}
              <strong>Berkshire Hathaway HomeServices</strong> agent, Dr. Jan
              Duffy prepares that comparison for buyers and sellers.
            </p>
            <p>
              Request a private consultation for a current MLS snapshot,{" "}
              <Link href="/home-valuation">home valuation</Link>, or curated{" "}
              <Link href="/listings">Tournament Hills listing search</Link>.
            </p>
          </section>

          {/* Feature icons */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: Shield, label: "Guard-Gated" },
                { icon: Flag, label: "TPC Summerlin" },
                { icon: TreePine, label: "Summerlin Parks" },
                { icon: Mountain, label: "Red Rock Views" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="text-center p-4">
                  <Icon className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <span className="text-sm font-medium text-slate-700">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Map */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 text-center">
              Tournament Hills Area
            </h2>
            <div className="aspect-video rounded-lg overflow-hidden border border-slate-200">
              <iframe
                title="Tournament Hills Summerlin map"
                src="https://maps.google.com/maps?q=Tournament+Hills+Summerlin+Las+Vegas+NV+89134&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="text-center text-sm text-slate-500 mt-3">
              {officeInfo.name} · License S.0197614.LLC · {agentInfo.phoneFormatted}
            </p>
          </section>

          {/* Expert quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                &ldquo;Tournament Hills buyers want privacy, golf, and a true
                Summerlin address—not a compromise. I tour guard-gated
                communities weekly and can show you which streets deliver the
                views, lot size, and value you are targeting.&rdquo;
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, Berkshire Hathaway HomeServices Nevada
                Properties
              </cite>
            </div>
          </section>

          {/* FAQ + People Also Search For (AEO) */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Tournament Hills Real Estate FAQ
            </h2>
            <p className="text-center text-slate-600 mb-8 max-w-2xl mx-auto text-sm">
              People also search for:{" "}
              {tournamentHillsPeopleAlsoSearchQueries.slice(0, 4).join(" · ")} ·
              and more below.
            </p>
            <div className="space-y-6">
              {tournamentHillsAllFaqs.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-white border border-slate-200 rounded-lg p-6"
                >
                  <h3 className="font-bold text-slate-900 mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-slate-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Explore Tournament Hills?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Contact Dr. Jan Duffy for a private tour, off-market insights, and
              current luxury Summerlin listings.
            </p>
            <a
              href={agentInfo.phoneTel}
              className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call {agentInfo.phoneFormatted}
            </a>
            <p className="mt-4 text-blue-200 text-sm">
              Berkshire Hathaway HomeServices Nevada Properties · License{" "}
              {agentInfo.license}
            </p>
          </section>
        </div>
        <div className="text-center text-sm text-slate-500 mt-8">
          Last Updated: {LAST_UPDATED}
        </div>
      </main>
      <Footer />
    </>
  );
}
