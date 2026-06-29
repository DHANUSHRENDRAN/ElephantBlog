"use client";

import { useState } from "react";

export default function AddElephant() {
  const [type, setType] = useState("");
  const [description, setDescription] = useState("");

  const submitData = async () => {
    await fetch("/api/elephants", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ type, description }),
    });

    alert("Data Added to DB");
  };

  return (
    <div className="p-10">
      <input
        placeholder="Type (Asian/African/Mammoth)"
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="border p-2 mr-2"
      />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border p-2 mr-2 w-96"
      />

      <button
        onClick={submitData}
        className="bg-black text-white px-4 py-2"
      >
        Add
      </button>
    </div>
  );
}
