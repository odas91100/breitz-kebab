import { useState } from "react";
import axios from "axios";
import handleChange from "../assets/utils/handleChange";

const API_BASE = import.meta.env.VITE_API_BASE;

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [info, setInfo] = useState(""); // message de retour (succès / erreur)

  const onSubmit = async (event) => {
    event.preventDefault();
    setInfo("");

    // Mode démo (sans backend) : on affiche un message propre
    if (import.meta.env.VITE_DEMO) {
      setInfo(
        "Message bien reçu ! (Démonstration — le formulaire complet sera bientôt sur GitHub.)"
      );
      setName("");
      setEmail("");
      setMessage("");
      return;
    }

    try {
      await axios.post(`${API_BASE}/api/contact`, { name, email, message });
      setInfo("Merci ! Votre message a bien été envoyé. ✅");
      // On vide le formulaire
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.log(error.response);
      setInfo("Une erreur est survenue. Merci de réessayer.");
    }
  };

  return (
    <section className="container">
      <h1 className="section-title">Nous contacter</h1>

      <div className="contact">
        {/* Le formulaire de contact */}
        <form className="contact_form" onSubmit={onSubmit}>
          {info && <p className="info">{info}</p>}

          <input
            type="text"
            placeholder="Votre nom"
            value={name}
            onChange={(event) => handleChange(event, setName)}
            required
          />
          <input
            type="email"
            placeholder="Votre email"
            value={email}
            onChange={(event) => handleChange(event, setEmail)}
            required
          />
          <textarea
            placeholder="Votre message"
            value={message}
            rows="5"
            onChange={(event) => handleChange(event, setMessage)}
            required
          ></textarea>

          <button className="btn btn-primary">Envoyer</button>
        </form>

        {/* Les informations pratiques */}
        <div className="contact_info">
          <h2 className="subtitle">Où nous trouver</h2>
          <p>Breit'z Kebab</p>
          <p>Port du Crouesty</p>
          <p>56640 Arzon, Bretagne</p>
          <a
            className="link"
            href="https://www.google.com/maps/search/?api=1&query=Port+du+Crouesty+Arzon"
            target="_blank"
            rel="noreferrer"
          >
            Voir sur Google Maps
          </a>

          <h2 className="subtitle">Horaires</h2>
          <p>Ouvert 7j/7</p>
          <p>Le midi : 11h30 – 14h30</p>
          <p>Le soir : 18h30 – 22h30</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
