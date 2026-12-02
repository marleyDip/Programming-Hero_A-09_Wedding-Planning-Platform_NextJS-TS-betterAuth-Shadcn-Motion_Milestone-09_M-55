import { attachDatabasePool } from "@vercel/functions";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("MONGODB_URI is not configured");
}

const databaseName = process.env.DB_NAME ?? "wedding-planning-platform";

const globalForMongo = globalThis as typeof globalThis & {
  _wedplanMongo?: MongoClient;
};

function getMongoClient(): MongoClient {
  if (!globalForMongo._wedplanMongo) {
    const client = new MongoClient(uri!, {
      maxPoolSize: 10,
      minPoolSize: 0,
      maxIdleTimeMS: 60_000,
      serverSelectionTimeoutMS: 15_000,
      connectTimeoutMS: 15_000,
    });

    attachDatabasePool(client);

    // Log unexpected topology closure during diagnosis.
    client.on("topologyClosed", () => {
      console.error("[MongoDB] Topology closed");
    });

    client.on("topologyOpening", () => {
      console.info("[MongoDB] Topology opening");
    });

    globalForMongo._wedplanMongo = client;
  }

  return globalForMongo._wedplanMongo;
}

export const client = getMongoClient();

export const db = client.db(databaseName);

/* import { attachDatabasePool } from "@vercel/functions";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI as string;

if (!uri) {
  throw new Error("MONGODB_URI environment variable is not set");
}

const databaseName = process.env.DB_NAME || "wedding-planning-platform";

const globalForMongo = globalThis as typeof globalThis & {
  _wedplanMongo?: MongoClient;
};

function createMongoClient() {
  const mongoClient = new MongoClient(uri, {
    maxPoolSize: 10,
    minPoolSize: 0,
    serverSelectionTimeoutMS: 15_000,
    connectTimeoutMS: 15_000,
  });

  // Allow Vercel to manage database pool lifecycle.
  attachDatabasePool(mongoClient);

  return mongoClient;
}

export const client = (globalForMongo._wedplanMongo ??= createMongoClient());

export const db = client.db(databaseName);
 */
