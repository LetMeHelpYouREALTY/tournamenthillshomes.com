import Navbar from "@/components/layouts/Navbar";
import ReviewsSection from "@/components/sections/ReviewsSection";
import FAQSection from "@/components/sections/FAQSection";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import { Phone } from "lucide-react";
import { getPageDomainConfig } from "@/lib/get-domain-config";
import { agentInfo } from "@/lib/site-config";
import SchemaScript from "@/components/SchemaScript";
import { combineSchemas, generateFAQSchema } from "@/lib/schema";
import {
  LAST_UPDATED,
  summerlinFacts,
  tournamentHillsAllFaqs,
  tournamentHillsFacts,
  tournamentHillsMarket,
  valleyMarket,
  zip89134Market,
} from "@/lib/tournament-hills-content";
import RealScoutOfficeListings from "@/components/realscout/RealScoutOfficeListings";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const homepageFaqSchema = combineSchemas(
  generateFAQSchema(tournamentHillsAllFaqs),
);

export default async function Home() {
  const config = await getPageDomainConfig();
  const th = tournamentHillsMarket;
  const zip = zip89134Market;

  return (
    <>
      <SchemaScript schema={homepageFaqSchema} id="homepage-faq-schema" />
      <Navbar />
      <main>
        {/* Domain-Aware Hero */}
        <section className="relative bg-slate-900 text-white py-24 md:py-32 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{ backgroundImage: "url('/Image/hero_bg_1.jpg')" }}
          />
          <div className="relative z-10 container mx-auto px-4 text-center">
            {config.ctaBadge && (
              <span className="inline-block bg-blue-600 text-white text-sm font-semibold px-4 py-1 rounded-full mb-6">
                {config.ctaBadge}
              </span>
            )}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {config.heroHeadline}
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-10 max-w-3xl mx-auto">
              {config.heroSubheadline}
            </p>

            {/* RealScout Search Widget */}
            <div className="mb-8 flex justify-center">
              <div
                dangerouslySetInnerHTML={{
                  __html: `<realscout-simple-search agent-encoded-id="${config.realscoutAgentId}"></realscout-simple-search>`,
                }}
              />
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-6 text-white/80 text-sm">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">500+</span>
                <span>Families Helped</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">Since 2008</span>
                <span>Las Vegas Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">4.9★</span>
                <span>Realtor.com (51 reviews, December 2026)</span>
              </div>
            </div>
          </div>
        </section>

        <RealScoutOfficeListings />

        {/* Tournament Hills at a Glance */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Tournament Hills at a Glance
              </h2>
              <p className="text-lg text-slate-600">
                One of Summerlin&apos;s first custom-home neighborhoods, built
                beside TPC Summerlin in The Hills South village.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {tournamentHillsFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="border border-slate-200 rounded-lg p-6"
                >
                  <div className="text-sm font-semibold uppercase tracking-wide text-blue-600 mb-1">
                    {fact.label}
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">
                    {fact.value}
                  </h3>
                  <p className="text-slate-600 text-sm mb-3">{fact.detail}</p>
                  <p className="text-slate-400 text-xs">Source: {fact.source}</p>
                </div>
              ))}
            </div>
            <p className="text-center mt-8">
              <Link
                href="/neighborhoods/tournament-hills"
                className="text-blue-600 font-semibold hover:underline"
              >
                Read the Tournament Hills neighborhood guide →
              </Link>
            </p>
          </div>
        </section>

        {/* Tournament Hills sales (Rechat) */}
        <section className="py-16 bg-slate-900 text-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold mb-3">
                Tournament Hills Home Sales, {th.period}
              </h2>
              <p className="text-slate-400 max-w-2xl mx-auto">
                Only {th.homesSold12mo} homes sold in 12 months, so we show the
                average sale, not a monthly median. Source: {th.source},{" "}
                {th.period}.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { value: String(th.homesSold12mo), label: "Homes sold" },
                { value: th.averageSaleFormatted, label: "Average sale" },
                { value: th.salesRangeFormatted, label: "Sale price range" },
                {
                  value: `$${th.averagePricePerSqFt}`,
                  label: "Average price per sq ft",
                },
              ].map(({ value, label }) => (
                <div key={label} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-blue-400 mb-1">
                    {value}
                  </div>
                  <div className="text-slate-300 text-sm">{label}</div>
                </div>
              ))}
            </div>
            <p className="text-center text-slate-400 text-sm mt-6">
              Sold homes averaged about {th.averageDaysOnMarket} days on the
              market. {th.activeListingsNov2026} homes were listed for sale in
              November 2026.
            </p>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mt-12">
              <div className="bg-slate-800 rounded-lg p-6">
                <h3 className="font-bold text-lg mb-3">
                  ZIP Code {th.zip}, {zip.period}
                </h3>
                <ul className="text-slate-300 text-sm space-y-2">
                  <li>
                    Median sale price {zip.medianSaleFormatted} (
                    {zip.yearOverYear} from a year earlier)
                  </li>
                  <li>{zip.homesSold} homes sold</li>
                  <li>{zip.daysOnMarket} median days on market</li>
                  <li>{zip.activeListings} homes for sale</li>
                </ul>
                <p className="text-slate-500 text-xs mt-3">
                  Source: {zip.source}, {zip.period}. The ZIP code includes
                  many condos and smaller homes, so its median is far below
                  Tournament Hills prices.
                </p>
              </div>
              <div className="bg-slate-800 rounded-lg p-6">
                <h3 className="font-bold text-lg mb-3">
                  Las Vegas Valley, November 2026
                </h3>
                <ul className="text-slate-300 text-sm space-y-2">
                  <li>
                    Single-family median {valleyMarket.singleFamilyMedianFormatted}
                    , {valleyMarket.singleFamilyChange}
                  </li>
                  <li>
                    {valleyMarket.singleFamilyWithoutOffers} single-family homes
                    for sale without offers
                  </li>
                  <li>{valleyMarket.monthsSupply} of supply</li>
                  <li>{valleyMarket.cashShare} of sales paid in cash</li>
                </ul>
                <p className="text-slate-500 text-xs mt-3">
                  {valleyMarket.label}
                </p>
              </div>
            </div>

            <div className="text-center mt-8">
              <Link
                href="/market-report"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-semibold transition-colors"
              >
                Full Market Report
              </Link>
            </div>
          </div>
        </section>

        {/* Summerlin around Tournament Hills */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                The Summerlin Around Tournament Hills
              </h2>
              <p className="text-lg text-slate-600">
                Tournament Hills sits in the older, central part of Summerlin,
                the master-planned community Howard Hughes began building in
                1990.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {summerlinFacts.map((fact) => (
                <div
                  key={fact.value}
                  className="text-center p-6 bg-slate-50 rounded-lg"
                >
                  <div className="text-2xl font-bold text-blue-600 mb-1">
                    {fact.value}
                  </div>
                  <div className="text-slate-600 text-sm">{fact.label}</div>
                </div>
              ))}
            </div>
            <p className="text-center text-slate-400 text-xs mt-6">
              Sources: summerlin.com; Howard Hughes 2025 annual report.
            </p>
          </div>
        </section>

        {/* Buyer checklist */}
        <section className="py-16 md:py-20 bg-slate-50">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 text-center">
              Before You Buy in Tournament Hills
            </h2>
            <ul className="space-y-4 text-slate-700">
              <li className="bg-white rounded-lg p-5 border border-slate-200">
                <strong>Two associations, two bills.</strong> The Summerlin
                North master association budgeted $74 a month per home for
                2026. The Tournament Hills association sets its own dues;
                get the current figure, reserves and any special assessments
                from the resale package.
              </li>
              <li className="bg-white rounded-lg p-5 border border-slate-200">
                <strong>Golf membership is separate.</strong> TPC Summerlin is
                a private club. Buying a home next to the course does not make
                you a member; ask the club about its membership classes.
              </li>
              <li className="bg-white rounded-lg p-5 border border-slate-200">
                <strong>Every home is a resale.</strong> Building in The Hills
                South began in 1991 and all 134 lots are sold, so each home was
                custom-built at its own time. Roofs, air conditioning, pools
                and remodels differ house to house; plan a full inspection.
              </li>
              <li className="bg-white rounded-lg p-5 border border-slate-200">
                <strong>Gate and architecture rules.</strong> The association
                runs the gate codes and call box, and changes to a home go
                through its architectural guidelines. Ask about gate staffing
                hours and the approval steps for any remodel you plan.
              </li>
              <li className="bg-white rounded-lg p-5 border border-slate-200">
                <strong>Schools.</strong> Tournament Hills is in the Clark
                County School District. Check the home&apos;s address with
                CCSD&apos;s zoning search, since school zones change.
              </li>
            </ul>
          </div>
        </section>

        <ReviewsSection />
        <FAQSection
          faqs={tournamentHillsAllFaqs}
          title="Tournament Hills Real Estate FAQ"
          subtitle="Answers about TPC Summerlin, HOA dues, recent sales and buying with Dr. Jan Duffy"
        />

        {/* Domain-Specific CTA */}
        <section className="py-16 md:py-20 bg-blue-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {config.ctaHeadline}
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              {config.ctaSubheadline}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={agentInfo.phoneTel}
                className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call {agentInfo.phoneFormatted}
              </a>
              <Link
                href="/contact"
                className="inline-block bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors"
              >
                Send a Message
              </Link>
            </div>
            <p className="mt-6 text-blue-200 text-sm">
              Dr. Jan Duffy | License {agentInfo.license} | Berkshire Hathaway
              HomeServices Nevada Properties
            </p>
            <p className="mt-2 text-blue-200 text-xs">
              Last Updated: {LAST_UPDATED}
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
