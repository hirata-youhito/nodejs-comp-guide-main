import { connect, Schema, model } from "mongoose";
import env from "dotenv";
env.config();

// const mongoose = require("mongoose");
// mongoose.connect("mongodb://127.0.0.1:27017/test");
mongoose.connect(process.env.MONGO_URI);

const catSchema = new Schema({
  name: String,
});
const Cat = mongoose.model("Cat", catSchema);

const kitty = new Cat();
kitty.name = "Zildjian";
kitty.save().then(() => console.log("meow"));
