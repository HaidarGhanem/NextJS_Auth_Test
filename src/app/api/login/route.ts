import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import { encrypt } from "@/lib/auth";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  await connectToDatabase();
  const { email, password } = await request.json();

  const user = await User.findOne({ email });

  if (user && (await bcrypt.compare(password, user.password))) {
    const expires = new Date(Date.now() + 15 * 60 * 1000);
    const session = await encrypt({ userId: user._id, email: user.email });
    const response = NextResponse.json({ message: "Success" }, { status: 200 });
    response.cookies.set("session", session, { expires, httpOnly: true });
    return response;
  }

  return NextResponse.json({ message: "Invalid credentials" }, { status: 401 }); 
}