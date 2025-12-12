"use client"

import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

const faqs = [
    {
        question: "What is fractional real estate investing?",
        answer:
            "Fractional real estate investing allows you to own a portion (or fraction) of a property by purchasing shares. This makes real estate investment accessible with much lower capital requirements than traditional property ownership.",
    },
    {
        question: "How much money do I need to start investing?",
        answer:
            "You can start investing with as little as $20. Each property has shares available at different price points, making it accessible to investors of all levels.",
    },
    {
        question: "How do I earn returns on my investment?",
        answer:
            "You earn returns in two ways: 1) Quarterly dividend payments from rental income, and 2) Property appreciation when the property value increases over time.",
    },
    {
        question: "Can I sell my shares?",
        answer:
            "Yes, shares can be sold on our secondary marketplace, though liquidity may vary depending on demand. We're continuously working to improve liquidity options for our investors.",
    },
    {
        question: "Who manages the properties?",
        answer:
            "All properties are professionally managed by our experienced property management team. This includes tenant screening, maintenance, rent collection, and all day-to-day operations.",
    },
    {
        question: "What are the risks involved?",
        answer:
            "Like all investments, real estate carries risks including property value depreciation, vacancy periods, unexpected maintenance costs, and market fluctuations. We recommend diversifying your portfolio and only investing money you can afford to have tied up long-term.",
    },
    {
        question: "How are dividends paid?",
        answer:
            "Dividends are paid quarterly directly to your arkrec account. You can choose to withdraw funds or reinvest them in additional properties.",
    },
    {
        question: "Is my investment insured?",
        answer:
            "Properties carry standard property insurance. However, your investment itself is not FDIC insured as it represents equity ownership in real estate, not a bank deposit.",
    },
]

export default function FAQPage() {
    const [openIndex, setOpenIndex] = useState<number | null>(null)

    return (
        <>
            <Navbar />
            <main className="pt-24 pb-20 min-h-screen bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
                        <p className="text-xl text-gray-600">
                            Everything you need to know about investing with arkrec
                        </p>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden">
                                <button
                                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                    className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                                >
                                    <span className="font-semibold text-gray-900 pr-8">{faq.question}</span>
                                    {openIndex === index ? (
                                        <ChevronUp className="text-blue-600 flex-shrink-0" size={24} />
                                    ) : (
                                        <ChevronDown className="text-gray-400 flex-shrink-0" size={24} />
                                    )}
                                </button>
                                {openIndex === index && (
                                    <div className="px-6 pb-5">
                                        <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 bg-blue-50 rounded-xl p-8 text-center">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Still have questions?</h2>
                        <p className="text-gray-600 mb-6">
                            Our support team is here to help you with any questions you may have.
                        </p>
                        <a
                            href="/contact"
                            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors"
                        >
                            Contact Support
                        </a>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    )
}
