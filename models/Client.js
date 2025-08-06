// models/Client.js
const mongoose = require("mongoose");

const clientSchema = new mongoose.Schema({
  username: { type: String, unique: true },
  password: String,
  IDBooksBorrowed: [Number],
});

module.exports = mongoose.model("Client", clientSchema);
