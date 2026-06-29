"use client";

import { useState } from "react";

export default function AddElephant() {
  const [type, setType] = useState("");
  const [description, setDescription] = useState("");

  const submitData = async () => {
    try {
      const res = await fetch("/api/elephants", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, description }),
      });

      if (!res.ok) {
        throw new Error("Unable to save data right now.");
      }

      alert("Data Added");
      setType("");
      setDescription("");
    } catch {
      alert("Data could not be added. Make sure the database is running.");
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-3xl font-semibold text-center">Add Elephant Data</h2>

      <input
        placeholder="Type (Asian / African / Mammoth)"
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="border p-3 rounded-lg"
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border p-3 rounded-lg h-32"
      />

      <button
        onClick={submitData}
        className="bg-black text-white py-3 rounded-lg hover:bg-gray-800"
      >
        Add Data
      </button>
    </div>
  );
}
