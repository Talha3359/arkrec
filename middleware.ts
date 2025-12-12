import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
    // Temporarily simplified middleware - only protect dashboard
    const isDashboard = request.nextUrl.pathname.startsWith("/dashboard")
    
    if (isDashboard) {
        // For now, allow all dashboard access (auth will be checked in components)
        return NextResponse.next()
    }
    
    return NextResponse.next()
}

export const config = {
    matcher: ["/dashboard/:path*"],
}
