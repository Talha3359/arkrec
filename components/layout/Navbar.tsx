"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    return (
        <nav className="fixed top-0 left-0 right-0 z-50">
            <div className="bg-white/80 backdrop-blur-xl border-b border-slate-200/60 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <img src="/arkrec-logo.svg" alt="ArkRec" className="h-14 w-auto" />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/explore" className="text-slate-700 hover:text-slate-900 font-medium transition-colors">
                            Properties
                        </Link>
                        <Link href="/learn" className="text-slate-700 hover:text-slate-900 font-medium transition-colors">
                            Learn
                        </Link>
                        <Link href="/about" className="text-slate-700 hover:text-slate-900 font-medium transition-colors">
                            About
                        </Link>
                        <Link href="/admin/login" className="flex items-center gap-2 text-slate-700 hover:text-slate-900 font-medium transition-colors">
                            <img src="/admin-logo.svg" alt="Admin" className="w-5 h-5" />
                            Admin
                        </Link>
                        <Link href="/auth/login" className="text-slate-700 hover:text-slate-900 font-medium transition-colors">
                            Log In
                        </Link>
                        <Link
                            href="/auth/signup"
                            className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-sm hover:shadow-md transition-all"
                        >
                            Sign Up
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100"
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200/60 shadow-sm">
                    <div className="px-4 py-4 space-y-2">
                        <Link
                            href="/explore"
                            className="block px-4 py-2 text-slate-800 hover:bg-slate-100 rounded-xl font-medium"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Properties
                        </Link>
                        <Link
                            href="/learn"
                            className="block px-4 py-2 text-slate-800 hover:bg-slate-100 rounded-xl font-medium"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Learn
                        </Link>
                        <Link
                            href="/about"
                            className="block px-4 py-2 text-slate-800 hover:bg-slate-100 rounded-xl font-medium"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            About
                        </Link>
                        <Link
                            href="/admin/login"
                            className="flex items-center gap-2 px-4 py-2 text-slate-800 hover:bg-slate-100 rounded-xl font-medium"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            <img src="/admin-logo.svg" alt="Admin" className="w-5 h-5" />
                            Admin Portal
                        </Link>
                        <Link
                            href="/auth/login"
                            className="block px-4 py-2 text-slate-800 hover:bg-slate-100 rounded-xl font-medium"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Log In
                        </Link>
                        <Link
                            href="/auth/signup"
                            className="block px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-center"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Sign Up
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    )
}
