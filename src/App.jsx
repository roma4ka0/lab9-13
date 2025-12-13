import { useState } from "react";
import Header from "./components/Header.jsx";
import Sidenav from "./components/Sidenav.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";

export default function App() {
  return (
    <div className="layout">
      <Header />
      <Sidenav />
      <main className="main">
        <Home />
      </main>
      <Footer />
    </div>
  );
}
