import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Building2, Users, Target, Shield } from "lucide-react"
import Image from "next/image"

export default function AboutPage() {
    return (
        <>
            <Navbar />
            <main className="pt-24 pb-20 min-h-screen">
                {/* Hero */}
                <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-5xl font-bold text-gray-900 mb-6">About arkrec</h1>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            We're on a mission to make real estate investing accessible to everyone,
                            regardless of their financial background or experience level.
                        </p>
                    </div>
                </section>

                {/* Mission */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
                                <p className="text-lg text-gray-600 mb-4">
                                    Real estate has traditionally been one of the best ways to build wealth, but it's always required
                                    significant capital and expertise. We're changing that.
                                </p>
                                <p className="text-lg text-gray-600">
                                    Through fractional ownership, we enable anyone to invest in professionally managed rental properties
                                    with as little as $20. Our platform handles all the complexity while you enjoy the benefits of
                                    real estate ownership.
                                </p>
                            </div>
                            <div className="relative h-96 rounded-xl overflow-hidden">
                                <Image
                                    src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80"
                                    alt="Real estate building"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Values */}
                <section className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Values</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[
                                {
                                    icon: Building2,
                                    title: "Quality First",
                                    description: "We carefully vet every property to ensure strong investment potential",
                                },
                                {
                                    icon: Users,
                                    title: "Accessibility",
                                    description: "Real estate investing should be available to everyone, not just the wealthy",
                                },
                                {
                                    icon: Target,
                                    title: "Transparency",
                                    description: "Clear information and honest communication in everything we do",
                                },
                                {
                                    icon: Shield,
                                    title: "Security",
                                    description: "Your investments are protected with industry-leading security measures",
                                },
                            ].map((value, index) => (
                                <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                                        <value.icon className="text-blue-600" size={24} />
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                                    <p className="text-gray-600">{value.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Team */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Team</h2>
                            <p className="text-xl text-gray-600">
                                Experienced professionals dedicated to your success
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="text-center">
                                    <div className="relative w-32 h-32 rounded-full mx-auto mb-4 overflow-hidden">
                                        <Image
                                            src={`https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&q=80&sig=${i}`}
                                            alt={`Team member ${i}`}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-1">Team Member {i}</h3>
                                    <p className="text-gray-600">Position Title</p>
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
