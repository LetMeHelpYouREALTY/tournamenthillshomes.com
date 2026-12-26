import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import {
  Phone,
  Plane,
  MapPin,
  Users,
  CheckCircle,
  Sun,
  DollarSign,
  Building,
  Home,
  School,
  ArrowRight,
  Car,
  Shield,
  Globe,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: '/relocation' },
  title: "Relocating to Las Vegas | Berkshire Hathaway HomeServices",
  description:
    "Moving to Las Vegas? Dr. Jan Duffy at Berkshire Hathaway HomeServices Nevada Properties provides comprehensive relocation services. Schools, neighborhoods, cost of living. Call (702) 500-1955.",
  keywords: [
    "relocating to Las Vegas",
    "moving to Las Vegas",
    "Las Vegas relocation services",
    "moving to Henderson Nevada",
    "California to Las Vegas",
    "Las Vegas relocation agent",
    "moving from California to Nevada",
    "Las Vegas real estate relocation",
  ],
};

const relocationSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Las Vegas Relocation Services",
  provider: {
    "@type": "RealEstateAgent",
    name: "Dr. Jan Duffy - Berkshire Hathaway HomeServices Nevada Properties",
    telephone: "+17025001955",
  },
  areaServed: "Las Vegas, Henderson, Summerlin, Clark County NV",
  serviceType: "Relocation Services",
};

const popularRelocationAreas = [
  {
    name: "Summerlin",
    best: "Parks, trails, golf, Red Rock Canyon",
    highlights:
      "300+ parks, 200+ miles of trails, Red Rock Canyon next door, Downtown Summerlin",
    from: "$472,500 median, Nov 2026",
  },
  {
    name: "Henderson",
    best: "Condos to custom homes, city parks",
    highlights:
      "Public crime maps online, city parks and libraries, Lake Las Vegas, many master plans",
    from: "$472,375 median, Nov 2026",
  },
  {
    name: "Green Valley",
    best: "Mature landscaping, larger lots",
    highlights:
      "Mature landscaping, golf, shopping and dining at The District, Henderson location",
    from: "$415,000 median, Nov 2026",
  },
  {
    name: "Skye Canyon",
    best: "Newer homes, more bedrooms",
    highlights:
      "Newer construction, mountain trail access, Skye Center pools and courts",
    from: "$549,000 median, Nov 2026",
  },
  {
    name: "Southern Highlands",
    best: "Golf course lots, guard-gated sections",
    highlights:
      "Guard-gated sections, golf, mountain views",
    from: "$1.07M average, 12 mo.",
  },
  {
    name: "Inspirada",
    best: "Community pools, trails",
    highlights:
      "Resort-style pools, trails, homes from several builders, Henderson location",
    from: "$500,000 median, Nov 2026",
  },
];

const relocationServices = [
  "Personalized neighborhood matching based on your priorities",
  "School district research and tour coordination",
  "Virtual home tours before you arrive",
  "Coordination with your current BHHS agent",
  "Cost of living and budget comparison",
  "Commute time analysis to your workplace",
  "Community and lifestyle matching",
  "Moving company referrals and coordination",
  "Utility setup assistance and provider recommendations",
  "Local service provider recommendations",
  "HOA and community fee analysis",
  "Property tax comparison by area",
];

