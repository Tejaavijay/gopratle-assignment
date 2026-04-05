const express = require("express");
const router = express.Router();
const Requirement = require("../models/requirement");

router.post("/create", async (req, res) => {
  try {
    const data = new Requirement(req.body);
    await data.save();
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;