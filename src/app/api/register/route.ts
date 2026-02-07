import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs"; 

export async function GET() {
  try {
    await connectToDatabase();

    const hashedPassword = await bcrypt.hash("haidar", 10);
    const newUser = await User.create({
      name: "Haidar",
      email: "haidar@gmail.com",
      password: hashedPassword, 
    });

    return NextResponse.json({ message: "Done", user: newUser });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}