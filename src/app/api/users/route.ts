import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function GET() {
  await connectToDatabase();
  const users = await User.find({}, "-password"); 
  return NextResponse.json(users);
}

export async function POST(request: Request) {
  await connectToDatabase();
  const { name, email, password } = await request.json();
  
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await User.create({ name, email, password: hashedPassword });
  
  return NextResponse.json(newUser, { status: 201 });
}