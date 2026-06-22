import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { auth } from "@/app/lib/auth";

export async function GET() {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Not logged in" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  const bookings = await prisma.booking.findMany({
    where: { userId: user.id, status: "confirmed" },
    include: { slot: { include: { provider: true } } },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(bookings);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Not logged in" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  const { slotId } = await req.json();

  try {
    const result = await prisma.$transaction(async (tx) => {
      const slot = await tx.slot.findUnique({ where: { id: slotId } });
      if (!slot || slot.isBooked) {
        throw new Error("Slot not available");
      }

      const booking = await tx.booking.create({
        data: { slotId, userId: user.id },
      });

      await tx.slot.update({
        where: { id: slotId },
        data: { isBooked: true },
      });

      return booking;
    });

    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json({ error: "Slot already booked or unavailable" }, { status: 400 });
  }
}