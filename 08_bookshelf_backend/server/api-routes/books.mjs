import express from "express";
import { body } from "express-validator";
import { requestErrorHandler } from "../helpers/helper.mjs";
import {
  getBookById,
  getAllBooks,
  deleteBook,
  registerBook,
  updateBook,
} from "../controllers/books.mjs";
// import Book from "../models/book.mjs";

const router = express.Router();

// function requestErrorHandler(controller) {
//   return async function (req, res, next) {
//     try {
//       return await controller(req, res, next);
//     } catch (err) {
//       next(err);
//     }
//   };
// }

// router.get('/', requestErrorHandler(getAllBooks));
// router.get("/", async function (req, res) {
//   const book = await Book.find().sort({ updatedAt: -1 });
//   res.json(book);
//   res.send("/api/books");
// });
router.get("/", getAllBooks);

// router.get("/:id", requestErrorHandler(getBookById));
router.get("/:id", getBookById);

// router.post(
//   "/",
//   body("title").notEmpty(),
//   body("description").notEmpty(),
//   body("comment").notEmpty(),
//   body("rating").notEmpty().isInt({ min: 1, max: 5 }),
//   requestErrorHandler(registBook)
// );
// router.post("/", body("title").notEmpty().withMessage("エラーメッセージ"));
router.post(
  "/",
  body("title").notEmpty().withMessage("エラーメッセージ"),
  body("description").notEmpty(),
  body("comment").notEmpty(),
  body("rating").notEmpty().isInt({ min: 1, max: 5 }),
  registerBook
);

// validator.js
// https://github.com/validatorjs/validator.js
// router.patch(
//   "/:id",
//   body("title").optional().notEmpty(),
//   body("description").optional().notEmpty(),
//   body("comment").optional().notEmpty(),
//   body("rating").optional().notEmpty().isInt({ min: 1, max: 5 }),
//   requestErrorHandler(updateBook)
// );
router.patch(
  "/:id",
  body("title").notEmpty().optional().withMessage("エラーメッセージ"),
  body("description").notEmpty().optional(),
  body("comment").notEmpty().optional(),
  body("rating").notEmpty().optional().isInt({ min: 1, max: 5 }),
  updateBook
);

router.delete("/:id", requestErrorHandler(deleteBook));
// router.delete("/:id", async function (req, res) {
//   const _id = req.params.id;
//   await Book.deleteOne(_id);
//   res.json({ msg: `deleted _id: ${_id}` });
// });

export default router;
