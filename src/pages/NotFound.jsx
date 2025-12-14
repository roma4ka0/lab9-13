import { Link, useLocation } from "react-router-dom";

export default function NotFound() {
  const location = useLocation();

  return (
    <section>
      <h2>Сторінку не знайдено (404)</h2>
      <p>
        Невалідний шлях: <code>{location.pathname}</code>
      </p>
      <Link to="/">Повернутися на головну</Link>
    </section>
  );
}
