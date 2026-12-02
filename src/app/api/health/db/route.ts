import { client, db } from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await client.db("admin").command({ ping: 1 });

    const userCount = await db.collection("user").countDocuments();

    const collections = await db.listCollections().toArray();

    return NextResponse.json({
      success: true,
      database: db.databaseName,
      connected: true,
      userCount,
      collections: collections.map((collection) => collection.name),
    });
  } catch (error) {
    console.error("[MongoDB Diagnostic]", error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}

/* import { client, db } from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await client.db("admin").command({ ping: 1 });

    return NextResponse.json({
      success: true,
      message: "MongoDB connection is healthy",
      database: db.databaseName,
      connected: true,
    });
  } catch (error) {
    console.error("MongoDB health check failed:", error);

    return NextResponse.json(
      {
        success: false,
        message: "MongoDB connection failed",
      },
      { status: 500 },
    );
  }
}
 */
