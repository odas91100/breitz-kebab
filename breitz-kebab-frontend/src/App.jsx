import { BrowserRouter, HashRouter, Routes, Route } from "react-router-dom";
import Cookie from "js-cookie";
import { useState } from "react";

import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

import Accueil from "./pages/Accueil";
import Menu from "./pages/Menu";
import Produit from "./pages/Produit";
import Contact from "./pages/Contact";
import AdminLogin from "./pages/AdminLogin";
import AdminProduits from "./pages/AdminProduits";

// En mode démo (sans backend), on utilise HashRouter pour fonctionner sous un sous-dossier
const Router = import.meta.env.VITE_DEMO ? HashRouter : BrowserRouter;

const App = () => {
  // Si un token est dans le cookie, l'admin est connecté
  const [isConnected, setIsConnected] = useState(Cookie.get("token") || false);

  return (
    <Router>
      <div className="app">
        <Header isConnected={isConnected} setIsConnected={setIsConnected} />
        <main className="app_main">
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/produit/:id" element={<Produit />} />
            <Route path="/contact" element={<Contact />} />
            <Route
              path="/admin/login"
              element={<AdminLogin setIsConnected={setIsConnected} />}
            />
            <Route
              path="/admin/produits"
              element={<AdminProduits isConnected={isConnected} />}
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
