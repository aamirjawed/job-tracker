import { connectDB } from "../../../../lib/db";
import { SignUp } from "../../../../controllers/userController";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function POST(request) {
    try {
        await connectDB();

        const body = await request.json()

        const user = await SignUp(body)


        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        )

        const response = NextResponse.json({ success: true, user }, { status: 201 })

        response.cookies.set("token", token, {
            httpOnly: true,

            secure: false,
            sameSite: "lax",
            maxAge: 60 * 60 * 24 * 7,
            path: "/"
        })

        return response
    } catch (error) {
        console.log("Error in user routes:", error.message)
        return NextResponse.json({
            error: error.message || "Failed to create user"
        }, { status: 400 })
    }
}
