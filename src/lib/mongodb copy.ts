import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI as string;
if (!uri) throw new Error("MONGODB_URI is not set");

const g = globalThis as unknown as { _wedplanMongo?: MongoClient };

export const client =
  g._wedplanMongo ??
  (g._wedplanMongo = new MongoClient(uri, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 15_000,
    connectTimeoutMS: 15_000,
  }));

export const db = client.db(process.env.DB_NAME ?? "wedding-planning-platform");

console.log("MongoDB database:", db.databaseName);

/* const options = { maxPoolSize: 10, serverSelectionTimeoutMS: 8_000 };

let client: MongoClient;

if (process.env.NODE_ENV === "development") {
  const g = globalThis as unknown as { _wedplanMongo?: MongoClient };
  client = g._wedplanMongo ??= new MongoClient(uri, options);
} else {
  client = new MongoClient(uri, options);
} */

/* import { MongoClient } from "mongodb";

const g = globalThis as unknown as { _wedplanMongo?: MongoClient };

export const client =
  g._wedplanMongo ??
  new MongoClient(process.env.MONGODB_URI as string, {
    maxPoolSize: 10,
    maxIdleTimeMS: 60_000,
    serverSelectionTimeoutMS: 8_000,
  });

g._wedplanMongo = client; // keep it in production too, not only in dev

export const db = client.db(process.env.DB_NAME ?? "wedding-planning-platform");
*/

/* Basic Structure of MongoDB connection with Next.js API route

import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

const globalForMongo = globalThis;
const client = globalForMongo._mongoClient ?? new MongoClient(uri);
if (process.env.NODE_ENV !== "production") {
  globalForMongo._mongoClient = client;
}

export const db = client.db();
*/

/* import { attachDatabasePool } from "@vercel/functions";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI as string;
if (!uri) throw new Error("MONGODB_URI is not set");

const g = globalThis as unknown as { _wedplanMongo?: MongoClient };

if (!g._wedplanMongo) {
  g._wedplanMongo = new MongoClient(uri, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 15_000,
    connectTimeoutMS: 15_000,
  });

  // Attach once, when the client is first created, so idle connections
  // are closed cleanly before Vercel suspends the function instance.
  attachDatabasePool(g._wedplanMongo);
}

export const client = g._wedplanMongo;
export const db = client.db(process.env.DB_NAME ?? "wedding-planning-platform"); */

/* This  gives error: "MongoClient must be connected before calling db()"

import { attachDatabasePool } from "@vercel/functions";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI as string;
if (!uri) throw new Error("MONGODB_URI is not set");

const g = globalThis as unknown as { _wedplanMongo?: MongoClient };

export const client =
  g._wedplanMongo ??
  new MongoClient(uri, {
    maxPoolSize: 10,
    maxIdleTimeMS: 5_000,
    serverSelectionTimeoutMS: 8_000,
    // serverSelectionTimeoutMS: 15_000,
  });

if (!g._wedplanMongo) {
  attachDatabasePool(client);
  g._wedplanMongo = client;
} 

// g._wedplanMongo = client;
// attachDatabasePool(client);

export const db = client.db(process.env.DB_NAME ?? "wedding-planning-platform"); 

*/
