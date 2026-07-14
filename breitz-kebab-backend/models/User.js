const mongoose = require("mongoose");

// L'administrateur du restaurant (un seul compte, créé par le seed)
const User = mongoose.model("User", {
  email: {
    unique: true,
    type: String,
  },
  token: String, // jeton de connexion renvoyé au client
  hash: String, // mot de passe chiffré = SHA256(password + salt)
  salt: String, // grain de sel aléatoire
});

module.exports = User;
