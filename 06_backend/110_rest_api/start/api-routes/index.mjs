import express from "express";
import productsRouter from "./product.mjs";

const apiRouter = express.Router();
apiRouter.use("/products", productsRouter);

export default apiRouter;
