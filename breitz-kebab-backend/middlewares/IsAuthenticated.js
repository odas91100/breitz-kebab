const User = require("../models/User");

// Vérifie que l'admin est connecté grâce à son token (envoyé en "Bearer TOKEN")
const isAuthenticated = async (req, res, next) => {
  try {
    if (!req.headers.authorization) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    // On retire "Bearer " pour ne garder que le token
    const token = req.headers.authorization.replace("Bearer ", "");
    const user = await User.findOne({ token: token });
    if (!user) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    // On range l'utilisateur trouvé pour la route qui suit
    req.user = user;
    return next(); // "OK, continue vers la route"
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = isAuthenticated;
