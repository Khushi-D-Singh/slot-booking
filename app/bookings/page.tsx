"use client";
import { useEffect, useState } from "react";

type Booking = {
  id: string;
  status: string;
  slot: {
    startTime: string;
    endTime: string;
    provider: { name: string };
  };
};

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [message, setMessage] = useState("");

  const loadBookings = async () => {
    const res = await fetch("/api/bookings");
    const data = await res.json();
    setBookings(data);
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleCancel = async (id: string) => {
    setMessage("");
    const res = await fetch(`/api/bookings/${id}`, { method: "DELETE" });

    if (res.ok) {
      setMessage("Booking cancelled.");
      loadBookings();
    } else {
      setMessage("Failed to cancel.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6">
      <h1 className="text-2xl font-bold mb-4">My Bookings</h1>
      {message && <p className="mb-3 text-sm">{message}</p>}
      <div className="flex flex-col gap-3">
        {bookings.length === 0 && <p>No bookings yet.</p>}
        {bookings.map((b) => (
          <div key={b.id} className="border rounded p-4 flex justify-between items-center">
            <div>
              <p className="font-medium">
                {new Date(b.slot.startTime).toLocaleString()} -{" "}
                {new Date(b.slot.endTime).toLocaleString()}
              </p>
              <p className="text-sm text-gray-500">Provider: {b.slot.provider.name}</p>
            </div>
            <button
              onClick={() => handleCancel(b.id)}
              className="bg-red-600 text-white px-3 py-1 rounded"
            >
              Cancel
            </button>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm">
        <a href="/slots" className="underline">Browse available slots</a>
      </p>
    </div>
  );
}