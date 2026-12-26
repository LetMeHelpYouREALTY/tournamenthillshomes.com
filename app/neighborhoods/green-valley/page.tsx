import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import {
  Phone,
  TreePine,
  ShoppingBag,
  GraduationCap,
  MapPin,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: '/neighborhoods/green-valley' },
  title: "Berkshire Hathaway HomeServices Green Valley | Henderson Real Estate",
  description:
    "Find Green Valley homes with Berkshire Hathaway HomeServices Nevada Properties. Dr. Jan Duffy covers Green Valley, one of Henderson's older master-planned areas. November 2026 median sale price $415,000 (Rechat). Call (702) 500-1955.",
  keywords: [
    "Berkshire Hathaway HomeServices Green Valley",
    "Green Valley homes for sale",
    "Green Valley Henderson",
    "Green Valley real estate",
    "Green Valley Ranch",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the current median home price in Green Valley?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In November 2026 the median sale price in Green Valley was $415,000, down 2.9% from a year earlier, with 18 homes sold and 171 listed for sale (Rechat market data, area \"Green Valley\").",
      },
    },
    {
      "@type": "Question",
      name: "How long do homes stay on the market in Green Valley?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Homes that sold in Green Valley in November 2026 had a median of 45 days on market; over the year, the monthly figure ranged from 17 to 45 days (Rechat market data).",
      },
    },
    {
      "@type": "Question",
      name: "What makes Green Valley different from newer Henderson communities?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Green Valley's older streets have mature trees and landscaping, and many lots are larger than in newer subdivisions. Homes are resales, so age, updates and HOA rules vary from street to street.",
      },
    },
    {
      "@type": "Question",
      name: "How have Green Valley prices changed?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The November 2026 median sale price was $415,000, down 2.9% from November 2025 (Rechat market data). Monthly medians swing because only 18 to 51 homes sell each month. Dr. Jan Duffy can pull recent sales for a specific street.",
      },
    },
  ],
};

