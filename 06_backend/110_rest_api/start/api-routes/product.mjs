import express from "express";

const router = express.Router();

const products = [
  { name: "table", price: 1000 },
  { name: "chair", price: 100 },
  { name: "clock", price: 700 },
];

router.get("/:id", function (req, res) {
  const targetProduct = products[req.params.id];
  res.json(targetProduct);
});

router.post("/", function (req, res) {
  const newProduct = req.body;
  products.push(newProduct);
  console.log(products);
  res.json(newProduct);
});

router.delete("/:id", function (req, res) {
  const newProduct = req.params.id;
  products.push(newProduct);
  console.log(products);
  res.json(newProduct);
});

router.patch("/:id", function (req, res) {
  const targetProduct = products[req.params.id];
  if (req.body.hasOwnProperty("name")) {
    targetProduct.name = req.body.name;
  }
  if (req.body.hasOwnProperty("price")) {
    targetProduct.price = req.body.price;
  }
  console.log(products);
  res.json(targetProduct);
});

export default router;
