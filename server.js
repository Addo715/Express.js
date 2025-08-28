import express from "express";
import logger from "./middleware/logger.js";
import postRouter from "./routers/post.js";

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(logger);

// homepage route 
app.get("/", (req, res) => {
  res.send("Welcome to the Posts API ");
});

// Routes
app.use("/posts", postRouter);

// Server
app.listen(port, () => {
  console.log(` Server running at http://localhost:${port}`);
});