export default function GreenValleyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="max-w-6xl mx-auto mb-6">
            <nav className="text-sm text-slate-500">
              <Link href="/" className="hover:text-blue-600">
                Home
              </Link>
              {" / "}
              <Link href="/neighborhoods" className="hover:text-blue-600">
                Neighborhoods
              </Link>
              {" / "}
              <span className="text-slate-900">Green Valley</span>
            </nav>
          </div>

          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Berkshire Hathaway HomeServices Nevada Properties
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Berkshire Hathaway HomeServices Green Valley
            </h1>
            <p className="text-xl text-slate-600">
              Henderson's original master-planned community. Find your Green
              Valley home with <strong>Berkshire Hathaway HomeServices</strong>{" "}
              and Dr. Jan Duffy.
            </p>
          </div>

          {/* Market Stats */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Green Valley Real Estate Market | November 2026
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">
                  $415,000
                </div>
                <div className="text-slate-300 text-sm">Median Sale Price</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">
                  45 Days
                </div>
                <div className="text-slate-300 text-sm">Days on Market</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">
                  171
                </div>
                <div className="text-slate-300 text-sm">Homes for Sale</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">
                  -2.9%
                </div>
                <div className="text-slate-300 text-sm">Change in a Year</div>
              </div>
            </div>
            <p className="text-slate-400 text-xs text-center mt-6">
              Source: Rechat market data, area “Green Valley”, all residential, November 2026.
            </p>
          </section>

          {/* Main Content */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Green Valley: Mature Henderson Neighborhoods Near The District
              </h2>
              <p>
                <strong>Green Valley</strong> is one of Henderson&apos;s older
                master-planned areas, with tree-lined streets, mature
                landscaping and a mix of townhomes and single-family homes.
                Many lots are larger than you&apos;ll find in newer
                subdivisions. The District at Green Valley Ranch is nearby for
                shopping and dining.
              </p>
              <p>
                <strong>
                  Berkshire Hathaway HomeServices Nevada Properties
                </strong>{" "}
                agents have been selling homes in Green Valley for years. Dr.
                Jan Duffy can show you which streets have mountain views, how
                HOA dues and rules differ, and how to check a home&apos;s school
                zoning with CCSD.
                This institutional knowledge, combined with the resources and
                reputation of BHHS, gives Green Valley buyers and sellers a
                distinct advantage.
              </p>

              {/* Community Highlights */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">
                Community Highlights
              </h3>
              <div className="grid md:grid-cols-2 gap-8 not-prose">
                <div className="bg-slate-50 p-6 rounded-xl">
                  <div className="flex items-center mb-4">
                    <TreePine className="h-8 w-8 text-blue-600 mr-3" />
                    <h4 className="font-bold text-slate-900 text-lg">
                      Mature Landscaping & Character
                    </h4>
                  </div>
                  <p className="text-slate-600">
                    Green Valley&apos;s older streets are lined with trees and
                    mature landscaping that newer subdivisions don&apos;t have
                    yet. The vegetation provides shade,
                    privacy, and a sense of permanence. Many homes feature
                    larger lots than you'll find in newer developments, with
                    mature fruit trees and professional landscaping.
                  </p>
                </div>
                <div className="bg-slate-50 p-6 rounded-xl">
                  <div className="flex items-center mb-4">
                    <ShoppingBag className="h-8 w-8 text-blue-600 mr-3" />
                    <h4 className="font-bold text-slate-900 text-lg">
                      The District at Green Valley Ranch
                    </h4>
                  </div>
                  <p className="text-slate-600">
                    The District is Henderson's premier outdoor shopping and
                    entertainment destination. This pedestrian-friendly center
                    features upscale retailers, diverse dining options, a luxury
                    movie theater, and regular community events. Green Valley
                    residents enjoy easy access to this lifestyle amenity that
                    draws visitors from across the valley.
                  </p>
                </div>
              </div>

              {/* School Districts */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">
                Schools in and Near Green Valley
              </h3>
              <div className="not-prose bg-white border border-slate-200 rounded-xl p-6">
                <p className="text-slate-700 mb-4">
                  Green Valley is in the Clark County School District. Schools
                  in and near the area include the ones below; zones change, so
                  check any address with CCSD&apos;s zoning search.
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">
                      Elementary Schools
                    </h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Elise L. Wolff Elementary</li>
                      <li>• C.T. Sewell Elementary</li>
                      <li>• Gordon McCaw Elementary</li>
                      <li>• John C. Vanderburg Elementary</li>
                      <li>• Gene Ward Elementary</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">
                      Middle & High Schools
                    </h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Green Valley High School</li>
                      <li>• Coronado High School</li>
                      <li>• Bob Miller Middle School</li>
                      <li>• Burkholder Middle School</li>
                      <li>• Greenspun Junior High</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">
                      Private Options
                    </h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Henderson International School</li>
                      <li>• Pinecrest Academy (Charter)</li>
                      <li>• Coral Academy of Science</li>
                      <li>• St. Peter the Apostle School</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Commute Times */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">
                Commute Times from Green Valley
              </h3>
              <div className="not-prose overflow-x-auto">
                <table className="w-full bg-white border border-slate-200 rounded-lg">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Destination
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Distance
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Drive Time
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Rush Hour
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="px-4 py-3">Las Vegas Strip</td>
                      <td className="px-4 py-3">10 miles</td>
                      <td className="px-4 py-3">15 min</td>
                      <td className="px-4 py-3">25-35 min</td>
                    </tr>
                    <tr className="bg-slate-50">
                      <td className="px-4 py-3">McCarran Airport (LAS)</td>
                      <td className="px-4 py-3">7 miles</td>
                      <td className="px-4 py-3">12 min</td>
                      <td className="px-4 py-3">18-25 min</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">Downtown Henderson</td>
                      <td className="px-4 py-3">3 miles</td>
                      <td className="px-4 py-3">8 min</td>
                      <td className="px-4 py-3">10-15 min</td>
                    </tr>
                    <tr className="bg-slate-50">
                      <td className="px-4 py-3">Summerlin</td>
                      <td className="px-4 py-3">20 miles</td>
                      <td className="px-4 py-3">25 min</td>
                      <td className="px-4 py-3">35-50 min</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">Lake Mead</td>
                      <td className="px-4 py-3">18 miles</td>
                      <td className="px-4 py-3">22 min</td>
                      <td className="px-4 py-3">25-30 min</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Local Amenities */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">
                Shopping, Dining & Recreation
              </h3>
              <div className="not-prose grid md:grid-cols-2 gap-6">
                <div className="bg-slate-50 rounded-xl p-6">
                  <h5 className="font-bold text-slate-900 mb-3">
                    Shopping & Entertainment
                  </h5>
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li>
                      <strong>The District at Green Valley Ranch:</strong>{" "}
                      Premier outdoor shopping with Anthropologie, Crate &
                      Barrel, REI, and 60+ shops.
                    </li>
                    <li>
                      <strong>Green Valley Ranch Resort:</strong> Casino, spa,
                      multiple restaurants, concert venue.
                    </li>
                    <li>
                      <strong>Trader Joe's & Whole Foods:</strong> Both
                      locations within 5 minutes of most Green Valley homes.
                    </li>
                    <li>
                      <strong>Galleria at Sunset:</strong> 10-minute drive to
                      major mall with Macy's, Dillard's, 140+ stores.
                    </li>
                  </ul>
                </div>
                <div className="bg-slate-50 rounded-xl p-6">
                  <h5 className="font-bold text-slate-900 mb-3">
                    Parks & Recreation
                  </h5>
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li>
                      <strong>Whitney Mesa Recreation Area:</strong> Dog park,
                      trails, mountain views.
                    </li>
                    <li>
                      <strong>Paseo Verde Park:</strong> 19-acre park with
                      splash pad, tennis courts, playground.
                    </li>
                    <li>
                      <strong>Green Valley Athletic Club:</strong> Full-service
                      gym with pools, tennis, dining.
                    </li>
                    <li>
                      <strong>Legacy Golf Club:</strong> Challenging 18-hole
                      public course designed by Arthur Hills.
                    </li>
                  </ul>
                </div>
              </div>

              <p className="mt-8">
                In November 2026, Green Valley had{" "}
                <strong>171 homes for sale</strong> and 18 sales at a median
                of <strong>$415,000</strong>, down 2.9% from a year earlier,
                with a median of <strong>45 days on market</strong> (Rechat
                market data). Homes range from townhomes to larger
                single-family homes on bigger lots.
              </p>
              <p>
                Working with a <strong>Berkshire Hathaway HomeServices</strong>{" "}
                agent in Green Valley means understanding the subtle differences
                between Green Valley proper, Green Valley Ranch, and Green
                Valley South. Each area has distinct characteristics, price
                points, and lifestyle offerings. Dr. Jan Duffy helps buyers
                navigate these nuances and find the right fit—whether that&apos;s a
                two-bedroom townhome, a single-story home, or a larger home on
                a bigger lot.
              </p>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Green Valley offers something newer communities can't
                replicate—35 years of older neighborhoods, proven schools,
                and a real sense of community. When clients tell me they want
                tree-lined streets and neighbors who know each other's names, I
                show them Green Valley. It's the original, and still one of the
                best."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, Berkshire Hathaway HomeServices Nevada
                Properties
              </cite>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Frequently Asked Questions About Green Valley Real Estate
            </h2>
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What is the current median home price in Green Valley?
                </h3>
                <p className="text-slate-600">
                  In November 2026 the median sale price in Green Valley was
                  $415,000, down 2.9% from a year earlier, with 18 homes sold
                  and 171 listed for sale (Rechat market data, area
                  &ldquo;Green Valley&rdquo;).
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  How long do homes stay on the market in Green Valley?
                </h3>
                <p className="text-slate-600">
                  Homes that sold in Green Valley in November 2026 had a median
                  of 45 days on market; over the year, the monthly figure
                  ranged from 17 to 45 days (Rechat market data).
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What makes Green Valley different from newer Henderson
                  communities?
                </h3>
                <p className="text-slate-600">
                  Green Valley&apos;s older streets have mature trees and
                  landscaping, and many lots are larger than in newer
                  subdivisions. Homes are resales, so age, updates and HOA
                  rules vary from street to street.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  How have Green Valley prices changed?
                </h3>
                <p className="text-slate-600">
                  The November 2026 median sale price was $415,000, down 2.9%
                  from November 2025 (Rechat market data). Monthly medians
                  swing because only 18 to 51 homes sell each month. Dr. Jan
                  Duffy can pull recent sales for a specific street.
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Discover Green Valley Living
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Contact Dr. Jan Duffy, your Berkshire Hathaway HomeServices Green
              Valley specialist, for expert guidance in Henderson's most
              community.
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
        <div className="text-center text-sm text-slate-500 mt-8">
          Last Updated: December 26, 2026
        </div>
      </main>
      <Footer />
    </>
  );
}
