"use client";
import { useState } from "react";

export default function CreateSlotPage() {
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    const res = await fetch("/api/slots", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ startTime, endTime }),
    });

    if (res.ok) {
      setMessage("Slot created!");
      setStartTime("");
      setEndTime("");
    } else {
      const data = await res.json();
      setMessage(data.error || "Failed to create slot");
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-20 p-6 border rounded">
      <h1 className="text-2xl font-bold mb-4">Create a Slot</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <label className="text-sm">Start Time</label>
        <input
          type="datetime-local"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <label className="text-sm">End Time</label>
        <input
          type="datetime-local"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
          className="border p-2 rounded"
          required
        />
        {message && <p className="text-sm">{message}</p>}
        <button type="submit" className="bg-black text-white p-2 rounded">
          Create Slot
        </button>
      </form>
      <p className="mt-3 text-sm">
        <a href="/slots" className="underline">View available slots</a>
      </p>
    </div>
  );
}