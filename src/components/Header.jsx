import { useTheme } from "../context/ThemeContext.jsx";

export default function Header() {
  const { toggleTheme } = useTheme();

  return (
    <header className="header">
      <div className="header-inner">
        <nav className="top-nav">
          <a href="#">Home</a>
          <a href="#">About</a>
        </nav>
        <button className="toggle-btn" onClick={toggleTheme}>
          Змінити тему
        </button>
      </div>
    </header>
  );
}
