import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import { Phone } from "lucide-react";
import type { Metadata } from "next";
import { agentInfo } from "@/lib/site-config";
import {
  tournamentHillsAllFaqs,
  tournamentHillsFaqs,
  tournamentHillsPeopleAlsoSearchFaqs,
} from "@/lib/tournament-hills-content";
import SchemaScript from "@/components/SchemaScript";
import {
  generateFAQSchema,
  generateWebPageSchema,
  combineSchemas,
} from "@/lib/schema";

export const metadata: Metadata = {
  alternates: { canonical: '/faq' },
  title: "Tournament Hills FAQ | Las Vegas Real Estate | Dr. Jan Duffy",
  description:
    "FAQ about Tournament Hills homes for sale, TPC Summerlin luxury real estate, and working with Dr. Jan Duffy at Berkshire Hathaway HomeServices Nevada Properties. Call (702) 500-1955.",
  keywords: [
    "Tournament Hills FAQ",
    "TPC Summerlin real estate questions",
    "Tournament Hills homes for sale",
    "Berkshire Hathaway HomeServices FAQ",
    "Las Vegas luxury real estate",
  ],
};

const faqCategories = [
  {
    title: "Tournament Hills & TPC Summerlin",
    faqs: tournamentHillsFaqs.map((faq) => ({
      q: faq.question,
      a: faq.answer,
    })),
  },
  {
    title: "People Also Search For — Tournament Hills Summerlin",
    faqs: tournamentHillsPeopleAlsoSearchFaqs.map((faq) => ({
      q: faq.question,
      a: faq.answer,
    })),
  },
  {
    title: "About Berkshire Hathaway HomeServices",
    faqs: [
      {
        q: "Why should I choose a Berkshire Hathaway HomeServices agent?",
        a: "Berkshire Hathaway HomeServices is the only real estate brand backed by Warren Buffett's Berkshire Hathaway Inc. This means unmatched financial stability, ethical standards, and a global referral network of 50,000+ agents. When you're making the biggest purchase of your life, that trust matters.",
      },
      {
        q: "Is Berkshire Hathaway HomeServices owned by Warren Buffett?",
        a: "Berkshire Hathaway HomeServices is part of HSF Affiliates LLC, a joint venture of Berkshire Hathaway Inc. (Warren Buffett's company) and HomeServices of America. The brand carries the trusted Berkshire Hathaway name and upholds its values.",
      },
      {
        q: "What areas does BHHS Nevada Properties serve?",
        a: "BHHS Nevada Properties serves all of Las Vegas, Henderson, North Las Vegas, and surrounding areas, with specialized expertise in Summerlin, The Ridges, Skye Canyon, Southern Highlands, Green Valley, Inspirada, and all Henderson communities.",
      },
      {
        q: "Does using a Berkshire Hathaway agent cost more?",
        a: "No. Commission rates are negotiable and comparable to other brokerages. The value you receive—global marketing exposure, trusted brand recognition, and experienced agents—often helps homes sell faster and for more money.",
      },
    ],
  },
  {
    title: "Buying a Home in Las Vegas",
    faqs: [
      {
        q: "How long does the home buying process take?",
        a: "Typically 30-45 days from offer acceptance to closing. Cash purchases can close in as little as 7-14 days. The timeline depends on financing, inspections, and contingencies.",
      },
      {
        q: "Do I need a pre-approval before looking at homes?",
        a: "Yes, a pre-approval letter is essential. It shows sellers you're serious and gives you a clear budget. Dr. Jan can connect you with trusted local lenders who offer competitive rates.",
      },
      {
        q: "How much do I need for a down payment?",
        a: "Down payment requirements vary: FHA loans require 3.5%, conventional loans typically 3-20%, and VA/USDA loans may require 0% down. Dr. Jan can connect you with lenders who specialize in various loan programs.",
      },
      {
        q: "Is now a good time to buy in Las Vegas?",
        a: "Yes. With more inventory, returning negotiating power, and stable interest rates, buyers have more options than they've had in years. Well-priced homes still move quickly, but you won't face the bidding wars of 2021-2022.",
      },
      {
        q: "Does BHHS help with new construction homes?",
        a: "Yes! BHHS agents provide free buyer representation for new construction purchases from builders like Toll Brothers, Lennar, and Century Communities—the builder pays the commission, not you. Having representation protects your interests.",
      },
    ],
  },
  {
    title: "Selling Your Home",
    faqs: [
      {
        q: "What is my home worth in today's market?",
        a: "Home values depend on location, condition, size, and recent comparable sales. Dr. Jan provides free, comprehensive home valuations using current MLS data and her expertise serving Las Vegas since 2008.",
      },
      {
        q: "How long will it take to sell my home?",
        a: "Timing depends on pricing, condition, and how your home compares to other listings in Tournament Hills and nearby Summerlin communities. Dr. Jan Duffy reviews recent activity and buyer feedback so you can set expectations and adjust strategy if needed.",
      },
      {
        q: "What do I need to do to prepare my home for sale?",
        a: "Dr. Jan provides a personalized preparation checklist for every listing. Generally, decluttering, minor repairs, fresh paint, and professional photography are the highest-ROI improvements.",
      },
      {
        q: "How does Berkshire Hathaway market my home?",
        a: "BHHS provides world-class marketing including professional photography, virtual tours, MLS syndication to 100+ websites, social media promotion, the BHHS global network exposure, and targeted digital advertising.",
      },
      {
        q: "Should I wait for prices to go higher?",
        a: "Market conditions shift over time, and timing the market is difficult. Most sellers do better by listing when they are ready rather than waiting for a perfect peak. Dr. Jan Duffy can provide a personalized market analysis for your Tournament Hills home to help you decide.",
      },
    ],
  },
  {
    title: "Investment Properties",
    faqs: [
      {
        q: "Is Las Vegas good for real estate investing?",
        a: "It can be, depending on the property and your goals. Nevada has no state income tax, but rents, HOA rental rules and short-term rental rules differ by area. Dr. Jan can pull recent sales and rental listings for the areas you are considering.",
      },
      {
        q: "What kind of returns can I expect?",
        a: "Returns vary by property, price, rent, HOA dues, taxes and financing, so there is no typical figure we can promise. Dr. Jan can run the numbers for a specific property with you.",
      },
      {
        q: "Does BHHS help with rental properties?",
        a: "Yes. Dr. Jan specializes in investment properties and can help identify opportunities, analyze returns, and connect you with property management resources.",
      },
    ],
  },
  {
    title: "Relocating to Las Vegas",
    faqs: [
      {
        q: "Can BHHS help with relocations?",
        a: "Absolutely! Our global network of 50,000+ agents makes relocations seamless. Dr. Jan can coordinate with BHHS agents in your current city while providing expert guidance on Las Vegas neighborhoods, schools, and communities.",
      },
      {
        q: "How do I choose a Las Vegas neighborhood?",
        a: "Start with the features you need: square footage, bedrooms, lot size, parks and trails nearby, commute times and HOA dues. Summerlin, Henderson (Green Valley, Inspirada) and Centennial Hills differ on all of these. Check school zoning for any address with CCSD. Dr. Jan can match neighborhoods to your list and budget.",
      },
      {
        q: "How is the cost of living in Las Vegas?",
        a: "Las Vegas offers lower costs than most major metros, especially California. No state income tax, affordable housing compared to coastal cities, and reasonable utility costs make it attractive for relocators.",
      },
    ],
  },
  {
    title: "Working with Dr. Jan Duffy",
    faqs: [
      {
        q: "What is Dr. Jan Duffy's experience?",
        a: "Dr. Jan has been serving Las Vegas since 2008, with $127M+ in closed transactions and 500+ satisfied clients. She specializes in residential, luxury, investment, and relocation services throughout Southern Nevada.",
      },
      {
        q: "How do I contact Dr. Jan Duffy?",
        a: `Call or text (702) 500-1955 or email ${agentInfo.email}. Berkshire Hathaway HomeServices Nevada Properties, License S.0197614.LLC.`,
      },
      {
        q: "What areas does Dr. Jan cover?",
        a: "Dr. Jan serves all of Las Vegas, Henderson, Summerlin, Green Valley, North Las Vegas, Southern Highlands, Skye Canyon, Centennial Hills, The Ridges, Tournament Hills, and surrounding communities.",
      },
    ],
  },
];

