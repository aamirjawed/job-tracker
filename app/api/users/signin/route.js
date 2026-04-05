import { connectDB } from "../../../../lib/db";
import { SignIn } from "../../../../controllers/userController";
import { NextResponse } from "next/server";

export async function POST(request) {
    try {
        await connectDB();

        const body = await request.json()

        const { user, token } = await SignIn(body)

        const response = NextResponse.json({ success: true, user }, { status: 200 })

        response.cookies.set("token", token, {
            httpOnly: true,
            // secure: process.env.NODE_ENV === "production",
            secure: false,
            sameSite: "lax",
            maxAge: 60 * 60 * 24 * 7,
            path: "/"
        })

        return response
    } catch (error) {
        console.log("Error in user signin in user routes:", error.message)
        return NextResponse.json({
            error: error.message || "Failed to signin user"
        }, { status: 400 })
    }
}
