const mongoose = require("mongoose");

// Un produit du menu (kebab, tacos, boisson ou dessert)
const Product = mongoose.model("Product", {
  name: {
    required: true,
    type: String,
  },
  description: String,
  price: {
    required: true,
    type: Number,
  },
  category: String, // "kebab", "planche", "accompagnement", "dessert" ou "boisson"
  imageUrl: String,
  isAvailable: {
    type: Boolean,
    default: true, // true = affiché sur le menu
  },
});

module.exports = Product;
