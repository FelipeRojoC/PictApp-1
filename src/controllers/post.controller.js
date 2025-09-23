const { Post } = require("../models");

// GET /posts
const getAll = async (req, res) => {
  try {
    const items = await Post.findAll();
    return res.status(200).json(items);
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Error fetching posts", error: err.message });
  }
};

// GET /posts/:id
const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Post.findByPk(id);
    if (!item) return res.status(404).json({ message: "Post not found" });
    return res.status(200).json(item);
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Error fetching post", error: err.message });
  }
};

// POST /posts
const create = async (req, res) => {
  try {
    const created = await Post.create(req.body);
    return res.status(201).json(created);
  } catch (err) {
    return res
      .status(400)
      .json({ message: "Error creating post", error: err.message });
  }
};

// PUT /posts/:id
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Post.findByPk(id);
    if (!item) return res.status(404).json({ message: "Post not found" });
    await item.update(req.body);
    return res.status(200).json(item);
  } catch (err) {
    return res
      .status(400)
      .json({ message: "Error updating post", error: err.message });
  }
};

// DELETE /posts/:id
const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Post.findByPk(id);
    if (!item) return res.status(404).json({ message: "Post not found" });
    await item.destroy();
    return res.status(204).send();
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Error deleting post", error: err.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
