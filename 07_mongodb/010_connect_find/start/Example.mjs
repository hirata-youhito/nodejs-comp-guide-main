import env from "dotenv";

env.config();

import { MongoClient, ServerApiVersion } from "mongodb";
// const { MongoClient, ServerApiVersion } = require("mongodb");
// const uri =
//   "mongodb+srv://hiratayouhitomforcelocal:<db_password>@cluster0.u5g1tek.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(process.env.MONGO_URI, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function getCollection() {
  // Connect the client to the server	(optional starting in v4.7)
  await client.connect();
  // Send a ping to confirm a successful connection
  await client.db("admin").command({ ping: 1 });
  const db = client.db("bookshelf");
  // ここまででコレクションの取得
  return db.collection("books");
}

async function findBooks() {
  try {
    const col = await getCollection();
    const cursor = col.find();
    const result = await cursor.toArray();
    console.log(result);
  } finally {
    // Ensures that the client will close when you finish/error
    await client.close();
  }
}

findBooks().catch(console.dir);
