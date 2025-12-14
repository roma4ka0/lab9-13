import { Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidenav from "../components/Sidenav";

export default function RootLayout() {
  const location = useLocation();
  const message = location.state?.message;

  // тема из Redux (themeSlice)
  const mode = useSelector((state) => state.theme.mode);

  return (
    <div className="app-theme-root" data-theme={mode}>
      <div className="layout">
        <Header />

        <aside className="aside">
          <Sidenav />
        </aside>

        <main className="main">
          {message && (
            <div style={{ marginBottom: 12, color: "green" }}>
              {message}
            </div>
          )}
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}
