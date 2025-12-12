"use server"

import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { redirect } from "next/navigation"
import { cookies } from "next/headers"

export type AdminAuthState = {
    error?: string
    success?: boolean
} | null

export async function adminLogin(
    prevState: AdminAuthState,
    formData: FormData
): Promise<AdminAuthState> {
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    if (!email || !password) {
        return { error: "Email and password are required" }
    }

    try {
        const admin = await prisma.admin.findUnique({
            where: { email },
        })

        if (!admin) {
            return { error: "Invalid credentials" }
        }

        const passwordsMatch = await bcrypt.compare(password, admin.password)

        if (!passwordsMatch) {
            return { error: "Invalid credentials" }
        }

        const cookieStore = await cookies()
        cookieStore.set("admin_session", admin.id, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 60 * 60 * 24, // 24 hours
        })

        return { success: true }
    } catch (error) {
        console.error("Admin login error:", error)
        return { error: "Something went wrong" }
    }
}

export async function adminLogout() {
    const cookieStore = await cookies()
    cookieStore.delete("admin_session")
    redirect("/admin/login")
}

export async function getAdminSession() {
    const cookieStore = await cookies()
    const sessionId = cookieStore.get("admin_session")?.value

    if (!sessionId) {
        return null
    }

    const admin = await prisma.admin.findUnique({
        where: { id: sessionId },
    })

    return admin
}
