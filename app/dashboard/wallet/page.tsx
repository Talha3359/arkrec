import { DashboardLayout } from "@/components/dashboard/DashboardLayout"
import { Plus, ArrowDownCircle, ArrowUpCircle } from "lucide-react"

export default function WalletPage() {
    const transactions = [
        {
            type: "deposit",
            amount: 500,
            date: "2024-01-15",
            status: "completed",
            description: "Bank Transfer",
        },
        {
            type: "investment",
            amount: -250,
            date: "2024-01-14",
            status: "completed",
            description: "Modern Downtown Apartment - 10 shares",
        },
        {
            type: "dividend",
            amount: 45,
            date: "2024-01-10",
            status: "completed",
            description: "Quarterly Dividend Payment",
        },
        {
            type: "deposit",
            amount: 1000,
            date: "2024-01-05",
            status: "completed",
            description: "Bank Transfer",
        },
    ]

    return (
        <DashboardLayout>
            <div className="space-y-8">
                {/* Wallet Balance */}
                <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg p-8 text-white">
                    <div className="mb-6">
                        <div className="text-sm opacity-90 mb-2">Available Balance</div>
                        <div className="text-5xl font-bold">$3,245.00</div>
                    </div>
                    <div className="flex gap-4">
                        <a
                            href="/dashboard/wallet/add-funds"
                            className="flex items-center px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                        >
                            <Plus className="mr-2" size={20} />
                            Add Funds
                        </a>
                        <a
                            href="/dashboard/wallet/withdraw"
                            className="flex items-center px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-lg font-semibold hover:bg-white/30 transition-colors"
                        >
                            <ArrowUpCircle className="mr-2" size={20} />
                            Withdraw
                        </a>
                    </div>
                </div>

                {/* Recent Transactions */}
                <div className="bg-white rounded-xl shadow-md p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Transactions</h2>
                    <div className="space-y-4">
                        {transactions.map((transaction, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                            >
                                <div className="flex items-center">
                                    <div
                                        className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${transaction.amount > 0 ? "bg-green-100" : "bg-red-100"
                                            }`}
                                    >
                                        {transaction.amount > 0 ? (
                                            <ArrowDownCircle className="text-green-600" size={20} />
                                        ) : (
                                            <ArrowUpCircle className="text-red-600" size={20} />
                                        )}
                                    </div>
                                    <div>
                                        <div className="font-semibold text-gray-900">{transaction.description}</div>
                                        <div className="text-sm text-gray-500">{transaction.date}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div
                                        className={`text-lg font-bold ${transaction.amount > 0 ? "text-green-600" : "text-gray-900"
                                            }`}
                                    >
                                        {transaction.amount > 0 ? "+" : ""}${Math.abs(transaction.amount).toFixed(2)}
                                    </div>
                                    <div className="text-sm text-gray-500 capitalize">{transaction.status}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}
