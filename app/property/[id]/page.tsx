import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import Image from "next/image"
import Link from "next/link"
import { MapPin, TrendingUp, DollarSign, Users, Calendar } from "lucide-react"

export default async function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    // In a real app, this would fetch from database
    const property = {
        id,
        name: "Modern Downtown Apartment",
        location: "Austin, TX",
        fullAddress: "123 Main Street, Austin, TX 78701",
        price: 25,
        totalShares: 10000,
        availableShares: 3500,
        dividend: "6.2% annually",
        appreciation: "+12.5%",
        description:
            "This beautifully renovated apartment is located in the heart of downtown Austin, offering easy access to restaurants, entertainment, and public transportation. The property features modern amenities and has a strong rental history with consistent occupancy rates.",
        propertyType: "Apartment",
        bedrooms: 2,
        bathrooms: 2,
        sqft: 1200,
        yearBuilt: 2018,
        rentalIncome: "$2,400/month",
        expenses: "$800/month",
    }

    const fundingProgress = ((property.totalShares - property.availableShares) / property.totalShares) * 100

    return (
        <>
            <Navbar />
            <main className="pt-24 pb-20 min-h-screen bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Image */}
                            <div className="relative h-96 overflow-hidden">
                                <Image
                                    src="https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1400&q=80"
                                    alt={property.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Info */}
                            <div className="p-8">
                                <h1 className="text-3xl font-bold text-gray-900 mb-2">{property.name}</h1>
                                <div className="flex items-center text-gray-600 mb-6">
                                    <MapPin size={20} className="mr-2" />
                                    <span>{property.fullAddress}</span>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <div className="bg-gray-50 rounded-lg p-4">
                                        <div className="text-sm text-gray-500 mb-1">Price per share</div>
                                        <div className="text-2xl font-bold text-gray-900">${property.price}</div>
                                    </div>
                                    <div className="bg-gray-50 rounded-lg p-4">
                                        <div className="text-sm text-gray-500 mb-1">Target Dividend</div>
                                        <div className="text-xl font-semibold text-green-600">{property.dividend}</div>
                                    </div>
                                </div>

                                {/* Funding Progress */}
                                <div className="mb-6">
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="text-gray-600">Funding Progress</span>
                                        <span className="font-semibold text-gray-900">{fundingProgress.toFixed(1)}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-3">
                                        <div
                                            className="bg-blue-600 h-3 rounded-full transition-all"
                                            style={{ width: `${fundingProgress}%` }}
                                        />
                                    </div>
                                    <div className="text-sm text-gray-500 mt-2">
                                        {property.availableShares.toLocaleString()} of {property.totalShares.toLocaleString()} shares available
                                    </div>
                                </div>

                                <button className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                                    <Link href={`/auth/login?from=${encodeURIComponent(`/property/${id}`)}`} className="block w-full text-center">
                                        Invest Now
                                    </Link>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Details */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* Description */}
                            <div className="bg-white rounded-xl shadow-md p-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Property</h2>
                                <p className="text-gray-600 leading-relaxed">{property.description}</p>
                            </div>

                            {/* Property Details */}
                            <div className="bg-white rounded-xl shadow-md p-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6">Property Details</h2>
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <div className="text-sm text-gray-500 mb-1">Property Type</div>
                                        <div className="font-semibold text-gray-900">{property.propertyType}</div>
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 mb-1">Bedrooms</div>
                                        <div className="font-semibold text-gray-900">{property.bedrooms}</div>
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 mb-1">Bathrooms</div>
                                        <div className="font-semibold text-gray-900">{property.bathrooms}</div>
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 mb-1">Square Feet</div>
                                        <div className="font-semibold text-gray-900">{property.sqft.toLocaleString()}</div>
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 mb-1">Year Built</div>
                                        <div className="font-semibold text-gray-900">{property.yearBuilt}</div>
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 mb-1">Location</div>
                                        <div className="font-semibold text-gray-900">{property.location}</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Financials */}
                            <div className="bg-white rounded-xl shadow-md p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Financials</h3>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                                        <span className="text-gray-600">Monthly Rental Income</span>
                                        <span className="font-semibold text-gray-900">{property.rentalIncome}</span>
                                    </div>
                                    <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                                        <span className="text-gray-600">Monthly Expenses</span>
                                        <span className="font-semibold text-gray-900">{property.expenses}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-600">Net Monthly Income</span>
                                        <span className="font-semibold text-green-600">$1,600</span>
                                    </div>
                                </div>
                            </div>

                            {/* Investment Highlights */}
                            <div className="bg-white rounded-xl shadow-md p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Investment Highlights</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-start">
                                        <TrendingUp className="text-blue-600 mr-2 mt-1 flex-shrink-0" size={20} />
                                        <span className="text-gray-600">Strong appreciation potential in growing market</span>
                                    </li>
                                    <li className="flex items-start">
                                        <DollarSign className="text-blue-600 mr-2 mt-1 flex-shrink-0" size={20} />
                                        <span className="text-gray-600">Consistent rental income with low vacancy</span>
                                    </li>
                                    <li className="flex items-start">
                                        <Users className="text-blue-600 mr-2 mt-1 flex-shrink-0" size={20} />
                                        <span className="text-gray-600">Professional property management included</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    )
}
