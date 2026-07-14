# 🥙 Breit'z Kebab — Site vitrine + back-office

Site vitrine d'un restaurant kebab breton (menu, fiches produits, contact) avec un
**espace admin sécurisé** pour gérer les produits. **Codé à la main pendant ma formation.**

> 🎓 **Projet d'apprentissage.** Je débute et j'assume un code **simple et lisible** :
> pas de TypeScript, pas de framework CSS, pas de patterns avancés. Un seul `export default`
> par fichier, des `try / catch` partout côté serveur, des `useState` / `useEffect` classiques
> côté React, et des commentaires en français. L'objectif : un code que je **comprends et
> peux maintenir** tout seul.

---

## 🧰 Stack

| Côté | Technologies |
|------|--------------|
| **Frontend** | React + Vite (JavaScript, `.jsx`), React Router, Axios, js-cookie |
| **Backend**  | Node.js + Express, MongoDB (Mongoose) |
| **Auth admin** | Faite à la main : `uid2` (token/salt) + `crypto-js` (SHA256) |
| **Style**    | CSS pur d'après une **charte graphique** (couleurs navy/orange, polices Bebas Neue / Barlow Condensed / Inter), responsive à la main |

## ✨ Fonctionnalités

- 🏠 **Accueil** : bannière avec l'emblème de la marque, accroche, horaires
- 📋 **Menu** filtrable par catégorie (kebab, planche, accompagnement, dessert, boisson)
- 🍽️ **Fiche produit** (chargement par `useParams` + `axios`)
- ✉️ **Contact** : formulaire enregistré côté serveur
- 🔐 **Back-office admin** : connexion sécurisée + gestion des produits (ajout / modification / suppression)

## ▶️ Lancer en local

**1. Le backend** (crée un `.env` à partir de `.env.example`) :
```bash
cd breitz-kebab-backend
npm install
npm run seed      # compte admin + produits de démo
npm run dev       # http://localhost:3000
```

**2. Le frontend** (dans un autre terminal) :
```bash
cd breitz-kebab-frontend
npm install
npm run dev       # http://localhost:5173
```

Compte admin de test : `admin@breitzkebab.fr` / `admin123`

## 🌐 Démo en ligne

Une **démo « vitrine »** (sans backend) est accessible depuis mon portfolio : on peut
parcourir le site et le menu. Les actions serveur (contact, espace admin) ne sont actives
qu'en local avec le backend.

## 🗂️ Structure

```
breitz-kebab/
├── breitz-kebab-frontend/   → React + Vite (pages, composants, charte)
└── breitz-kebab-backend/    → Express + MongoDB (modèles, routes, middleware, seed)
```

## 🧠 Mon style de code

- Composants en **fonctions fléchées** + `export default` en bas
- `useState` / `useEffect` + `axios` avec `try / catch`
- Routes backend : `async (req, res)`, `try / catch`, `return res.status(...).json(...)`
- Un fichier = une responsabilité, commentaires et interface **en français**
