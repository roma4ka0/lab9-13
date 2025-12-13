import { useTheme } from "../context/ThemeContext.jsx";

export default function Header({ go }) {
  const { toggleTheme } = useTheme();

  return (
    <header className="header">
      <div className="header-inner">
        <nav className="top-nav">
          <a href="#" onClick={() => go("home")}>Home</a>
          <a href="#" onClick={() => go("contacts")}>Contacts</a>
        </nav>

        <button className="toggle-btn" onClick={toggleTheme}>
          Змінити тему
        </button>
      </div>
    </header>
  );
}
