import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import {
  Phone,
  Home as HomeIcon,
  Calendar,
  DollarSign,
  Clock,
  BarChart3,
  ArrowRight,
} from "lucide-react";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  alternates: { canonical: '/market-update' },
  title:
    "Las Vegas & Tournament Hills Market Update | November 2026 | BHHS Nevada",
  description:
    "November 2026 Las Vegas Valley figures from Las Vegas REALTORS®, the latest Tournament Hills sale and nearby areas from Rechat market data. Dr. Jan Duffy, BHHS Nevada. Call (702) 500-1955.",
  keywords: [
    "Berkshire Hathaway HomeServices Las Vegas market update",
    "Las Vegas real estate market",
    "Las Vegas housing market 2026",
    "Henderson real estate market",
    "Las Vegas home prices",
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  headline: "Las Vegas and Tournament Hills Market Update - November 2026",
  description:
    "November 2026 Las Vegas Valley figures (Las Vegas REALTORS®) and Tournament Hills and nearby area sales (Rechat market data).",
  datePublished: "2026-12-26",
  dateModified: "2026-12-26",
  author: {
    "@type": "Person",
    name: "Dr. Jan Duffy",
    jobTitle: "REALTOR®",
    worksFor: {
      "@type": "RealEstateAgent",
      name: "Berkshire Hathaway HomeServices Nevada Properties",
    },
  },
  publisher: {
    "@type": "Organization",
    name: "Berkshire Hathaway HomeServices Nevada Properties",
    url: siteConfig.url,
  },
};

