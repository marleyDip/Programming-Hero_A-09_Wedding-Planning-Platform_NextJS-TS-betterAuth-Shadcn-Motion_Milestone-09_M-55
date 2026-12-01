// app/api/db-check/route.ts
import { client } from "@/lib/mongodb";

export async function GET() {
  try {
    await client.db("admin").command({ ping: 1 });
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json(
      { ok: false, error: (e as Error).name },
      { status: 500 },
    );
  }
}
