"use server"

import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { redirect } from "next/navigation"
import { isRedirectError } from "next/dist/client/components/redirect-error"

export type AuthState = {
    error?: string
    success?: boolean
} | null

export type SignupState = {
    error?: string
    success?: boolean
} | null

export async function authenticate(
    prevState: AuthState,
    formData: FormData,
): Promise<AuthState> {
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    try {
        const user = await prisma.user.findUnique({
            where: { email },
        })

        if (!user) {
            return { error: "Invalid credentials." }
        }

        const passwordsMatch = await bcrypt.compare(password, user.password)

        if (!passwordsMatch) {
            return { error: "Invalid credentials." }
        }

        // Return success - redirect will be handled by the client
        return { success: true }
    } catch (error) {
        if (isRedirectError(error)) {
            throw error
        }
        console.error("Auth error:", error)
        return { error: "Something went wrong." }
    }
}

export async function signup(
    prevState: SignupState,
    formData: FormData,
): Promise<SignupState> {
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    if (!email || !password) {
        return { error: "Email and password are required" }
    }

    try {
        const existingUser = await prisma.user.findUnique({
            where: { email },
        })

        if (existingUser) {
            return { error: "User already exists" }
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
            },
        })

        // Return success - redirect will be handled by the client
        return { success: true }
    } catch (error) {
        if (isRedirectError(error)) {
            throw error
        }
        console.error("Signup error:", error)
        return { error: "Failed to create account" }
    }
}
