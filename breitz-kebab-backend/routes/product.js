const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const isAuthenticated = require("../middlewares/IsAuthenticated");

// Liste des produits (public), filtre optionnel : ?category=planche
router.get("/products", async (req, res) => {
  try {
    const filters = {};
    if (req.query.category) {
      filters.category = req.query.category;
    }
    const products = await Product.find(filters);
    return res.status(200).json(products);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// Détail d'un produit (public)
router.get("/products/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Produit introuvable" });
    }
    return res.status(200).json(product);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// Créer un produit (protégé : admin connecté)
router.post("/products", isAuthenticated, async (req, res) => {
  try {
    if (!req.body.name || !req.body.price || !req.body.category) {
      return res.status(400).json({ message: "Missing parameters" });
    }
    const newProduct = new Product({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      imageUrl: req.body.imageUrl,
      isAvailable:
        req.body.isAvailable !== undefined ? req.body.isAvailable : true,
    });
    await newProduct.save();
    return res.status(201).json(newProduct);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// Modifier un produit (protégé : admin connecté)
router.put("/products/:id", isAuthenticated, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Produit introuvable" });
    }
    // On met à jour seulement les champs envoyés
    if (req.body.name) product.name = req.body.name;
    if (req.body.description) product.description = req.body.description;
    if (req.body.price) product.price = req.body.price;
    if (req.body.category) product.category = req.body.category;
    if (req.body.imageUrl) product.imageUrl = req.body.imageUrl;
    if (req.body.isAvailable !== undefined) {
      product.isAvailable = req.body.isAvailable;
    }
    await product.save();
    return res.status(200).json(product);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// Supprimer un produit (protégé : admin connecté)
router.delete("/products/:id", isAuthenticated, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Produit introuvable" });
    }
    return res.status(200).json({ message: "Produit supprimé" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

module.exports = router;
