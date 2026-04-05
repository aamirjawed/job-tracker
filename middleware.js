import { NextResponse } from "next/server";
import { jwtVerify } from "jose";
export async function middleware(request) {
    const token = request.cookies.get("token")?.value;
    const isApiRoute = request.nextUrl.pathname.startsWith('/api/');

    if (!token) {
        if (isApiRoute) {
            return NextResponse.json({ error: "Unauthorized: No token found" }, { status: 401 });
        } else {
            return NextResponse.redirect(new URL('/', request.url));
        }
    }

    try {
        const secret = new TextEncoder().encode(process.env.JWT_SECRET);
        const { payload } = await jwtVerify(token, secret);

        const requestHeaders = new Headers(request.headers);
        requestHeaders.set("x-user-id", payload.id);

        return NextResponse.next({
            request: {
                headers: requestHeaders,
            },
        });
    } catch (error) {
        console.log("Error in middleware:", error.message);

        const response = isApiRoute
            ? NextResponse.json({ error: "Unauthorized: Invalid token" }, { status: 401 })
            : NextResponse.redirect(new URL('/', request.url));

        response.cookies.delete("token");
        return response;
    }
}

export const config = {
    matcher: [
        "/profile/:path*",
        // "/dashboard/:path*",
    ]
}