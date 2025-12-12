import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { HeroSection, FeaturesSection } from "@/components/home/HeroSection"
import { PropertyCard } from "@/components/properties/PropertyCard"

const featuredProperties = [
    {
        id: "1",
        name: "Modern Downtown Apartment",
        location: "Austin, TX",
        price: 25,
        imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
        dividend: "6.2% annually",
        appreciation: "+12.5%",
        status: "available" as const,
    },
    {
        id: "2",
        name: "Suburban Family Home",
        location: "Charlotte, NC",
        price: 30,
        imageUrl: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
        dividend: "5.8% annually",
        appreciation: "+8.3%",
        status: "available" as const,
    },
    {
        id: "3",
        name: "Luxury Condo",
        location: "Miami, FL",
        price: 45,
        imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
        dividend: "7.1% annually",
        appreciation: "+15.2%",
        status: "funded" as const,
    },
]

export default function Home() {
    return (
        <>
            <Navbar />
            <main>
                <HeroSection />
                <FeaturesSection />

                {/* Featured Properties */}
                <section className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Properties</h2>
                            <p className="text-xl text-gray-600">
                                Explore our curated selection of investment opportunities
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {featuredProperties.map((property) => (
                                <PropertyCard key={property.id} {...property} />
                            ))}
                        </div>

                        <div className="text-center mt-12">
                            <a
                                href="/explore"
                                className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors"
                            >
                                View All Properties
                            </a>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}