export default function RelocationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(relocationSchema) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Berkshire Hathaway HomeServices Nevada Properties
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Relocating to Las Vegas?
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              <strong>Berkshire Hathaway HomeServices</strong> makes your move
              seamless. With 50,000+ agents nationwide, we coordinate your
              relocation from anywhere in the country. Whether you're moving
              from California, the Midwest, or across the globe, Dr. Jan Duffy
              provides comprehensive relocation services to ensure your
              transition is stress-free.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-500">
              <span className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" /> 50,000+
                Agent Network
              </span>
              <span className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" /> Virtual
                Home Tours
              </span>
              <span className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" /> School
                Research
              </span>
            </div>
          </div>

          {/* Why Las Vegas */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-center">
              Why People Are Moving to Las Vegas
            </h2>
            <p className="text-slate-300 text-center max-w-3xl mx-auto mb-8">
              People move to Southern Nevada from across the country for work,
              weather, taxes and housing. Here&apos;s what draws them.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <DollarSign className="h-12 w-12 text-green-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">No State Income Tax</h3>
                <p className="text-slate-400 text-sm">
                  Nevada has no state personal income tax
                </p>
              </div>
              <div className="text-center">
                <Sun className="h-12 w-12 text-yellow-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">300+ Days of Sunshine</h3>
                <p className="text-slate-400 text-sm">
                  Year-round outdoor lifestyle with golf, hiking, and recreation
                </p>
              </div>
              <div className="text-center">
                <Building className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">Affordable Housing</h3>
                <p className="text-slate-400 text-sm">
                  Valley single-family median of $476,000 in November 2026 (Las
                  Vegas REALTORS®)
                </p>
              </div>
              <div className="text-center">
                <Users className="h-12 w-12 text-purple-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">Growing Economy</h3>
                <p className="text-slate-400 text-sm">
                  Sports, tech, healthcare, and entertainment job growth
                </p>
              </div>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
              Expert Relocation Guidance
            </h2>
            <div className="bg-slate-50 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Moving to a new city is stressful enough. I handle everything
                from neighborhood tours to school research to contractor
                referrals so you can focus on your new beginning. And because
                Berkshire Hathaway HomeServices has agents nationwide, I can
                coordinate with your agent back home to make the transition
                seamless. My goal is to make Las Vegas feel like home before you
                even arrive."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, BHHS Nevada Properties | Serving Las Vegas
                Since 2008
              </cite>
            </div>
          </section>

          {/* Relocation Services */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Comprehensive Relocation Services
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Relocating involves much more than just finding a home. Dr. Jan
              Duffy provides end-to-end relocation services that address every
              aspect of your move, from neighborhood selection to utility setup
              and local provider recommendations.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {relocationServices.map((service) => (
                <div
                  key={service}
                  className="flex items-center bg-white p-4 rounded-lg border border-slate-200"
                >
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700 text-sm">{service}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Neighborhoods */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Popular Relocation Destinations
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Choosing the right neighborhood is crucial for a successful
              relocation. Each Las Vegas community offers a unique lifestyle,
              price point, and amenities. Dr. Jan helps you identify which area
              matches your priorities—whether that's square footage, commute
              times, outdoor access, or HOA dues. Prices are Rechat market
              data for each area as named.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularRelocationAreas.map((area) => (
                <div
                  key={area.name}
                  className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-slate-900">
                      {area.name}
                    </h3>
                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">
                      {area.from}
                    </span>
                  </div>
                  <p className="text-sm text-blue-600 mb-3">
                    Features: {area.best}
                  </p>
                  <p className="text-slate-600 text-sm">{area.highlights}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                href="/neighborhoods"
                className="text-blue-600 hover:text-blue-700 font-semibold inline-flex items-center"
              >
                Explore All Neighborhoods{" "}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </div>
          </section>

          {/* School Information */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Las Vegas Schools & Education
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Las Vegas has public (Clark County School District), charter,
              and private schools. Dr. Jan can help you check which schools a
              specific address is zoned for.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center">
                  <School className="h-5 w-5 text-blue-600 mr-2" />
                  School Attendance Zones
                </h3>
                <ul className="space-y-2 text-slate-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>
                      <strong>Summerlin:</strong> Palo Verde HS, West Career &
                      Tech Academy
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>
                      <strong>Henderson:</strong> Coronado HS, Green Valley HS,
                      The Meadows
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>
                      <strong>Private:</strong> The Meadows, Bishop Gorman,
                      Faith Lutheran
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center">
                  <Home className="h-5 w-5 text-blue-600 mr-2" />
                  School Research Services
                </h3>
                <ul className="space-y-2 text-slate-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Links to CCSD and Nevada school information</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>
                      Zoned school identification for specific addresses
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Magnet and charter school options</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Lists of private schools in the area</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Coming From California */}
          <section className="mb-16 bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-center">
              Moving from California?
            </h2>
            <p className="text-blue-100 text-center max-w-3xl mx-auto mb-8">
              California to Nevada is one of the most popular relocation routes
              in the country. Buyers come for lower costs and no state
              personal income tax. Here&apos;s what to compare.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-lg mb-3">What You'll Save</h3>
                <ul className="space-y-2 text-blue-100">
                  <li>
                    • <strong>State income tax:</strong> Nevada has none
                  </li>
                  <li>
                    • <strong>Home prices:</strong> valley single-family median
                    $476,000 (November 2026, Las Vegas REALTORS®)
                  </li>
                  <li>
                    • <strong>Property taxes:</strong> Typically lower rates
                  </li>
                  <li>
                    • <strong>Taxes:</strong> ask a tax adviser what you would
                    save on your own income
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-3">What You'll Gain</h3>
                <ul className="space-y-2 text-blue-100">
                  <li>
                    • <strong>More home:</strong> often more space for your
                    budget
                  </li>
                  <li>
                    • <strong>Short commutes:</strong> 20-30 min vs 60+ in CA
                  </li>
                  <li>
                    • <strong>Outdoor recreation:</strong> Red Rock, Lake Mead,
                    skiing
                  </li>
                  <li>
                    • <strong>Entertainment:</strong> World-class dining, shows,
                    sports
                  </li>
                  <li>
                    • <strong>Easy visits back:</strong> 4-hour drive, 1-hour
                    flight to SoCal
                  </li>
                </ul>
              </div>
            </div>
            <div className="text-center mt-8">
              <Link
                href="/buyers/california-relocator"
                className="inline-flex items-center bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                California Relocator Guide{" "}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </div>
          </section>

          {/* BHHS Network */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              The Berkshire Hathaway HomeServices Advantage
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              With 50,000+ agents in 1,500+ offices worldwide, Berkshire
              Hathaway HomeServices provides seamless coordination for
              relocations. Your agent back home can connect directly with Dr.
              Jan to ensure a smooth transition—no gaps, no miscommunication.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-slate-50 rounded-xl">
                <Globe className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Nationwide Network</h3>
                <p className="text-slate-600 text-sm">
                  Seamless referrals from any BHHS agent in the country directly
                  to Dr. Jan
                </p>
              </div>
              <div className="text-center p-6 bg-slate-50 rounded-xl">
                <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">
                  Coordinated Transactions
                </h3>
                <p className="text-slate-600 text-sm">
                  Sell your current home and buy in Las Vegas with coordinated
                  timelines
                </p>
              </div>
              <div className="text-center p-6 bg-slate-50 rounded-xl">
                <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Trusted Referrals</h3>
                <p className="text-slate-600 text-sm">
                  Not using BHHS? Dr. Jan can recommend a trusted agent in your
                  area
                </p>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Relocation Frequently Asked Questions
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Moving to a new city raises many questions. Here are answers to
              the most common concerns from people relocating to Las Vegas.
            </p>
            <div className="space-y-4">
              {[
                {
                  q: "Can you help me find a home before I move?",
                  a: "Absolutely. Dr. Jan provides virtual tours, video walkthroughs, and detailed neighborhood analysis so you can purchase confidently before relocating. Many clients buy their Las Vegas home without ever visiting in person until closing day.",
                },
                {
                  q: "Which Las Vegas areas should I look at when relocating?",
                  a: "Summerlin, Henderson (including Green Valley and Inspirada) and Skye Canyon are popular for their parks, trails and newer homes. Compare square footage, lot size, HOA dues and commute times, and check school zoning for any address with CCSD. Dr. Jan can match you with areas that fit your budget and commute.",
                },
                {
                  q: "How does the cost of living compare to California?",
                  a: "The biggest differences are Nevada's lack of a state personal income tax and lower home prices: the valley single-family median was $476,000 in November 2026 (Las Vegas REALTORS®). Ask a tax adviser what you would save on your own income.",
                },
                {
                  q: "Do you help coordinate the sale of my current home too?",
                  a: "Yes! Through the BHHS referral network, Dr. Jan can connect you with a trusted agent in your current city. This coordination ensures both transactions stay on track with synchronized timelines for a seamless transition.",
                },
                {
                  q: "What's the job market like in Las Vegas?",
                  a: "Las Vegas has diversified beyond gaming and hospitality. Major growth sectors include healthcare (Intermountain Health, UMC), technology (Switch, various startups), sports (Raiders, Golden Knights, Aces), logistics (Amazon), and professional services. The economy is growing faster than the national average.",
                },
                {
                  q: "Where can I see crime data for a Las Vegas neighborhood?",
                  a: "Crime data is public. Henderson Police and LVMPD both publish crime maps online, so you can look up any address yourself.",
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
          <section className="text-center bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Planning Your Move to Las Vegas?
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Let Dr. Jan Duffy and Berkshire Hathaway HomeServices make your
              relocation stress-free. Whether you're moving next month or
              exploring options, a free consultation can help you understand the
              Las Vegas market and plan your transition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17025001955"
                className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call (702) 500-1955
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-slate-700 hover:bg-slate-600 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors"
              >
                Schedule Consultation
              </Link>
            </div>
            <p className="mt-4 text-slate-400 text-sm">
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
