require("dotenv").config();
const express = require("express");
const session = require("express-session");
const mongoose = require("mongoose");
const path = require("path");

const authRouter = require("./routes/auth");
const booksRouter = require("./routes/books");
const sessionTimeout = require("./utils/sessionTimeout");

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

// 2. View engine (Handlebars) with prototype access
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
app.use(express.static(path.join(__dirname, "public")));
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 3 * 60 * 1000 }, // 3-minute idle timeout
  })
);
app.use(sessionTimeout);

// 4. Routes
app.use("/", authRouter);
app.use("/books", booksRouter);

// 5. Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
