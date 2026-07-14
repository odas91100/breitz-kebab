import { Link } from "react-router-dom";
import emblem from "../assets/breitz-emblem.svg";

const Accueil = () => {
  return (
    <section>
      {/* Le hero : photo en fond + emblème par-dessus, accroche et bouton vers le menu */}
      <div className="hero">
        <img
          className="hero_img"
          src="https://images.unsplash.com/photo-1662116765994-1e4200c43589?w=1600"
          alt="Kebab de Breit'z Kebab"
        />
        <div className="hero_overlay">
          <img
            className="hero_emblem"
            src={emblem}
            alt="Emblème Breit'z Kebab - Port du Crouesty"
          />
          <p className="hero_slogan">
            Le goût breton, version street food — galette de sarrasin, au Port du
            Crouesty.
          </p>
          <Link to="/menu" className="btn btn-primary">
            Voir le menu
          </Link>
        </div>
      </div>

      {/* Les horaires d'ouverture */}
      <div className="container">
        <div className="hours">
          <h2 className="section-title">Nos horaires</h2>
          <p>Ouvert 7j/7</p>
          <p>Le midi : 11h30 – 14h30</p>
          <p>Le soir : 18h30 – 22h30</p>
        </div>
      </div>
    </section>
  );
};

export default Accueil;
