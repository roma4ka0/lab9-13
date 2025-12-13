import { useState } from "react";
import Header from "./components/Header.jsx";
import Sidenav from "./components/Sidenav.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Contacts from "./pages/Contacts.jsx";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="layout">
      <Header go={setPage} />
      <Sidenav />

      <main className="main">
        {page === "home" && <Home />}
        {page === "contacts" && <Contacts />}
      </main>

      <Footer />
    </div>
  );
}
