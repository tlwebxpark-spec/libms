const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Client = require("../models/Client");

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET;
const EXPIRES_IN = "3h";

// GET /login & /signup form
router.get(["/login", "/signup"], (req, res) => {
  const isSignup = req.path === "/signup";
  res.render("login", { layout: "main", isSignup, error: null });
});

// POST /signup
router.post("/signup", async (req, res) => {
  const { username, password } = req.body;
  try {
    if (await Client.findOne({ username })) {
      return res.status(400).json({ message: "User exists" });
    }
    const hash = await bcrypt.hash(password, 10);
    const user = await new Client({ username, password: hash }).save();

    const token = jwt.sign(
      { id: user._id, username: user.username },
      JWT_SECRET,
      { expiresIn: EXPIRES_IN }
    );
    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      maxAge: 3 * 60 * 60 * 1000,
    });
    res.json({ token });
  } catch {
    res.status(500).json({ message: "Signup error" });
  }
});

// POST /login
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await Client.findOne({ username });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    const token = jwt.sign(
      { id: user._id, username: user.username },
      JWT_SECRET,
      { expiresIn: EXPIRES_IN }
    );
    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      maxAge: 3 * 60 * 60 * 1000,
    });
    res.json({ token });
  } catch {
    res.status(500).json({ message: "Login error" });
  }
});

// POST /logout
router.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
});

module.exports = router;
