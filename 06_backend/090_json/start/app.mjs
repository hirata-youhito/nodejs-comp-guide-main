import * as http from "http";
import express from "express";

const PORT = 8080;
const app = express();

app.get("/", function (req, res) {
  res.send({ message: "hello", number: 1, array: [1, 2, 3] });
});

app.listen(PORT, function () {
  console.log(`Server start: http://localhost:${PORT}`);
});
