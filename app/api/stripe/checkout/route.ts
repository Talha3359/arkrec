import { NextResponse } from "next/server"
import Stripe from "stripe"

export async function POST(req: Request) {
    const secretKey = process.env.STRIPE_SECRET_KEY ?? process.env.STRIPE_SECRET
    const appUrl =
        process.env.APP_URL ??
        process.env.NEXTAUTH_URL ??
        (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined)

    if (!secretKey) {
        return NextResponse.json(
            {
                error:
                    "Missing Stripe secret key. Set STRIPE_SECRET_KEY in your .env (or STRIPE_SECRET as an alias).",
            },
            { status: 500 }
        )
    }

    if (!appUrl) {
        return NextResponse.json(
            {
                error:
                    "Missing app URL. Set APP_URL in your .env (example: http://localhost:3000). You can also use NEXTAUTH_URL.",
            },
            { status: 500 }
        )
    }

    let body: unknown
    try {
        body = await req.json()
    } catch {
        return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
    }

    const amount = typeof (body as any)?.amount === "number" ? (body as any).amount : Number((body as any)?.amount)

    if (!Number.isFinite(amount) || amount <= 0) {
        return NextResponse.json({ error: "Invalid amount" }, { status: 400 })
    }

    const unitAmount = Math.round(amount * 100)
    if (unitAmount < 50) {
        return NextResponse.json({ error: "Minimum amount is $0.50" }, { status: 400 })
    }

    const stripe = new Stripe(secretKey)

    try {
        const session = await stripe.checkout.sessions.create({
            mode: "payment",
            payment_method_types: ["card"],
            line_items: [
                {
                    quantity: 1,
                    price_data: {
                        currency: "usd",
                        unit_amount: unitAmount,
                        product_data: {
                            name: "Arkrec Wallet Top-up",
                            description: `Add $${amount.toFixed(2)} to your arkrec wallet`,
                        },
                    },
                },
            ],
            success_url: `${appUrl}/dashboard/wallet?success=1&session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${appUrl}/dashboard/wallet/add-funds?canceled=1`,
        })

        return NextResponse.json({ url: session.url })
    } catch (err) {
        console.error("Stripe checkout session error:", err)
        return NextResponse.json({ error: "Failed to create checkout session" }, { status: 500 })
    }
}
