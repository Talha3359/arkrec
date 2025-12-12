"use client"

import { useActionState, useEffect } from "react"
import { useFormStatus } from "react-dom"
import { useRouter } from "next/navigation"
import { adminLogin, type AdminAuthState } from "../actions"
import Image from "next/image"

export default function AdminLoginPage() {
    const router = useRouter()
    const [state, formAction] = useActionState<AdminAuthState, FormData>(adminLogin, null)

    useEffect(() => {
        if (state?.success) {
            router.push("/admin/dashboard")
        }
    }, [state, router])

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
            <div className="w-full max-w-md space-y-8 rounded-2xl bg-white p-10 shadow-2xl">
                <div className="text-center">
                    <div className="mx-auto w-20 h-20 mb-4">
                        <Image
                            src="/admin-logo.svg"
                            alt="Admin Portal"
                            width={80}
                            height={80}
                            className="mx-auto"
                        />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                        Admin Portal
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Sign in to access the admin dashboard
                    </p>
                </div>
                <form action={formAction} className="mt-8 space-y-6">
                    <div className="space-y-4 rounded-md">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                Email address
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
                                placeholder="admin@arkrec.com"
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                required
                                className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    {state?.error && (
                        <div className="rounded-md bg-red-50 p-3 text-sm text-red-800">
                            {state.error}
                        </div>
                    )}

                    <LoginButton />
                </form>
            </div>
        </div>
    )
}

function LoginButton() {
    const { pending } = useFormStatus()

    return (
        <button
            type="submit"
            disabled={pending}
            className="w-full rounded-lg bg-gradient-to-r from-slate-700 to-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:from-slate-800 hover:to-slate-950 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 disabled:opacity-50"
        >
            {pending ? "Signing in..." : "Sign in"}
        </button>
    )
}
