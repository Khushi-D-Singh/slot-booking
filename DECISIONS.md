# Decisions

## Stack
- Next.js (App Router) + TypeScript + Tailwind
- PostgreSQL (hosted on Neon) + Prisma as the ORM
- NextAuth (Credentials provider) for login
- bcryptjs to hash passwords

## Key decisions

**Preventing double bookings**: I made the `slotId` field on the Booking table unique in the database. So even if two people try to book the same slot at the exact same time, the database itself will only let one of those bookings succeed — it's not just a check in my code, it's enforced at the database level, which is much safer. The booking and the "mark slot as booked" step happen together in a single transaction, so there's no gap where two people could slip through at once.

**Showing the right time to each person**: I store every time in UTC in the database (this is the default and the safest way to avoid confusion). When the page displays a time, the browser automatically converts it to whatever timezone the viewer is in. So a provider in one timezone and a person booking from another timezone will each see the correct time for where they are. I also save each user's timezone when they sign up, in case it's needed later (like for sending emails), but right now the display relies on the browser doing the conversion.

**No separate provider/user roles**: Right now, anyone who signs in can both create slots and book them — I didn't build separate roles. I cut this on purpose because of the time limit. In a real version, I'd add a "role" field so only providers could create slots.

**Reschedule**: Instead of building a separate "reschedule" feature, I just let people cancel their booking and book a new slot. It does the same job, and it reuses the same booking logic I already built, so it was the simpler and safer choice given the time I had.

## What I'd improve with more time
- Add real provider vs user roles, so random users can't create slots
- Add filtering and pagination to the available slots page
- Make reschedule a single atomic action, so someone can't accidentally end up with no booking at all if something fails halfway
- Polish the UI — loading states, better error messages, nicer design
- Use the saved timezone field to format times on the server too, not just rely on the browser
- Write tests specifically for the booking logic, to prove two people really can't book the same slot at once

## What's weak
- Anyone can create a slot right now, not just providers — this needs proper roles before it'd be production-ready
- No pagination or filtering on the slots list yet — would be a problem with a lot of slots
- Forms don't validate much (e.g. nothing stops you from setting an end time before the start time)
- No email verification or "forgot password" flow
- The UI works but isn't polished — I focused my time on getting the logic right rather than making it look nice