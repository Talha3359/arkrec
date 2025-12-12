import { DashboardLayout } from "@/components/dashboard/DashboardLayout"
import { TrendingUp, DollarSign, Building2, Percent } from "lucide-react"

export default function DashboardPage() {
    const stats = [
        {
            name: "Total Investment",
            value: "$12,450",
            change: "+12.5%",
            icon: DollarSign,
            positive: true,
        },
        {
            name: "Properties Owned",
            value: "8",
            change: "+2 this month",
            icon: Building2,
            positive: true,
        },
        {
            name: "Total Returns",
            value: "$1,245",
            change: "+8.3%",
            icon: TrendingUp,
            positive: true,
        },
        {
            name: "Avg. Dividend Yield",
            value: "6.2%",
            change: "+0.5%",
            icon: Percent,
            positive: true,
        },
    ]

    const recentProperties = [
        {
            name: "Modern Downtown Apartment",
            location: "Austin, TX",
            shares: 50,
            value: "$1,250",
            return: "+12.5%",
        },
        {
            name: "Suburban Family Home",
            location: "Charlotte, NC",
            shares: 75,
            value: "$2,250",
            return: "+8.3%",
        },
        {
            name: "Luxury Condo",
            location: "Miami, FL",
            shares: 40,
            value: "$1,800",
            return: "+15.2%",
        },
    ]

    return (
        <DashboardLayout>
            <div className="space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat) => (
                        <div key={stat.name} className="bg-white rounded-xl shadow-md p-6">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <stat.icon className="text-blue-600" size={24} />
                                </div>
                                <span
                                    className={`text-sm font-semibold ${stat.positive ? "text-green-600" : "text-red-600"
                                        }`}
                                >
                                    {stat.change}
                                </span>
                            </div>
                            <div className="text-sm text-gray-500 mb-1">{stat.name}</div>
                            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                        </div>
                    ))}
                </div>

                {/* Portfolio Overview */}
                <div className="bg-white rounded-xl shadow-md p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Your Portfolio</h2>
                    <div className="space-y-4">
                        {recentProperties.map((property, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                                <div className="flex-1">
                                    <h3 className="font-semibold text-gray-900">{property.name}</h3>
                                    <p className="text-sm text-gray-600">{property.location}</p>
                                </div>
                                <div className="text-right mr-8">
                                    <div className="text-sm text-gray-500">{property.shares} shares</div>
                                    <div className="font-semibold text-gray-900">{property.value}</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-sm font-semibold text-green-600">{property.return}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6">
                        <a
                            href="/dashboard/portfolio"
                            className="text-blue-600 hover:text-blue-700 font-semibold"
                        >
                            View Full Portfolio →
                        </a>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md p-6 text-white">
                        <h3 className="text-xl font-bold mb-2">Add Funds</h3>
                        <p className="mb-4 opacity-90">Deposit money to invest in more properties</p>
                        <a
                            href="/dashboard/wallet/add-funds"
                            className="inline-block px-6 py-2 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                        >
                            Add Funds
                        </a>
                    </div>
                    <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl shadow-md p-6 text-white">
                        <h3 className="text-xl font-bold mb-2">Browse Properties</h3>
                        <p className="mb-4 opacity-90">Discover new investment opportunities</p>
                        <a
                            href="/explore"
                            className="inline-block px-6 py-2 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                        >
                            Explore
                        </a>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}
