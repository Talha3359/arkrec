import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { PropertyCard } from "@/components/properties/PropertyCard"

const properties = [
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
    {
        id: "4",
        name: "Beachfront Villa",
        location: "San Diego, CA",
        price: 55,
        imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
        dividend: "5.5% annually",
        appreciation: "+10.8%",
        status: "available" as const,
    },
    {
        id: "5",
        name: "Historic Townhouse",
        location: "Boston, MA",
        price: 40,
        imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
        dividend: "6.8% annually",
        appreciation: "+9.2%",
        status: "coming-soon" as const,
    },
    {
        id: "6",
        name: "Mountain Retreat",
        location: "Denver, CO",
        price: 35,
        imageUrl: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80",
        dividend: "7.5% annually",
        appreciation: "+14.1%",
        status: "available" as const,
    },
]

export default function ExplorePage() {
    return (
        <>
            <Navbar />
            <main className="pt-24 pb-20 min-h-screen bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-12">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">Explore Properties</h1>
                        <p className="text-xl text-gray-600">
                            Browse our selection of professionally managed rental properties
                        </p>
                    </div>

                    {/* Filters */}
                    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                    <option>All Locations</option>
                                    <option>Austin, TX</option>
                                    <option>Charlotte, NC</option>
                                    <option>Miami, FL</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                    <option>All Prices</option>
                                    <option>$20 - $30</option>
                                    <option>$30 - $50</option>
                                    <option>$50+</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                    <option>All</option>
                                    <option>Available</option>
                                    <option>Funded</option>
                                    <option>Coming Soon</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                    <option>Newest</option>
                                    <option>Price: Low to High</option>
                                    <option>Price: High to Low</option>
                                    <option>Dividend Yield</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Property Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {properties.map((property) => (
                            <PropertyCard key={property.id} {...property} />
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    )
}
