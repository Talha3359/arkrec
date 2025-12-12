import Image from "next/image"
import Link from "next/link"
import { MapPin, TrendingUp } from "lucide-react"

interface PropertyCardProps {
    id: string
    name: string
    location: string
    price: number
    imageUrl: string
    dividend: string
    appreciation: string
    status: "available" | "funded" | "coming-soon"
}

export function PropertyCard({
    id,
    name,
    location,
    price,
    imageUrl,
    dividend,
    appreciation,
    status,
}: PropertyCardProps) {
    return (
        <Link href={`/property/${id}`} className="group">
            <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                {/* Image */}
                <div className="relative h-64 bg-gray-200 overflow-hidden">
                    {imageUrl ? (
                        <Image
                            src={imageUrl}
                            alt={name}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                    ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-500" />
                    )}
                    {status !== "available" && (
                        <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium">
                            {status === "funded" ? "Funded" : "Coming Soon"}
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                        <div>
                            <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                                {name}
                            </h3>
                            <div className="flex items-center text-gray-600 mt-1">
                                <MapPin size={16} className="mr-1" />
                                <span className="text-sm">{location}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <div className="text-sm text-gray-500">Price per share</div>
                            <div className="text-2xl font-bold text-gray-900">${price}</div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                        <div>
                            <div className="text-xs text-gray-500 mb-1">Target Dividend</div>
                            <div className="text-sm font-semibold text-green-600">{dividend}</div>
                        </div>
                        <div>
                            <div className="text-xs text-gray-500 mb-1">Appreciation</div>
                            <div className="text-sm font-semibold text-blue-600 flex items-center">
                                <TrendingUp size={14} className="mr-1" />
                                {appreciation}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    )
}
