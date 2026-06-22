import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { auth } from "@/app/lib/auth";

export async function GET() {
  const slots = await prisma.slot.findMany({
    where: { isBooked: false },
    include: { provider: true },
    orderBy: { startTime: "asc" },
  });
  return NextResponse.json(slots);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Not logged in" }, { status: 401 });
  }

  const provider = await prisma.user.findUnique({
    where: { email: session.user.email },
  });
  if (!provider) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const { startTime, endTime } = await req.json();

  const slot = await prisma.slot.create({
    data: {
      providerId: provider.id,
      startTime: new Date(startTime),
      endTime: new Date(endTime),
    },
  });

  return NextResponse.json(slot);
}