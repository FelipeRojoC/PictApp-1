const { Comment } = require("../models");

// GET /comments
const getAll = async (req, res) => {
  try {
    const items = await Comment.findAll();
    return res.status(200).json(items);
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Error fetching comments", error: err.message });
  }
};

// GET /comments/:id
const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Comment.findByPk(id);
    if (!item) return res.status(404).json({ message: "Comment not found" });
    return res.status(200).json(item);
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Error fetching comment", error: err.message });
  }
};

// POST /comments
const create = async (req, res) => {
  try {
    const created = await Comment.create(req.body);
    return res.status(201).json(created);
  } catch (err) {
    return res
      .status(400)
      .json({ message: "Error creating comment", error: err.message });
  }
};

// PUT /comments/:id
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Comment.findByPk(id);
    if (!item) return res.status(404).json({ message: "Comment not found" });
    await item.update(req.body);
    return res.status(200).json(item);
  } catch (err) {
    return res
      .status(400)
      .json({ message: "Error updating comment", error: err.message });
  }
};

// DELETE /comments/:id
const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Comment.findByPk(id);
    if (!item) return res.status(404).json({ message: "Comment not found" });
    await item.destroy();
    return res.status(204).send();
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Error deleting comment", error: err.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
