const express = require("express");
const Book = require("../models/Book");
const Client = require("../models/Client");
const router = express.Router();

// Require login for all /books routes
router.use((req, res, next) => {
  if (!req.session.user) return res.redirect("/login");
  next();
});

// Show “My Borrow” list (borrow page)
router.get("/borrow", async (req, res) => {
  const books = await Book.find({ available: true }).lean();
  res.render("borrow", {
    layout: "main",
    user: req.session.user,
    books,
    activeBorrow: true,
  });
});

// Borrow a book
router.post("/borrow", async (req, res) => {
  const { bookId } = req.body;
  const userDoc = await Client.findById(req.session.user._id);
  const book = await Book.findOne({ id: bookId, available: true });
  if (book) {
    book.available = false;
    await book.save();
    userDoc.IDBooksBorrowed.push(book.id);
    await userDoc.save();
    req.session.user = userDoc.toObject();
  }
  res.redirect("/books/borrow");
});

// Show Home / Return page
router.get("/return", async (req, res) => {
  const userDoc = await Client.findById(req.session.user._id).lean();
  const borrowed = await Book.find({
    id: { $in: userDoc.IDBooksBorrowed },
  }).lean();
  res.render("home", {
    layout: "main",
    user: req.session.user,
    borrowed,
    activeHome: true,
  });
});

// Return selected books
router.post("/return", async (req, res) => {
  const { returnIds = [] } = req.body;
  const userDoc = await Client.findById(req.session.user._id);
  const toReturn = Array.isArray(returnIds) ? returnIds : [returnIds];

  for (let id of toReturn) {
    await Book.findOneAndUpdate({ id: Number(id) }, { available: true });
    userDoc.IDBooksBorrowed = userDoc.IDBooksBorrowed.filter(
      (b) => b !== Number(id)
    );
  }

  await userDoc.save();
  req.session.user = userDoc.toObject();
  res.redirect("/books/return");
});

module.exports = router;
