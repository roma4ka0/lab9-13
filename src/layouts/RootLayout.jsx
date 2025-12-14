import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header";
import Sidenav from "../components/Sidenav";
import Footer from "../components/Footer";

export default function RootLayout() {
  const location = useLocation();
  const message = location.state?.message;

  return (
    <div className="layout">
      <Header />

      <aside className="aside">
        <Sidenav />
      </aside>

      <main className="main">
        {message && (
          <div style={{ marginBottom: "12px", color: "green" }}>
            {message}
          </div>
        )}
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
