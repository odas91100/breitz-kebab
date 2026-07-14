import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Cookie from "js-cookie";
import handleChange from "../assets/utils/handleChange";

const API_BASE = import.meta.env.VITE_API_BASE;

const AdminLogin = ({ setIsConnected }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setErr("");

    // Mode démo (sans backend)
    if (import.meta.env.VITE_DEMO) {
      setErr(
        "Espace admin disponible dans la version complète (code bientôt sur GitHub)."
      );
      return;
    }

    try {
      const { data } = await axios.post(`${API_BASE}/api/admin/login`, {
        email,
        password,
      });
      Cookie.set("token", data.token); // on range le token dans un cookie
      setIsConnected(data.token);
      navigate("/admin/produits"); // direction le back-office
    } catch (error) {
      console.log(error.response);
      setErr(error?.response?.data?.message || "Connexion impossible.");
    }
  };

  return (
    <section className="container">
      <div className="admin-login">
        <h1 className="section-title">Connexion admin</h1>
        {err && <p className="error">{err}</p>}

        <form onSubmit={onSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(event) => handleChange(event, setEmail)}
            required
          />
          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(event) => handleChange(event, setPassword)}
            required
          />
          <button className="btn btn-primary">Se connecter</button>
        </form>
      </div>
    </section>
  );
};

export default AdminLogin;
