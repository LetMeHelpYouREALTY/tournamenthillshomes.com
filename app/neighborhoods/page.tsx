import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import { MapPin, Phone, Home, Users, GraduationCap } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: '/neighborhoods' },
  title: "Las Vegas Neighborhoods | Berkshire Hathaway HomeServices",
  description:
    "Explore Las Vegas and Henderson neighborhoods with Dr. Jan Duffy at Berkshire Hathaway HomeServices Nevada Properties. Summerlin, Henderson, The Ridges, Southern Highlands & more.",
  keywords: [
    "Las Vegas neighborhoods",
    "Henderson communities",
    "Summerlin real estate",
    "Las Vegas neighborhood guide",
    "where to live Las Vegas",
  ],
};

const neighborhoods = [
  {
    name: "Tournament Hills",
    slug: "tournament-hills",
    price: "$4.01M",
    priceNote: "12-mo average, 4 sales",
    description:
      "134 guard-gated custom homes beside the private TPC Summerlin course in The Hills South village",
    highlights: ["TPC Summerlin", "Guard-Gated", "Custom Homes", "89134"],
    features: "Custom homes, golf frontage, guard gate",
  },
  {
    name: "Summerlin",
    slug: "summerlin",
    price: "$472,500",
    priceNote: "Median, Nov 2026",
    description:
      "22,500-acre master plan on the west side of Las Vegas, next to Red Rock Canyon",
    highlights: ["300+ Parks", "200+ Miles of Trails", "Red Rock Views", "Downtown Summerlin"],
    features: "Parks, trails, golf, Red Rock Canyon access",
  },
  {
    name: "Henderson",
    slug: "henderson",
    price: "$472,375",
    priceNote: "Median, Nov 2026",
    description:
      "Nevada's second-largest city, with master-planned neighborhoods and Lake Las Vegas",
    highlights: ["Public Crime Maps", "City Parks", "Lake Las Vegas", "Green Valley"],
    features: "Condos to custom homes, city parks, commutes to the airport",
  },
  {
    name: "Green Valley",
    slug: "green-valley",
    price: "$415,000",
    priceNote: "Median, Nov 2026",
    description:
      "Henderson neighborhoods with mature landscaping near The District at Green Valley Ranch",
    highlights: ["Golf Courses", "Walking Trails", "The District", "Mature Trees"],
    features: "Mature landscaping, larger lots, townhomes and single-family homes",
  },
  {
    name: "The Ridges",
    slug: "the-ridges",
    price: "$3.34M",
    priceNote: "12-mo average, 56 sales",
    description:
      "Guard-gated Summerlin community of semi-custom and custom homes and lots",
    highlights: ["Guard-Gated", "Custom Homes", "Bear's Best Golf", "Strip Views"],
    features: "Custom homes, large lots, guard gate",
  },
  {
    name: "Southern Highlands",
    slug: "southern-highlands",
    price: "$1.07M",
    priceNote: "12-mo average, 264 sales",
    description:
      "Southwest master-planned community with golf, guard-gated sections and mountain views",
    highlights: ["Golf Community", "Guard-Gated Sections", "Mountain Views", "Parks"],
    features: "Golf course lots, 4–5 bedroom homes, guard-gated sections",
  },
  {
    name: "North Las Vegas",
    slug: "north-las-vegas",
    price: "$408,000",
    priceNote: "Median, Nov 2026",
    description:
      "Growing city with newer subdivisions and prices below the valley median",
    highlights: ["New Construction", "Below Valley Median", "Growing Area", "Parks Nearby"],
    features: "Newer homes, builder communities, I-215 access",
  },
  {
    name: "Skye Canyon",
    slug: "skye-canyon",
    price: "$549,000",
    priceNote: "Median, Nov 2026",
    description:
      "Newer master-planned community in northwest Las Vegas with mountain views",
    highlights: ["New Homes", "Mountain Views", "Skye Center", "Trails"],
    features: "Newer homes, Skye Center pools and courts, trails",
  },
  {
    name: "Centennial Hills",
    slug: "centennial-hills",
    price: "$470,000",
    priceNote: "Median, Nov 2026",
    description:
      "Northwest Las Vegas area along US-95 with mountain views and city parks",
    highlights: ["Mountain Access", "Parks", "Shopping"],
    features: "Mature landscaping, Centennial Center shopping, US-95 access",
  },
  {
    name: "Inspirada",
    slug: "inspirada",
    price: "$500,000",
    priceNote: "Median, Nov 2026",
    description:
      "Henderson master-planned community with community pools, trails and parks",
    highlights: ["Resort Pools", "Walking Trails", "New Construction", "Parks"],
    features: "Community pools, trails, homes from several builders",
  },
  {
    name: "Mountains Edge",
    slug: "mountains-edge",
    price: "$482,450",
    priceNote: "Median, Nov 2026",
    description:
      "Southwest Las Vegas master plan with Exploration Peak Park and mountain views",
    highlights: ["Mountain Views", "Exploration Peak Park", "Trails", "I-215 Access"],
    features: "Parks and trails, mountain views, I-215 access",
  },
];

export default function NeighborhoodsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Berkshire Hathaway HomeServices Nevada Properties
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Las Vegas & Henderson Neighborhoods
            </h1>
            <p className="text-xl text-slate-600">
              Explore Southern Nevada communities with Dr. Jan Duffy, your{" "}
              <strong>Berkshire Hathaway HomeServices</strong> neighborhood
              guide. Prices are from Rechat market data: November 2026 medians,
              or 12-month averages (December 2025 – November 2026) where too
              few homes sell for a monthly median.
            </p>
          </div>

          {/* Neighborhood Grid */}
          <section className="mb-16 max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {neighborhoods.map((neighborhood) => (
                <Link
                  key={neighborhood.slug}
                  href={`/neighborhoods/${neighborhood.slug}`}
                  className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg transition-all hover:border-blue-300 group"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {neighborhood.name}
                      </h2>
                      <p className="text-sm text-slate-500">
                        {neighborhood.features}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-slate-900">
                        {neighborhood.price}
                      </div>
                      <div className="text-xs text-slate-500">
                        {neighborhood.priceNote}
                      </div>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm mb-4">
                    {neighborhood.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {neighborhood.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="bg-slate-100 text-slate-700 text-xs px-2 py-1 rounded"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-slate-50 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Every Las Vegas neighborhood has its own personality. Whether
                you want the parks of Summerlin, the established
                charm of Green Valley, or the luxury of The Ridges, I'll help
                you find the community that matches your lifestyle. That's the
                Berkshire Hathaway HomeServices difference—personalized guidance
                backed by local expertise."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, BHHS Nevada Properties
              </cite>
            </div>
          </section>

          {/* Neighborhood Services */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Neighborhood Services
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-2">Area Tours</h3>
                <p className="text-slate-400 text-sm">
                  Personalized neighborhood tours to help you experience each
                  community firsthand
                </p>
              </div>
              <div className="text-center">
                <GraduationCap className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-2">School Research</h3>
                <p className="text-slate-400 text-sm">
                  Help checking any home&apos;s school zoning with the Clark
                  County School District
                </p>
              </div>
              <div className="text-center">
                <Home className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-2">Home Matching</h3>
                <p className="text-slate-400 text-sm">
                  Find homes that match your criteria in the neighborhoods you
                  love
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Need Help Choosing a Neighborhood?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Dr. Jan Duffy knows every Las Vegas community inside and out. Call
              for personalized neighborhood recommendations.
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
