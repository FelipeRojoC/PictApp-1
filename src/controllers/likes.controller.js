const { Like } = require("../models");

// GET /likes
const getAll = async (req, res) => {
  try {
    const items = await Like.findAll();
    return res.status(200).json(items);
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Error fetching likes", error: err.message });
  }
};

// GET /likes/:id
const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Like.findByPk(id);
    if (!item) return res.status(404).json({ message: "Like not found" });
    return res.status(200).json(item);
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Error fetching like", error: err.message });
  }
};

// POST /likes
const create = async (req, res) => {
  try {
    const created = await Like.create(req.body);
    return res.status(201).json(created);
  } catch (err) {
    return res
      .status(400)
      .json({ message: "Error creating like", error: err.message });
  }
};

// PUT /likes/:id
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Like.findByPk(id);
    if (!item) return res.status(404).json({ message: "Like not found" });
    await item.update(req.body);
    return res.status(200).json(item);
  } catch (err) {
    return res
      .status(400)
      .json({ message: "Error updating like", error: err.message });
  }
};

// DELETE /likes/:id
const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Like.findByPk(id);
    if (!item) return res.status(404).json({ message: "Like not found" });
    await item.destroy();
    return res.status(204).send();
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Error deleting like", error: err.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
