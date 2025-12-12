import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { BookOpen, TrendingUp, Shield, Users } from "lucide-react"

export default function LearnPage() {
    const articles = [
        {
            title: "What is Fractional Real Estate Investing?",
            description: "Learn the basics of fractional ownership and how it makes real estate accessible to everyone.",
            category: "Basics",
        },
        {
            title: "How to Build a Diversified Portfolio",
            description: "Strategies for spreading your investment across multiple properties and markets.",
            category: "Strategy",
        },
        {
            title: "Understanding Dividend Yields",
            description: "Learn how rental income translates to dividend payments for shareholders.",
            category: "Returns",
        },
        {
            title: "Property Selection Criteria",
            description: "Discover how we evaluate and select properties for the arkrec platform.",
            category: "Properties",
        },
        {
            title: "Tax Implications of Real Estate Investment",
            description: "Important tax considerations for fractional real estate investors.",
            category: "Taxes",
        },
        {
            title: "Long-term vs Short-term Investment Strategies",
            description: "Compare different investment timeframes and their potential returns.",
            category: "Strategy",
        },
    ]

    return (
        <>
            <Navbar />
            <main className="pt-24 pb-20 min-h-screen">
                {/* Hero */}
                <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-5xl font-bold text-gray-900 mb-6">Learn About Real Estate Investing</h1>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Everything you need to know to start building wealth through fractional real estate investment
                        </p>
                    </div>
                </section>

                {/* Articles */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {articles.map((article, index) => (
                                <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                                    <div className="text-sm font-semibold text-blue-600 mb-3">{article.category}</div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3">{article.title}</h3>
                                    <p className="text-gray-600 mb-4">{article.description}</p>
                                    <a href="#" className="text-blue-600 hover:text-blue-700 font-semibold">
                                        Read More →
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Getting Started */}
                <section className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-bold text-gray-900 mb-4">Getting Started</h2>
                            <p className="text-xl text-gray-600">Follow these simple steps to begin your investment journey</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                            {[
                                { step: "1", title: "Create Account", description: "Sign up for free in minutes" },
                                { step: "2", title: "Add Funds", description: "Deposit money to your wallet" },
                                { step: "3", title: "Browse Properties", description: "Explore investment opportunities" },
                                { step: "4", title: "Start Investing", description: "Purchase shares and earn returns" },
                            ].map((item) => (
                                <div key={item.step} className="text-center">
                                    <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                        {item.step}
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                                    <p className="text-gray-600">{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}
