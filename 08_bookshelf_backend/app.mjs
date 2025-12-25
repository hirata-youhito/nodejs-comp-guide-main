// 99_bookshelfフォルダに解答が入っている
import express from "express";
import apiRoutes from "./server/api-routes/index.mjs";
import env from "dotenv";
import "server/helpers/db.mjs";

env.config();

const app = express();
const port = env.process.PORT || 8080;

app.use(express.json());

// API
app.use("/api", apiRoutes);

app.listen(port, () => {
  console.log(`Server start: http://localhost:${port}`);
});
