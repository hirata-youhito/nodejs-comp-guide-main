import env from "dotenv";
env.config();

import { MongoClient, ServerApiVersion, ObjectId } from "mongodb";
const client = new MongoClient(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverApi: ServerApiVersion.v1,
});

async function getCollection() {
  try {
    await client.connect();
    const db = client.db("bookshelf");
    return db.collection("books");
  } catch {
    // await client.close();
  }
}
// クエリ
// https://www.mongodb.com/docs/manual/reference/operator/query/
// https://www.mongodb.com/docs/manual/reference/operator/query/regex/

getAllBooks();
async function getAllBooks() {
  const col = await getCollection();
  debugger;
  // let cursor = col.find({
  //   $or: [({ rating: 5 }, { title: "バックエンド開発" })],
  // });
  // let cursor = col.find({
  //   title: { $in: ["バックエンド開発", "フロントエンド開発"] },
  // });
  let cursor = col.find({ _id: new ObjectId("6334634881d8ae4ba04fbc8e") });
  const result = await cursor.toArray();
  console.log(result);

  //   await client.close();
}
