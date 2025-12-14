import { NavLink } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toggleTheme } from "../features/theme/themeSlice";

function getNavLinkClass({ isActive }) {
  return isActive ? "active" : undefined;
}

export default function Header() {
  const dispatch = useDispatch();

  return (
    <header className="header">
      <div className="header-inner">
        <nav className="top-nav">
          <NavLink to="/" end className={getNavLinkClass}>Головна</NavLink>
          <NavLink to="/about" className={getNavLinkClass}>Про нас</NavLink>
          <NavLink to="/contacts" className={getNavLinkClass}>Контакти</NavLink>
        </nav>

        <button className="toggle-btn" onClick={() => dispatch(toggleTheme())}>
          Змінити тему
        </button>
      </div>
    </header>
  );
}
