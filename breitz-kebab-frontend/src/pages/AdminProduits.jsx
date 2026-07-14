import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Cookie from "js-cookie";
import handleChange from "../assets/utils/handleChange";

const API_BASE = import.meta.env.VITE_API_BASE;

// Les catégories possibles (pour le menu déroulant du formulaire)
const categories = ["kebab", "tacos", "boisson", "dessert"];

const AdminProduits = ({ isConnected }) => {
  const [products, setProducts] = useState([]);
  const [info, setInfo] = useState(""); // message de retour (succès / erreur)

  // Les champs du formulaire (sert à l'ajout ET à la modification)
  const [editingId, setEditingId] = useState(null); // null = ajout, sinon = id modifié
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("kebab");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  // Charger la liste des produits
  const fetchProducts = async () => {
    try {
      const { data } = await axios.get(`${API_BASE}/api/products`);
      setProducts(data);
    } catch (error) {
      console.log(error.response);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Vider le formulaire et repasser en mode "ajout"
  const resetForm = () => {
    setEditingId(null);
    setName("");
    setPrice("");
    setCategory("kebab");
    setDescription("");
    setImageUrl("");
  };

  // Remplir le formulaire avec un produit existant (mode "modification")
  const editProduct = (product) => {
    setEditingId(product._id);
    setName(product.name);
    setPrice(product.price);
    setCategory(product.category);
    setDescription(product.description || "");
    setImageUrl(product.imageUrl || "");
  };

  // Envoyer le formulaire : ajout (POST) ou modification (PUT)
  const onSubmit = async (event) => {
    event.preventDefault();
    setInfo("");
    try {
      const token = Cookie.get("token");
      const body = { name, price, category, description, imageUrl };
      const config = { headers: { Authorization: `Bearer ${token}` } };

      if (editingId) {
        await axios.put(`${API_BASE}/api/products/${editingId}`, body, config);
        setInfo("Produit modifié ✅");
      } else {
        await axios.post(`${API_BASE}/api/products`, body, config);
        setInfo("Produit ajouté ✅");
      }
      resetForm();
      fetchProducts(); // on recharge la liste
    } catch (error) {
      console.log(error.response);
      setInfo("Erreur lors de l'enregistrement.");
    }
  };

  // Supprimer un produit
  const deleteProduct = async (id) => {
    try {
      const token = Cookie.get("token");
      await axios.delete(`${API_BASE}/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchProducts();
    } catch (error) {
      console.log(error.response);
    }
  };

  // Protection côté front : si pas connecté, on bloque l'accès
  if (!isConnected) {
    return (
      <section className="container">
        <h1 className="section-title">Back-office</h1>
        <p>
          Accès réservé à l'administrateur.{" "}
          <Link to="/admin/login" className="link">
            Se connecter
          </Link>
        </p>
      </section>
    );
  }

  return (
    <section className="container">
      <h1 className="section-title">Back-office — produits</h1>
      {info && <p className="info">{info}</p>}

      {/* Formulaire d'ajout / modification */}
      <form className="admin_form" onSubmit={onSubmit}>
        <h2 className="subtitle">
          {editingId ? "Modifier le produit" : "Ajouter un produit"}
        </h2>

        <input
          type="text"
          placeholder="Nom"
          value={name}
          onChange={(event) => handleChange(event, setName)}
          required
        />
        <input
          type="number"
          placeholder="Prix (€)"
          value={price}
          onChange={(event) => handleChange(event, setPrice)}
          required
        />
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {categories.map((cat) => {
            return (
              <option key={cat} value={cat}>
                {cat}
              </option>
            );
          })}
        </select>
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(event) => handleChange(event, setDescription)}
        />
        <input
          type="text"
          placeholder="Lien de l'image (URL)"
          value={imageUrl}
          onChange={(event) => handleChange(event, setImageUrl)}
        />

        <div className="admin_form_actions">
          <button className="btn btn-primary">
            {editingId ? "Enregistrer" : "Ajouter"}
          </button>
          {editingId && (
            <button type="button" className="btn" onClick={resetForm}>
              Annuler
            </button>
          )}
        </div>
      </form>

      {/* Liste des produits avec boutons modifier / supprimer */}
      <h2 className="subtitle">Produits ({products.length})</h2>
      <div className="admin_list">
        {products.map((product) => {
          return (
            <div className="admin_row" key={product._id}>
              <img
                className="admin_img"
                src={product.imageUrl}
                alt={product.name}
              />
              <span className="admin_name">{product.name}</span>
              <span className="admin_cat">{product.category}</span>
              <span className="card_price">{product.price} €</span>
              <button className="btn" onClick={() => editProduct(product)}>
                Modifier
              </button>
              <button className="btn" onClick={() => deleteProduct(product._id)}>
                Supprimer
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default AdminProduits;
