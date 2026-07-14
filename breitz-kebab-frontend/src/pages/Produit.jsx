import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import demoProducts from "../demo/products";

const API_BASE = import.meta.env.VITE_API_BASE;

const Produit = () => {
  const { id } = useParams(); // récupère l'id du produit dans l'URL
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      // Mode démo (sans backend) : on prend le produit dans la liste en dur
      if (import.meta.env.VITE_DEMO) {
        setProduct(demoProducts.find((p) => p._id === id) || null);
        setIsLoading(false);
        return;
      }

      try {
        const { data } = await axios.get(`${API_BASE}/api/products/${id}`);
        setProduct(data);
        setIsLoading(false);
      } catch (error) {
        console.log(error.response);
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // Pendant le chargement
  if (isLoading) {
    return <p className="container">Chargement...</p>;
  }

  // Si le produit n'existe pas
  if (!product) {
    return <p className="container">Produit introuvable.</p>;
  }

  return (
    <section className="container">
      <Link to="/menu" className="link">
        ← Retour au menu
      </Link>

      <div className="product">
        <div className="product_media">
          <img src={product.imageUrl} alt={product.name} />
        </div>
        <div className="product_body">
          <h1 className="product_title">{product.name}</h1>
          <p className="product_category">{product.category}</p>
          <p className="product_price">{product.price} €</p>
          <p className="product_desc">{product.description}</p>
          <p className="product_stock">
            {product.isAvailable
              ? "Disponible aujourd'hui"
              : "Indisponible aujourd'hui"}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Produit;
