const express = require("express");
const Book = require("../models/Book");
const Client = require("../models/Client");
const verifyJWT = require("../middleware/verifyJWT");

const router = express.Router();

// Protect all /books routes
router.use(verifyJWT);

// GET /books/borrow
router.get("/borrow", async (req, res) => {
  const books = await Book.find({ available: true }).lean();
  res.render("borrow", {
    layout: "main",
    user: req.user,
    books,
    activeBorrow: true,
  });
});

// POST /books/borrow
router.post("/borrow", async (req, res) => {
  const { bookId } = req.body;
  const userDoc = await Client.findById(req.user.id);
  const book = await Book.findOne({ id: bookId, available: true });
  if (book) {
    book.available = false;
    await book.save();
    userDoc.IDBooksBorrowed.push(book.id);
    await userDoc.save();
  }
  res.json({ message: "Borrowed" });
});

// GET /books/return
router.get("/return", async (req, res) => {
  const userDoc = await Client.findById(req.user.id).lean();
  const borrowed = await Book.find({
    id: { $in: userDoc.IDBooksBorrowed },
  }).lean();
  res.render("home", {
    layout: "main",
    user: req.user,
    borrowed,
    activeHome: true,
  });
});

// POST /books/return
router.post("/return", async (req, res) => {
  const { returnIds = [] } = req.body;
  const userDoc = await Client.findById(req.user.id);
  const toReturn = Array.isArray(returnIds) ? returnIds : [returnIds];

  for (let id of toReturn) {
    await Book.findOneAndUpdate({ id: Number(id) }, { available: true });
    userDoc.IDBooksBorrowed = userDoc.IDBooksBorrowed.filter(
      (b) => b !== Number(id)
    );
  }
  await userDoc.save();
  res.json({ message: "Returned" });
});

module.exports = router;
