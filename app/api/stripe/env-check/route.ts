import { NextResponse } from "next/server"

export async function GET() {
    const secretKey = process.env.STRIPE_SECRET_KEY ?? process.env.STRIPE_SECRET
    const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
    const appUrl =
        process.env.APP_URL ??
        process.env.NEXTAUTH_URL ??
        (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined)

    return NextResponse.json({
        hasStripeSecretKey: Boolean(secretKey),
        stripeSecretKeyPrefix: secretKey ? secretKey.slice(0, 7) : null,
        hasStripePublishableKey: Boolean(publishableKey),
        stripePublishableKeyPrefix: publishableKey ? publishableKey.slice(0, 7) : null,
        hasAppUrl: Boolean(appUrl),
        appUrl,
    })
}
