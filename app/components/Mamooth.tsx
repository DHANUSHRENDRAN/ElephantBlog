type ElephantRecord = {
  type?: string;
  description?: string;
};

async function getMammoth() {
  try {
    const res = await fetch("http://localhost:3000/api/elephants", {
      cache: "no-store",
    });

    if (!res.ok) return null;

    const data = (await res.json()) as ElephantRecord[];
    return data.find((e) => e.type?.trim().toLowerCase() === "mammoth") ?? null;
  } catch {
    return null;
  }
}

export default async function Mammoth() {
  const elephant = await getMammoth();

  return (
    <section
      id="Mammoth"
      className="min-h-screen grid grid-cols-2 items-center px-24 gap-20 bg-gray-50"
    >
      <div>
        <img
          src="/mamooth.jpeg"
          alt="Woolly Mammoth"
          className="w-full h-[420px] object-cover rounded-xl mb-8"
        />

        <h1 className="text-4xl font-semibold mb-4 text-black">Woolly Mammoth</h1>

        <p className="text-lg leading-relaxed mb-4 text-black">
          {elephant?.description ?? "No elephant data is available right now. Add data from the form or start the database service."}
        </p>
      </div>

      <div className="bg-white shadow-2xl p-10 rounded-xl text-lg w-full max-w-md justify-self-end text-black">
        <h2 className="text-2xl font-semibold mb-6">Quick Facts</h2>
        <ul className="space-y-3">
          <li>❄️ Lived during the Ice Age</li>
          <li>🧥 Thick fur and fat layer</li>
          <li>🗻 Habitat: Arctic tundra</li>
          <li>⌛ Extinct ~4,000 years ago</li>
        </ul>
      </div>
    </section>
  );
}