import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';

export async function GET() {
    try {
        await connectDB();
        return NextResponse.json({ message: "Database connected successfully! Check your server console." });
    } catch (error) {
        console.error("Database connection failed:", error);
        return NextResponse.json({ error: "Failed to connect to database" }, { status: 500 });
    }
}
