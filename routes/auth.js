const express = require("express");
const bcrypt = require("bcrypt");
const Client = require("../models/Client");
const router = express.Router();

// 1. Redirect “/” to /login
router.get("/", (req, res) => {
  res.redirect("/login");
});

// 2. Show Login form
router.get("/login", (req, res) => {
  res.render("login", {
    layout: "main",
    user: req.session.user || null,
    isSignup: false,
    error: null,
  });
});

// 3. Show Signup form
router.get("/signup", (req, res) => {
  res.render("login", {
    layout: "main",
    user: req.session.user || null,
    isSignup: true,
    error: null,
  });
});

// 4. Handle Signup
router.post("/signup", async (req, res) => {
  const { username, password } = req.body;
  try {
    const exists = await Client.findOne({ username }).lean();
    if (exists) {
      return res.render("login", {
        layout: "main",
        user: null,
        isSignup: true,
        error: "User already exists",
      });
    }
    const hash = await bcrypt.hash(password, 10);
    const newUser = new Client({
      username,
      password: hash,
      IDBooksBorrowed: [],
    });
    await newUser.save();
    req.session.user = newUser.toObject();
    res.redirect("/books/return");
  } catch (err) {
    res.render("login", {
      layout: "main",
      user: null,
      isSignup: true,
      error: "Signup error, please try again",
    });
  }
});

// 5. Handle Login
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await Client.findOne({ username }).lean();
    if (!user) {
      return res.render("login", {
        layout: "main",
        user: null,
        isSignup: false,
        error: "Invalid credentials",
      });
    }
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return res.render("login", {
        layout: "main",
        user: null,
        isSignup: false,
        error: "Invalid credentials",
      });
    }
    delete user.password;
    req.session.user = user;
    res.redirect("/books/return");
  } catch (err) {
    res.render("login", {
      layout: "main",
      user: null,
      isSignup: false,
      error: "Login error, please try again",
    });
  }
});

// 6. Handle Logout
router.post("/logout", (req, res) => {
  req.session.destroy(() => res.redirect("/login"));
});

module.exports = router;
