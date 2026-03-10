import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Candidat from "@/models/Candidat";

export async function GET() {
  await connectDB();
  const candidats = await Candidat.find();
  return NextResponse.json(candidats);
}