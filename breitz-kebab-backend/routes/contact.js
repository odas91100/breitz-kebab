const express = require("express");
const router = express.Router();
const Message = require("../models/Message");

// Enregistrer un message de contact (public)
router.post("/contact", async (req, res) => {
  try {
    // On vérifie que tout est bien envoyé
    if (!req.body.name || !req.body.email || !req.body.message) {
      return res.status(400).json({ message: "Missing parameters" });
    }
    const newMessage = new Message({
      name: req.body.name,
      email: req.body.email,
      message: req.body.message,
    });
    await newMessage.save();
    return res.status(201).json({ message: "Message bien reçu !" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

module.exports = router;
