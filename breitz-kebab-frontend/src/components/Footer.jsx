import { Link } from "react-router-dom";

const Footer = () => {
  // L'année actuelle, pour ne pas avoir à la changer chaque année
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-col">
          <h4 className="footer-title">Breit'z Kebab</h4>
          <p>Port du Crouesty</p>
          <p>56640 Arzon, Bretagne</p>
          <p>Tél : 02 97 00 00 00</p>
        </div>

        <div className="footer-col">
          <h4 className="footer-title">Horaires</h4>
          <p>Lundi – Dimanche</p>
          <p>11h30 – 14h30</p>
          <p>18h30 – 22h30</p>
        </div>

        <div className="footer-col">
          <h4 className="footer-title">Liens</h4>
          <Link to="/menu" className="footer-link">
            Notre menu
          </Link>
          <Link to="/contact" className="footer-link">
            Nous contacter
          </Link>
          <Link to="/admin/login" className="footer-link">
            Espace admin
          </Link>
        </div>
      </div>

      <p className="footer-copy">
        © {year} Breit'z Kebab — Tous droits réservés.
      </p>
    </footer>
  );
};

export default Footer;
