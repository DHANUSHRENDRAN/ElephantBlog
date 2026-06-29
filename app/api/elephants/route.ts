import { connectDB } from "@/lib/db";
import Elephant from "@/lib/Elephant";

export async function GET() {
  const connected = await connectDB();
  if (!connected) {
    return Response.json([], { status: 503 });
  }

  const data = await Elephant.find();
  return Response.json(data);
}

export async function POST(req: Request) {
  const connected = await connectDB();
  if (!connected) {
    return Response.json({ error: "MongoDB is not available" }, { status: 503 });
  }

  const body = await req.json();

  const newElephant = await Elephant.create({
    type: body.type,
    description: body.description,
  });

  return Response.json(newElephant);
}
