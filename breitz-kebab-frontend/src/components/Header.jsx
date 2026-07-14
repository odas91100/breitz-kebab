import { Link, NavLink } from "react-router-dom";
import Cookie from "js-cookie";

const Header = ({ isConnected, setIsConnected }) => {
  // Se déconnecter : on efface le token du cookie
  const logout = () => {
    setIsConnected(false);
    Cookie.remove("token");
  };

  return (
    <header className="site-header">
      <div className="container header-row">
        <Link to="/" className="brand">
          Breit'z <span className="brand_accent">Kebab</span>
        </Link>

        <nav className="main-nav">
          <NavLink to="/" className="navlink">
            Accueil
          </NavLink>
          <NavLink to="/menu" className="navlink">
            Menu
          </NavLink>
          <NavLink to="/contact" className="navlink">
            Contact
          </NavLink>
          {isConnected && (
            <NavLink to="/admin/produits" className="navlink">
              Back-office
            </NavLink>
          )}
        </nav>

        <div className="auth">
          {isConnected && (
            <button className="btn" onClick={logout}>
              Déconnexion
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
