import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext.jsx";

function getNavLinkClass({ isActive }) {
  return isActive ? "active" : undefined;
}

export default function Header() {
  const { toggleTheme } = useTheme();

  return (
    <header className="header">
      <div className="header-inner">
        <nav className="top-nav">
          <NavLink to="/" end className={getNavLinkClass}>
            Головна
          </NavLink>

          <NavLink to="/about" className={getNavLinkClass}>
            Про нас
          </NavLink>

          <NavLink to="/contacts" className={getNavLinkClass}>
            Контакти
          </NavLink>
        </nav>

        <button className="toggle-btn" onClick={toggleTheme}>
          Змінити тему
        </button>
      </div>
    </header>
  );
}
