import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import { Home, DollarSign, Phone } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: '/market-report' },
  title:
    "Tournament Hills & Las Vegas Market Report, November 2026 | BHHS Nevada",
  description:
    "Tournament Hills sales for December 2025 – November 2026, ZIP 89134 and nearby areas for November 2026 (Rechat market data), and Las Vegas Valley figures from Las Vegas REALTORS®.",
  keywords: [
    "Las Vegas real estate market",
    "Tournament Hills home sales",
    "Henderson real estate market",
    "Nevada housing market",
    "Berkshire Hathaway market report",
  ],
};

// Report Schema
const reportSchema = {
  "@context": "https://schema.org",
  "@type": "Report",
  name: "Tournament Hills and Las Vegas Market Report - November 2026",
  author: {
    "@type": "RealEstateAgent",
    name: "Dr. Jan Duffy",
    worksFor: "Berkshire Hathaway HomeServices Nevada Properties",
  },
  datePublished: "2026-12-26",
  about: {
    "@type": "Place",
    name: "Las Vegas, Nevada",
  },
};

export default function MarketReportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reportSchema) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Berkshire Hathaway HomeServices Market Intelligence
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Tournament Hills & Las Vegas Market Report
            </h1>
            <p className="text-xl text-slate-600">
              November 2026 figures, gathered by{" "}
              <strong>Berkshire Hathaway HomeServices Nevada Properties</strong>.
              Each number names its source.
            </p>
          </div>

          {/* Tournament Hills */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-2 text-center">
              Tournament Hills, December 2025 – November 2026
            </h2>
            <p className="text-slate-400 text-sm text-center mb-8">
              Four sales in 12 months is too few for a steady median, so this is
              the average sale (total sales ÷ homes sold).
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {[
                { value: "4", label: "Homes sold" },
                { value: "$4.01M", label: "Average sale" },
                { value: "$674", label: "Average price per sq ft" },
                { value: "91", label: "Average days on market" },
              ].map(({ value, label }) => (
                <div key={label} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">
                    {value}
                  </div>
                  <div className="text-slate-300 text-sm">{label}</div>
                </div>
              ))}
            </div>
            <p className="text-slate-300 text-sm text-center mt-8">
              Sales: $2.92M (January 2026), $3.675M (June), $5.8M (August) and
              $3.65M (November). Two homes were listed for sale in November
              2026.
            </p>
            <p className="text-slate-500 text-xs text-center mt-2">
              Source: Rechat market data, area &ldquo;Tournament Hills&rdquo;,
              all residential, December 2025 – November 2026.
            </p>
          </section>

          {/* Area Breakdown */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-2 text-center">
              Nearby Areas, November 2026
            </h2>
            <p className="text-center text-slate-500 text-sm mb-8">
              Source: Rechat market data, all residential, November 2026, for
              each area as named. Change is against November 2025.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  area: "ZIP code 89134",
                  median: "$444,944",
                  change: "-12.8%",
                  dom: 45,
                  sold: 38,
                },
                {
                  area: "Summerlin",
                  median: "$472,500",
                  change: "-10.1%",
                  dom: 40,
                  sold: 61,
                },
                {
                  area: "Henderson",
                  median: "$472,375",
                  change: "-6.5%",
                  dom: 37,
                  sold: 238,
                },
                {
                  area: "North Las Vegas",
                  median: "$408,000",
                  change: "-4.0%",
                  dom: 35,
                  sold: 133,
                },
                {
                  area: "Centennial Hills",
                  median: "$470,000",
                  change: "+5.0%",
                  dom: 37,
                  sold: 156,
                },
              ].map((item) => (
                <div
                  key={item.area}
                  className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <h3 className="font-bold text-lg text-slate-900 mb-4">
                    {item.area}
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Median sale price</span>
                      <span className="font-semibold text-slate-900">
                        {item.median}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Change in a year</span>
                      <span className="font-semibold text-slate-900">
                        {item.change}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Days on market</span>
                      <span className="font-semibold text-slate-900">
                        {item.dom} days
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Homes sold</span>
                      <span className="font-semibold text-slate-900">
                        {item.sold}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-lg text-slate-900 mb-4">
                  The Ridges (12 months)
                </h3>
                <p className="text-slate-600 text-sm">
                  56 homes sold from December 2025 through November 2026 at an
                  average of about $3.34 million and about $662 a square foot;
                  50 were listed for sale in November 2026. Monthly sales are
                  too few for a steady median.
                </p>
              </div>
            </div>
          </section>

          {/* Valley */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-2 text-center">
              Las Vegas Valley, November 2026
            </h2>
            <p className="text-center text-slate-500 text-sm mb-8">
              Las Vegas Valley, November 2026 · Source: Las Vegas REALTORS®
              (released December 8, 2026)
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-50 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-3">
                  Single-family homes
                </h3>
                <ul className="space-y-2 text-slate-700 text-sm">
                  <li>Median price $476,000, down 2.7% from a year earlier</li>
                  <li>1,602 sold in November</li>
                  <li>7,753 for sale without offers, up 10.2%</li>
                  <li>69.2% sold within 60 days</li>
                </ul>
              </div>
              <div className="bg-slate-50 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-3">
                  Condos and townhomes
                </h3>
                <ul className="space-y-2 text-slate-700 text-sm">
                  <li>Median price $263,500, down 13.3%</li>
                  <li>2,779 for sale without offers, up 6.4%</li>
                  <li>59.8% sold within 60 days</li>
                </ul>
              </div>
            </div>
            <p className="text-slate-600 text-sm mt-6 text-center">
              The valley had nearly 7 months of supply, up from 5 a year
              earlier, and 26.7% of sales were paid in cash.
            </p>
          </section>

          {/* Expert Analysis */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Expert Market Analysis
            </h2>
            <div className="bg-slate-50 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-6">
                "The Las Vegas market remains strong heading into 2026. We're
                seeing continued demand from California relocators and remote
                workers, but the days of 20 offers on every listing are behind
                us. Buyers finally have some negotiating power, while sellers
                are still achieving solid appreciation. It's a balanced market
                that rewards proper pricing and preparation."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, Berkshire Hathaway HomeServices Nevada
                Properties
              </cite>
            </div>

            <div className="mt-8 grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center">
                  <Home className="h-5 w-5 text-blue-600 mr-2" />
                  For Buyers
                </h3>
                <ul className="space-y-2 text-slate-600">
                  <li>• 7,753 single-family homes for sale without offers in the valley</li>
                  <li>• Nearly 7 months of supply, up from 5 a year ago</li>
                  <li>• 30-year fixed rate averaged 7.21% (Freddie Mac, week of Dec 24, 2026)</li>
                  <li>• In Tournament Hills, only 2 homes were listed in November</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center">
                  <DollarSign className="h-5 w-5 text-green-600 mr-2" />
                  For Sellers
                </h3>
                <ul className="space-y-2 text-slate-600">
                  <li>• Valley median down 2.7% from a year earlier</li>
                  <li>• Proper pricing is crucial</li>
                  <li>• 69.2% of valley homes sold within 60 days</li>
                  <li>• Tournament Hills sales averaged about 91 days on market</li>
                </ul>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Market Questions We're Hearing
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "How many Tournament Hills homes sell in a year?",
                  a: "Very few. Four sold from December 2025 through November 2026, and two were listed for sale in November 2026 (Rechat market data). Buyers often wait months for the right home, and sellers should price against the closest recent sales.",
                },
                {
                  q: "Are Las Vegas prices going up or down?",
                  a: "Across the valley, the November 2026 single-family median was $476,000, down 2.7% from a year earlier, and the condo median was $263,500, down 13.3% (Las Vegas REALTORS®). In ZIP 89134 the November median was $444,944, down 12.8% (Rechat). Nobody can promise where prices go next.",
                },
                {
                  q: "Is this a buyer's or seller's market?",
                  a: "The valley had nearly 7 months of supply in November 2026, up from 5 a year earlier (Las Vegas REALTORS®). About 6 months is often called balanced, so buyers have more choice and time to negotiate than a year ago.",
                },
                {
                  q: "What's happening with interest rates?",
                  a: "Freddie Mac's survey put the 30-year fixed rate at an average of 7.21% the week of December 24, 2026, up from 7.15% the week before and 6.18% a year earlier. Your own rate depends on your loan and credit; ask a lender for a quote.",
                },
              ].map((faq, index) => (
                <div key={index} className="bg-slate-50 rounded-lg p-6">
                  <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
                  <p className="text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get Personalized Market Insights
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Want to know what these numbers mean for your specific
              neighborhood or situation? Dr. Jan Duffy provides free market
              consultations.
            </p>
            <a
              href="tel:+17025001955"
              className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call (702) 500-1955
            </a>
            <p className="mt-4 text-blue-200 text-sm">
              Berkshire Hathaway HomeServices Nevada Properties
            </p>
          </section>
        </div>

        {/* Last Updated */}
        <div className="text-center text-sm text-slate-500 mt-8">
          Last Updated: December 26, 2026
        </div>
      </main>
      <Footer />
    </>
  );
}