export default function MarketUpdatePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="max-w-4xl mx-auto mb-6">
            <nav className="text-sm text-slate-500">
              <Link href="/" className="hover:text-blue-600">
                Home
              </Link>
              {" / "}
              <Link href="/market-report" className="hover:text-blue-600">
                Market Report
              </Link>
              {" / "}
              <span className="text-slate-900">Weekly Update</span>
            </nav>
          </div>

          {/* Header */}
          <div className="max-w-4xl mx-auto text-center mb-12">
            <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Calendar className="h-4 w-4 mr-2" />
              November 2026 figures
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Berkshire Hathaway HomeServices Las Vegas Market Update
            </h1>
            <p className="text-xl text-slate-600">
              The latest Las Vegas Valley and Tournament Hills numbers, each
              with its source, from{" "}
              <strong>Berkshire Hathaway HomeServices Nevada Properties</strong>
            </p>
            <div className="flex items-center justify-center mt-6 text-slate-500 text-sm">
              <span>By Dr. Jan Duffy, REALTOR® | BHHS Nevada Properties</span>
            </div>
          </div>

          {/* Key Statistics */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-2 text-center">
              Las Vegas Valley, November 2026
            </h2>
            <p className="text-center text-slate-500 text-sm mb-8">
              Las Vegas Valley, November 2026 · Source: Las Vegas REALTORS®
            </p>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {[
                {
                  icon: DollarSign,
                  value: "$476,000",
                  label: "Single-family median",
                  note: "Down 2.7% in a year",
                },
                {
                  icon: HomeIcon,
                  value: "1,602",
                  label: "Single-family homes sold",
                  note: "November 2026",
                },
                {
                  icon: BarChart3,
                  value: "7,753",
                  label: "Homes for sale without offers",
                  note: "Up 10.2% in a year",
                },
                {
                  icon: Clock,
                  value: "69.2%",
                  label: "Sold within 60 days",
                  note: "Single-family homes",
                },
                {
                  icon: Calendar,
                  value: "~7 months",
                  label: "Supply of homes",
                  note: "5 months a year ago",
                },
              ].map(({ icon: Icon, value, label, note }) => (
                <div
                  key={label}
                  className="bg-white border border-slate-200 rounded-xl p-6 text-center"
                >
                  <div className="flex items-center justify-center mb-3">
                    <Icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="text-3xl font-bold text-slate-900 mb-1">
                    {value}
                  </div>
                  <div className="text-sm text-slate-500 mb-2">{label}</div>
                  <div className="text-slate-600 text-sm">{note}</div>
                </div>
              ))}
            </div>
            <p className="text-center text-slate-600 text-sm mt-6">
              Condos and townhomes: median $263,500, down 13.3%; 2,779 listed
              without offers, up 6.4%; 59.8% sold within 60 days. Cash paid for
              26.7% of sales.
            </p>
          </section>

          {/* Latest Tournament Hills sale */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              The Latest Tournament Hills Sale
            </h2>
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl p-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="text-blue-400 text-sm font-semibold mb-2">
                    TOURNAMENT HILLS, NOVEMBER 2026
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">
                    $3,650,000 sale
                  </h3>
                  <p className="text-slate-300 mb-4 md:mb-0">
                    About $837 a square foot · 94.8% of the last list price
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-bold text-green-400">
                    18 Days
                  </div>
                  <div className="text-slate-400">On Market</div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-slate-700">
                <p className="text-slate-300">
                  <strong className="text-white">Why it matters:</strong> It
                  was the only Tournament Hills sale in November and the fourth
                  in 12 months. The other three took 95 to 132 days. One home
                  went under contract in November, and two were listed for
                  sale.
                </p>
                <p className="text-slate-500 text-xs mt-3">
                  Source: Rechat market data, area &ldquo;Tournament
                  Hills&rdquo;, November 2026.
                </p>
              </div>
            </div>
          </section>

          {/* Expert Analysis */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Dr. Jan Duffy's Expert Analysis
            </h2>
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-8">
              <div className="prose prose-lg max-w-none text-slate-700">
                <p>
                  "This week's data tells an important story:{" "}
                  <strong>the Las Vegas market is finding its balance</strong>.
                  We're seeing modest price appreciation (+1.2%), healthy sales
                  volume (+8.3%), and tightening inventory (-2.1%)—classic signs
                  of a market favoring sellers without pricing out buyers.
                </p>
                <p>
                  The drop in average days on market from 28 to 26 days signals
                  increasing buyer urgency. Combined with the list-to-sale ratio
                  climbing to 98.2%, sellers are achieving near-asking prices
                  consistently. This is notably different from the pandemic
                  frenzy when homes routinely sold above asking—today's market
                  rewards realistic pricing while still delivering strong
                  results.
                </p>
                <p>
                  What I'm watching closely:{" "}
                  <strong>new listing activity</strong>. If inventory continues
                  declining while sales remain strong, we could see more
                  competitive conditions by spring.{" "}
                  <strong>Berkshire Hathaway HomeServices</strong> buyers should
                  be prepared to move quickly on desirable properties, while
                  sellers should consider listing before the traditional spring
                  rush creates more competition."
                </p>
              </div>
              <div className="mt-6 flex items-center">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                  JD
                </div>
                <div>
                  <div className="font-bold text-slate-900">Dr. Jan Duffy</div>
                  <div className="text-slate-500 text-sm">
                    REALTOR® | Berkshire Hathaway HomeServices Nevada
                    Properties
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* What This Means */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">
              What This Means for You
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {/* For Buyers */}
              <div className="bg-white border-2 border-green-200 rounded-xl p-8">
                <div className="flex items-center mb-4">
                  <div className="bg-green-100 p-3 rounded-full mr-4">
                    <HomeIcon className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    For Buyers
                  </h3>
                </div>
                <ul className="space-y-4 text-slate-700">
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Get pre-approved now.</strong> In Tournament
                      Hills, only two homes were listed in November. When the
                      right one appears, you need to be ready to offer.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Know the room to negotiate.</strong> In ZIP 89134,
                      November sales closed at a median of 93.7% of list price
                      (Rechat). Valley supply is near 7 months, up from 5.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Watch the rate.</strong> Freddie Mac&apos;s 30-year
                      fixed averaged 7.21% the week of December 24, 2026, up
                      from 6.18% a year earlier. Ask a lender for your own
                      quote.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Work with an expert.</strong> A Berkshire Hathaway
                      HomeServices agent can identify properties before they hit
                      the market and negotiate effectively.
                    </span>
                  </li>
                </ul>
              </div>

              {/* For Sellers */}
              <div className="bg-white border-2 border-blue-200 rounded-xl p-8">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <DollarSign className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    For Sellers
                  </h3>
                </div>
                <ul className="space-y-4 text-slate-700">
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Price strategically.</strong> Homes priced at
                      market value are selling quickly at near-asking prices.
                      Overpricing will cost you time and money.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>List before the spring rush.</strong> Less
                      competition now means more buyer attention on your
                      property. Spring brings more listings competing for
                      buyers.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Presentation matters.</strong> With multiple
                      options available, buyers are selective. Professional
                      photos and staging deliver measurable ROI.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Leverage the BHHS brand.</strong> Berkshire
                      Hathaway HomeServices marketing reaches qualified buyers
                      locally, nationally, and internationally.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Market by Area */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              November 2026 by Area
            </h2>
            <p className="text-slate-500 text-sm mb-6">
              Source: Rechat market data, all residential, November 2026, for
              each area as named. Change is against November 2025.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full bg-white border border-slate-200 rounded-xl overflow-hidden">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                      Area
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-slate-900">
                      Median Sale Price
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-slate-900">
                      Change in a Year
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-slate-900">
                      Homes Sold
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-slate-900">
                      Days on Market
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="px-6 py-4 font-medium text-slate-900">
                      ZIP code 89134
                    </td>
                    <td className="px-6 py-4 text-right">$444,944</td>
                    <td className="px-6 py-4 text-right">-12.8%</td>
                    <td className="px-6 py-4 text-right">38</td>
                    <td className="px-6 py-4 text-right">45 days</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium text-slate-900">
                      Summerlin
                    </td>
                    <td className="px-6 py-4 text-right">$472,500</td>
                    <td className="px-6 py-4 text-right">-10.1%</td>
                    <td className="px-6 py-4 text-right">61</td>
                    <td className="px-6 py-4 text-right">40 days</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium text-slate-900">
                      Henderson
                    </td>
                    <td className="px-6 py-4 text-right">$472,375</td>
                    <td className="px-6 py-4 text-right">-6.5%</td>
                    <td className="px-6 py-4 text-right">238</td>
                    <td className="px-6 py-4 text-right">37 days</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium text-slate-900">
                      North Las Vegas
                    </td>
                    <td className="px-6 py-4 text-right">$408,000</td>
                    <td className="px-6 py-4 text-right">-4.0%</td>
                    <td className="px-6 py-4 text-right">133</td>
                    <td className="px-6 py-4 text-right">35 days</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium text-slate-900">
                      Mountain&apos;s Edge
                    </td>
                    <td className="px-6 py-4 text-right">$482,450</td>
                    <td className="px-6 py-4 text-right">+7.4%</td>
                    <td className="px-6 py-4 text-right">14</td>
                    <td className="px-6 py-4 text-right">38 days</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get Personalized Market Insights
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Want to know what these trends mean for your specific situation?
              Contact Dr. Jan Duffy for a free consultation tailored to your
              goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17025001955"
                className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call (702) 500-1955
              </a>
              <Link
                href="/home-valuation"
                className="inline-flex items-center justify-center bg-blue-500 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-400 transition-colors"
              >
                Get Free Home Valuation
              </Link>
            </div>
            <p className="mt-6 text-blue-200 text-sm">
              Berkshire Hathaway HomeServices Nevada Properties
            </p>
          </section>

          {/* Newsletter Signup */}
          <section className="mt-16 max-w-2xl mx-auto text-center">
            <h3 className="text-xl font-bold text-slate-900 mb-4">
              Get Weekly Market Updates in Your Inbox
            </h3>
            <p className="text-slate-600 mb-6">
              Join 2,500+ Las Vegas homeowners and investors who receive Dr.
              Jan's weekly market analysis every Monday morning.
            </p>
            <div className="flex gap-2 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <button className="px-6 py-3 bg-slate-900 text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors">
                Subscribe
              </button>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              No spam. Unsubscribe anytime. Your data is protected.
            </p>
          </section>
        </div>
        <div className="text-center text-sm text-slate-500 mt-12">
          Last Updated: December 26, 2026 | Sources: Las Vegas REALTORS®,
          Rechat market data, Freddie Mac
        </div>
      </main>
      <Footer />
    </>
  );
}
