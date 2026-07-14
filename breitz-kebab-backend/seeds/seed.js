require("dotenv").config();
const mongoose = require("mongoose");
const uid2 = require("uid2");
const SHA256 = require("crypto-js/sha256");
const encBase64 = require("crypto-js/enc-base64");

const User = require("../models/User");
const Product = require("../models/Product");

// Petite fonction pour créer le compte admin avec son mot de passe chiffré
const buildAdmin = (email, password) => {
  const salt = uid2(16);
  const token = uid2(32);
  const hash = SHA256(password + salt).toString(encBase64);
  return { email: email, salt: salt, token: token, hash: hash };
};

// Le vrai menu de Breit'z Kebab (Kebab Breton, Port du Crouesty)
const products = [
  // --- Kebabs (galette de sarrasin) ---
  {
    name: "Le Kebab Breton",
    description:
      "Poulet & veau, salade, tomate, oignon, chou — galette de sarrasin ou pain classique, 2 sauces au choix, frites maison.",
    price: 15.0,
    category: "kebab",
    imageUrl: "https://images.unsplash.com/photo-1662116765994-1e4200c43589?w=600",
    isAvailable: true,
  },
  {
    name: "Galette Kebab simple",
    description: "La galette de sarrasin garnie façon kebab, sans frites.",
    price: 10.0,
    category: "kebab",
    imageUrl: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=600",
    isAvailable: true,
  },
  {
    name: "Menu Enfant",
    description: "Demi-portion, frites maison et une boisson.",
    price: 10.0,
    category: "kebab",
    imageUrl: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=600",
    isAvailable: true,
  },

  // --- Planches à partager ---
  {
    name: "Planche Mixte du Crouesty",
    description:
      "Crevettes tempura, croquettes de fromage, frites maison, onion rings, 3 sauces. La planche groupe par excellence.",
    price: 24.0,
    category: "planche",
    imageUrl: "https://images.unsplash.com/photo-1576866209830-589e1bfbaa4d?w=600",
    isAvailable: true,
  },
  {
    name: "Planche du Port",
    description:
      "Crevettes, saumon fumé, bulots, sauce citron / mayo maison, pain. Le meilleur de la criée.",
    price: 26.0,
    category: "planche",
    imageUrl: "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=600",
    isAvailable: true,
  },
  {
    name: "Planche Breizh — Fromage & Charcuterie",
    description:
      "Jambon sec, saucisson artisanal, tomme bretonne, camembert, cornichons, pain grillé.",
    price: 21.0,
    category: "planche",
    imageUrl: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=600",
    isAvailable: true,
  },
  {
    name: "Planche Kebab",
    description:
      "Émincé de viande kebab poulet/veau, frites maison, oignons frits, 3 sauces maison, pain.",
    price: 19.0,
    category: "planche",
    imageUrl: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600",
    isAvailable: true,
  },

  // --- Accompagnements ---
  {
    name: "Crevettes Tempura du Port",
    description: "Crevettes en tempura croustillante, sauce maison.",
    price: 6.5,
    category: "accompagnement",
    imageUrl: "https://images.unsplash.com/photo-1633504581786-316c8002b1b9?w=600",
    isAvailable: true,
  },
  {
    name: "Croquettes de Tomme Bretonne",
    description: "Croquettes fondantes à la tomme bretonne.",
    price: 5.5,
    category: "accompagnement",
    imageUrl: "https://images.unsplash.com/photo-1531749668029-2db88e4276c7?w=600",
    isAvailable: true,
  },
  {
    name: "Oignons Rosés Frits",
    description: "Onion rings d'oignons rosés de Roscoff, bien croustillants.",
    price: 4.5,
    category: "accompagnement",
    imageUrl: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=600",
    isAvailable: true,
  },
  {
    name: "Frites maison",
    description: "Pommes de terre fraîches, frites maison.",
    price: 4.0,
    category: "accompagnement",
    imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600",
    isAvailable: true,
  },

  // --- Desserts maison ---
  {
    name: "Cookie Géant Maison",
    description: "Servi tiède. Choco noir · triple choco · caramel beurre salé.",
    price: 5.0,
    category: "dessert",
    imageUrl: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600",
    isAvailable: true,
  },
  {
    name: "Crumble aux Pommes Bretonnes",
    description: "Pommes, beurre salé, cassonade, crumble croustillant. Servi tiède.",
    price: 5.5,
    category: "dessert",
    imageUrl: "https://images.unsplash.com/photo-1562007908-17c67e878c88?w=600",
    isAvailable: true,
  },
  {
    name: "Tiramisu Maison",
    description: "En verrine. Classique café · spéculoos · caramel beurre salé.",
    price: 5.0,
    category: "dessert",
    imageUrl: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600",
    isAvailable: true,
  },
  {
    name: "Salade de Fruits Frais",
    description: "De saison : fraises, melon, pastèque, ananas, kiwi, raisin.",
    price: 5.0,
    category: "dessert",
    imageUrl: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=600",
    isAvailable: true,
  },

  // --- Boissons ---
  {
    name: "Soda 33cl",
    description: "Coca · Coca Zéro · Fanta · Orangina · Ice Tea.",
    price: 2.5,
    category: "boisson",
    imageUrl: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=600",
    isAvailable: true,
  },
  {
    name: "Breizh Cola",
    description: "Le cola breton, notre sélection régionale.",
    price: 3.0,
    category: "boisson",
    imageUrl: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=600",
    isAvailable: true,
  },
  {
    name: "Jus de Pomme Breton",
    description: "Jus de pomme artisanal de Bretagne.",
    price: 3.0,
    category: "boisson",
    imageUrl: "https://images.unsplash.com/photo-1576673442511-7e39b6545c87?w=600",
    isAvailable: true,
  },
  {
    name: "Eau plate / pétillante",
    description: "Bouteille d'eau minérale, plate ou pétillante.",
    price: 2.0,
    category: "boisson",
    imageUrl: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600",
    isAvailable: true,
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connecté");

    // On vide les collections pour repartir propre
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log("Base vidée");

    // On crée le compte admin
    await User.create(buildAdmin("admin@breitzkebab.fr", "admin123"));
    console.log("Compte admin créé : admin@breitzkebab.fr / admin123");

    // On crée les produits
    await Product.insertMany(products);
    console.log(products.length + " produits créés");

    console.log("✅ Seed terminé !");
    process.exit(0);
  } catch (error) {
    console.log("Erreur seed :", error.message);
    process.exit(1);
  }
};

seed();
