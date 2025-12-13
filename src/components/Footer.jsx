export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      © {year} — Виконав(ла): Демидьонок Роман
    </footer>
  );
}
