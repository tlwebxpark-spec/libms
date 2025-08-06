require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");
const path = require("path");

const authRouter = require("./routes/auth");
const booksRouter = require("./routes/books");

const app = express();
const PORT = process.env.PORT || 3000;

// 1. Connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB error:", err));

// 2. Handlebars setup
const { engine } = require("express-handlebars");
app.engine(
  "handlebars",
  engine({
    runtimeOptions: {
      allowProtoPropertiesByDefault: true,
      allowProtoMethodsByDefault: true,
    },
  })
);
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "views"));

// 3. Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// 4. Root redirect
app.get("/", (req, res) => {
  res.redirect("/login");
});

// 5. Routes
app.use("/", authRouter);
app.use("/books", booksRouter);

// 6. Start
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
