import express from "express";
const router = express.Router();

let posts = []; // store posts in memory

// Get all posts
router.get("/", (req, res) => {
  res.json(posts);
});

// Get one post
router.get("/:id", (req, res) => {
  const post = posts.find(p => p.id === req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });
  res.json(post);
});

// Create post
router.post("/", (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ message: "Title and content required" });
  }

  const id = Date.now().toString();
  const now = new Date().toISOString();

  const newPost = { id, title, content, createdAt: now, updatedAt: now };
  posts.push(newPost);

  res.status(201).json(newPost);
});

// Update post
router.put("/:id", (req, res) => {
  const post = posts.find(p => p.id === req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });

  const { title, content } = req.body;
  post.title = title || post.title;
  post.content = content || post.content;
  post.updatedAt = new Date().toISOString();

  res.status(200).json(post);
});

// Delete post
router.delete("/:id", (req, res) => {
  const index = posts.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Post not found" });

  const deleted = posts.splice(index, 1);
  res.json({ message: "Post deleted", post: deleted[0] });
});

export default router;