// Flatten all FAQs for schema generation
const allFaqs = faqCategories.flatMap((category) =>
  category.faqs.map((faq) => ({
    question: faq.q,
    answer: faq.a,
  })),
);

// Combined page schemas including all FAQs
const pageSchemas = combineSchemas(
  generateWebPageSchema({
    name: "Frequently Asked Questions | Berkshire Hathaway HomeServices Las Vegas",
    description:
      "Comprehensive FAQ about Las Vegas real estate, buying, selling, investing, and working with Dr. Jan Duffy at Berkshire Hathaway HomeServices Nevada Properties.",
    url: "/faq",
    dateModified: "2026-12-26",
  }),
  generateFAQSchema(allFaqs),
);

export default function FAQPage() {
  return (
    <>
      {/* Combined JSON-LD Schema: Breadcrumb + WebPage + FAQPage (all categories) */}
      <SchemaScript schema={pageSchemas} id="faq-page-schema" />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Berkshire Hathaway HomeServices Nevada Properties
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-slate-600">
              Everything you need to know about working with{" "}
              <strong>Berkshire Hathaway HomeServices</strong> in Las Vegas
            </p>
          </div>

          {/* FAQ Categories */}
          <div className="max-w-4xl mx-auto space-y-12">
            {faqCategories.map((category) => (
              <section key={category.title}>
                <h2 className="text-2xl font-bold text-slate-900 mb-6 pb-2 border-b border-slate-200">
                  {category.title}
                </h2>
                <div className="space-y-4">
                  {category.faqs.map((faq, index) => (
                    <div key={index} className="bg-slate-50 rounded-lg p-6">
                      <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
                      <p className="text-slate-600">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* CTA */}
          <section className="mt-16 text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Still Have Questions?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Dr. Jan Duffy is happy to answer any questions about Las Vegas
              real estate or working with Berkshire Hathaway HomeServices.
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
      </main>
      <Footer />
    </>
  );
}
