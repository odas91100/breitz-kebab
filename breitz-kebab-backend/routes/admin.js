const express = require("express");
const router = express.Router();
const SHA256 = require("crypto-js/sha256");
const encBase64 = require("crypto-js/enc-base64");

const User = require("../models/User");

// Connexion de l'admin
router.post("/admin/login", async (req, res) => {
  try {
    // 1. On vérifie que tout est bien envoyé
    if (!req.body.email || !req.body.password) {
      return res.status(400).json({ message: "Missing parameters" });
    }
    // 2. On cherche l'admin par son email
    const foundUser = await User.findOne({ email: req.body.email });
    if (!foundUser) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    // 3. On re-chiffre le mot de passe reçu et on compare au hash stocké
    const newHash = SHA256(req.body.password + foundUser.salt).toString(
      encBase64
    );
    if (newHash !== foundUser.hash) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    // 4. On renvoie le token (jamais le hash ni le salt)
    return res.status(200).json({
      token: foundUser.token,
      email: foundUser.email,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

module.exports = router;
