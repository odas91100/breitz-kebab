import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import demoProducts from "../demo/products";

const API_BASE = import.meta.env.VITE_API_BASE;

// Les catégories du menu (pour les boutons de filtre)
const categories = ["kebab", "planche", "accompagnement", "dessert", "boisson"];

const Menu = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [category, setCategory] = useState(""); // "" = toutes les catégories

  useEffect(() => {
    const fetchData = async () => {
      // Mode démo (sans backend) : on filtre les produits en dur
      if (import.meta.env.VITE_DEMO) {
        const list = category
          ? demoProducts.filter((p) => p.category === category)
          : demoProducts;
        setProducts(list);
        setIsLoading(false);
        return;
      }

      try {
        // On envoie la catégorie au backend (?category=...) si une est choisie
        const { data } = await axios.get(`${API_BASE}/api/products`, {
          params: { category: category },
        });
        setProducts(data);
        setIsLoading(false);
      } catch (error) {
        console.log(error.response);
        setIsLoading(false);
      }
    };

    fetchData();
  }, [category]); // se relance quand on change de catégorie

  return (
    <section className="container">
      <h1 className="section-title">Notre menu</h1>

      {/* Les boutons de filtre par catégorie */}
      <div className="filters">
        <button
          className={category === "" ? "filter-btn active" : "filter-btn"}
          onClick={() => setCategory("")}
        >
          Tout
        </button>
        {categories.map((cat) => {
          return (
            <button
              key={cat}
              className={category === cat ? "filter-btn active" : "filter-btn"}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {isLoading ? (
        <p>Chargement...</p>
      ) : (
        <div className="grid">
          {products.length === 0 && <p>Aucun produit dans cette catégorie.</p>}

          {products.map((product) => {
            return (
              <Link
                to={`/produit/${product._id}`}
                className="card"
                key={product._id}
              >
                <div className="card_media">
                  <img
                    className="card_img"
                    src={product.imageUrl}
                    alt={product.name}
                  />
                </div>
                <div className="card_body">
                  <h3 className="card_title">{product.name}</h3>
                  <p className="card_desc">{product.description}</p>
                  <p className="card_price">{product.price} €</p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default Menu;
