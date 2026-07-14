const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
require("dotenv").config();

app.use(express.json());
app.use(cors());

// Connexion à la base de données
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connecté"))
  .catch((error) => console.log("MongoDB erreur", error.message));

// On branche les fichiers de routes
const adminRoutes = require("./routes/admin");
const productRoutes = require("./routes/product");
const contactRoutes = require("./routes/contact");
app.use("/api", adminRoutes);
app.use("/api", productRoutes);
app.use("/api", contactRoutes);

// Route de test
app.get("/", (req, res) => {
  return res.status(200).json("Bienvenue sur le backend Breit'z Kebab 🥙");
});

// Si aucune route ne correspond → 404
app.all(/.*/, (req, res) => {
  return res.status(404).json("Not found");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server started : ${PORT}`);
});
