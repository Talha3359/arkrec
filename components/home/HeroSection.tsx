import Link from "next/link"
import { ArrowRight, TrendingUp, Shield, DollarSign } from "lucide-react"
import Image from "next/image"

export function HeroSection() {
    return (
        <section className="relative pt-28 pb-16 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50">
            <div className="absolute inset-0">
                <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
                <div className="absolute -bottom-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-indigo-500/10 blur-3xl" />
            </div>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-7">
                        <div className="inline-flex items-center rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
                            Build a real estate portfolio from as little as <span className="ml-1 text-slate-900 font-semibold">$20</span>
                        </div>
                        <h1 className="mt-6 text-5xl md:text-6xl font-bold tracking-tight text-slate-900 leading-tight">
                            Invest in rental homes,
                            <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                                share by share
                            </span>
                        </h1>
                        <p className="mt-6 text-xl text-slate-600 max-w-2xl">
                            Build wealth through real estate investing. Start with as little as $20 and own shares in professionally managed rental properties.
                        </p>
                        <div className="mt-8 flex flex-col sm:flex-row gap-4">
                            <Link
                                href="/explore"
                                className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-lg shadow-lg shadow-blue-600/20 hover:shadow-xl hover:shadow-blue-600/25 transition-all"
                            >
                                Browse Properties
                                <ArrowRight className="ml-2" size={20} />
                            </Link>
                            <Link
                                href="/learn"
                                className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white/80 backdrop-blur border border-slate-200 text-slate-900 hover:bg-white font-semibold text-lg transition-all"
                            >
                                Learn More
                            </Link>
                        </div>

                        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div className="rounded-2xl bg-white/80 backdrop-blur border border-slate-200 p-5 shadow-sm">
                                <div className="text-3xl font-bold text-slate-900">$20</div>
                                <div className="mt-1 text-slate-600">Minimum Investment</div>
                            </div>
                            <div className="rounded-2xl bg-white/80 backdrop-blur border border-slate-200 p-5 shadow-sm">
                                <div className="text-3xl font-bold text-slate-900">10+</div>
                                <div className="mt-1 text-slate-600">Markets</div>
                            </div>
                            <div className="rounded-2xl bg-white/80 backdrop-blur border border-slate-200 p-5 shadow-sm">
                                <div className="text-3xl font-bold text-slate-900">5-7%</div>
                                <div className="mt-1 text-slate-600">Target Annual Dividend</div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-5">
                        <div className="relative">
                            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-blue-600/15 to-indigo-600/15 blur-2xl" />
                            <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-xl">
                                <div className="relative h-72 sm:h-96">
                                    <Image
                                        src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1400&q=80"
                                        alt="Property"
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <div className="text-sm font-semibold text-slate-700">Featured Opportunity</div>
                                            <div className="mt-1 text-lg font-bold text-slate-900">Suburban Family Home</div>
                                            <div className="mt-1 text-sm text-slate-600">Charlotte, NC</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm text-slate-600">From</div>
                                            <div className="text-2xl font-bold text-slate-900">$30</div>
                                            <div className="text-sm text-slate-600">per share</div>
                                        </div>
                                    </div>
                                    <div className="mt-5 grid grid-cols-3 gap-3">
                                        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                                            <div className="text-xs text-slate-600">Dividend</div>
                                            <div className="mt-1 text-sm font-semibold text-emerald-600">5.8%</div>
                                        </div>
                                        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                                            <div className="text-xs text-slate-600">Appreciation</div>
                                            <div className="mt-1 text-sm font-semibold text-blue-600">+8.3%</div>
                                        </div>
                                        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                                            <div className="text-xs text-slate-600">Status</div>
                                            <div className="mt-1 text-sm font-semibold text-slate-900">Open</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export function FeaturesSection() {
    const features = [
        {
            icon: DollarSign,
            title: "Low Minimum Investment",
            description: "Start investing in real estate with as little as $20. No need for large down payments or mortgages.",
        },
        {
            icon: TrendingUp,
            title: "Passive Income",
            description: "Earn quarterly dividends from rental income. Watch your investment grow through property appreciation.",
        },
        {
            icon: Shield,
            title: "Professionally Managed",
            description: "All properties are vetted and managed by our expert team. Sit back and let us handle the details.",
        },
    ]

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose arkrec?</h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Real estate investing made simple, accessible, and transparent
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                                <feature.icon className="text-blue-600" size={24} />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                            <p className="text-gray-600">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
