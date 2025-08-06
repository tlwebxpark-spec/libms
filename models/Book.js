// models/Book.js
const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  title: String,
  author: String,
  available: Boolean,
});

module.exports = mongoose.model("Book", bookSchema);
