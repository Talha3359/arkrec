"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Building2, Wallet, History, Settings, LogOut } from "lucide-react"
import { signOut } from "next-auth/react"

const navigation = [
    { name: "Overview", href: "/dashboard", icon: Home },
    { name: "Portfolio", href: "/dashboard/portfolio", icon: Building2 },
    { name: "Wallet", href: "/dashboard/wallet", icon: Wallet },
    { name: "Transactions", href: "/dashboard/transactions", icon: History },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
]

export function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Sidebar */}
            <div className="fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-200">
                <div className="flex flex-col h-full">
                    {/* Logo */}
                    <div className="h-16 flex items-center px-6 border-b border-gray-200">
                        <Link href="/" className="text-2xl font-bold text-blue-600">
                            arkrec
                        </Link>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-4 py-6 space-y-1">
                        {navigation.map((item) => {
                            const isActive = pathname === item.href
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`flex items-center px-4 py-3 rounded-lg font-medium transition-colors ${isActive
                                        ? "bg-blue-50 text-blue-600"
                                        : "text-gray-700 hover:bg-gray-100"
                                        }`}
                                >
                                    <item.icon className="mr-3" size={20} />
                                    {item.name}
                                </Link>
                            )
                        })}
                    </nav>

                    {/* Logout */}
                    <div className="p-4 border-t border-gray-200">
                        <button
                            onClick={() => signOut({ callbackUrl: "/" })}
                            className="flex items-center w-full px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg font-medium transition-colors"
                        >
                            <LogOut className="mr-3" size={20} />
                            Logout
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="pl-64">
                {/* Top Bar */}
                <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8">
                    <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                    <div className="flex items-center space-x-4">
                        <div className="text-right">
                            <div className="text-sm text-gray-500">Total Portfolio Value</div>
                            <div className="text-lg font-bold text-gray-900">$12,450.00</div>
                        </div>
                    </div>
                </div>

                {/* Page Content */}
                <main className="p-8">{children}</main>
            </div>
        </div>
    )
}
