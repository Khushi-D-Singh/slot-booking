"use client";
import { useEffect, useState } from "react";

type Slot = {
  id: string;
  startTime: string;
  endTime: string;
  provider: { name: string; timezone: string };
};

export default function SlotsPage() {
  const [slots, setSlots] = useState<Slot[]>([]);
  const [message, setMessage] = useState("");

  const loadSlots = async () => {
    const res = await fetch("/api/slots");
    const data = await res.json();
    setSlots(data);
  };

  useEffect(() => {
    loadSlots();
  }, []);

  const handleBook = async (slotId: string) => {
    setMessage("");
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slotId }),
    });

    if (res.ok) {
      setMessage("Booked successfully!");
      loadSlots();
    } else {
      const data = await res.json();
      setMessage(data.error || "Failed to book");
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6">
      <h1 className="text-2xl font-bold mb-4">Available Slots</h1>
      {message && <p className="mb-3 text-sm">{message}</p>}
      <div className="flex flex-col gap-3">
        {slots.length === 0 && <p>No available slots right now.</p>}
        {slots.map((slot) => (
          <div key={slot.id} className="border rounded p-4 flex justify-between items-center">
            <div>
              <p className="font-medium">
                {new Date(slot.startTime).toLocaleString()} -{" "}
                {new Date(slot.endTime).toLocaleString()}
              </p>
              <p className="text-sm text-gray-500">Provider: {slot.provider.name}</p>
            </div>
            <button
              onClick={() => handleBook(slot.id)}
              className="bg-black text-white px-3 py-1 rounded"
            >
              Book
            </button>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm flex gap-4">
        <a href="/create-slot" className="underline">Create a slot</a>
        <a href="/my-bookings" className="underline">My Bookings</a>
      </p>
    </div>
  );
}