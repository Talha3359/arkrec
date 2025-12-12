"use client"

import { DashboardLayout } from "@/components/dashboard/DashboardLayout"
import { useState } from "react"
import { CreditCard, Building2 } from "lucide-react"

export default function AddFundsPage() {
    const [amount, setAmount] = useState("")
    const [method, setMethod] = useState<"card" | "bank">("card")
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    async function handleCheckout() {
        setError(null)
        const numericAmount = Number(amount)

        if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
            setError("Please enter a valid amount.")
            return
        }

        try {
            setIsLoading(true)
            const res = await fetch("/api/stripe/checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ amount: numericAmount }),
            })

            const data = (await res.json()) as { url?: string; error?: string }
            if (!res.ok || !data.url) {
                setError(data.error ?? "Failed to start checkout.")
                return
            }

            window.location.href = data.url
        } catch (e) {
            setError("Failed to start checkout.")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <DashboardLayout>
            <div className="max-w-2xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Add Funds</h1>
                    <p className="text-gray-600">Deposit money to your arkrec wallet</p>
                </div>

                <div className="bg-white rounded-xl shadow-md p-8">
                    {/* Amount */}
                    <div className="mb-8">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Amount to Add
                        </label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-2xl">
                                $
                            </span>
                            <input
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                placeholder="0.00"
                                className="w-full pl-10 pr-4 py-4 text-2xl border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div className="mt-3 flex gap-2">
                            {[50, 100, 500, 1000].map((preset) => (
                                <button
                                    key={preset}
                                    onClick={() => setAmount(preset.toString())}
                                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium text-gray-700 transition-colors"
                                >
                                    ${preset}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Payment Method */}
                    <div className="mb-8">
                        <label className="block text-sm font-medium text-gray-700 mb-4">
                            Payment Method
                        </label>
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={() => setMethod("card")}
                                className={`p-4 border-2 rounded-lg transition-all ${method === "card"
                                        ? "border-blue-600 bg-blue-50"
                                        : "border-gray-200 hover:border-gray-300"
                                    }`}
                            >
                                <CreditCard className="mx-auto mb-2 text-gray-700" size={24} />
                                <div className="font-semibold text-gray-900">Credit/Debit Card</div>
                                <div className="text-sm text-gray-500">Instant</div>
                            </button>
                            <button
                                onClick={() => setMethod("bank")}
                                className={`p-4 border-2 rounded-lg transition-all ${method === "bank"
                                        ? "border-blue-600 bg-blue-50"
                                        : "border-gray-200 hover:border-gray-300"
                                    }`}
                            >
                                <Building2 className="mx-auto mb-2 text-gray-700" size={24} />
                                <div className="font-semibold text-gray-900">Bank Transfer</div>
                                <div className="text-sm text-gray-500">1-3 business days</div>
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div className="mb-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">
                            {error}
                        </div>
                    )}

                    {/* Submit */}
                    <button
                        onClick={handleCheckout}
                        disabled={isLoading}
                        className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50"
                    >
                        {isLoading ? "Redirecting to Stripe..." : `Add $${amount || "0.00"} to Wallet`}
                    </button>
                </div>
            </div>
        </DashboardLayout>
    )
}
