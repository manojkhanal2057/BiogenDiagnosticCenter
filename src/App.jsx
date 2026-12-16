import React, { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { Phone } from "lucide-react";
import { site } from "./data.js";
import { Lang } from "./context/language.js";
import { Header } from "./components/layout/Header.jsx";
import { Footer } from "./components/layout/Footer.jsx";
import { FAQ } from "./components/common/FAQ.jsx";
import { Home } from "./pages/Home.jsx";
import { Page } from "./components/common/Page.jsx";
import { Catalog } from "./pages/Catalog.jsx";
import { Detail } from "./pages/Detail.jsx";
import { Booking } from "./pages/Booking.jsx";
import { TeamPage } from "./pages/TeamPage.jsx";
import { TeamDetail } from "./pages/TeamDetail.jsx";
import { About } from "./pages/About.jsx";
import { Gallery } from "./pages/Gallery.jsx";
import { Blog } from "./pages/Blog.jsx";
import { InfoPage } from "./pages/InfoPage.jsx";
import { ContactPage } from "./pages/ContactPage.jsx";
import { NotFound } from "./pages/NotFound.jsx";
import { Meta } from "./components/layout/Meta.jsx";
import { FAQPage } from "./pages/FAQPage.jsx";
import { PreparationPage } from "./pages/PreparationPage.jsx";
import "./component-updates.css";

export default function App() {
  const [ne, setNe] = useState(
    () => localStorage.getItem("biogen-language") === "ne",
  );
  useEffect(() => {
    document.documentElement.lang = ne ? "ne" : "en";
    localStorage.setItem("biogen-language", ne ? "ne" : "en");
  }, [ne]);
  return (
    <Lang.Provider value={ne}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Meta />
      <Header ne={ne} setNe={setNe} />
      <main id="main">
        <Routes>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="team" element={<TeamPage />} />
          <Route path="team/:slug" element={<TeamDetail />} />
          <Route path="laboratory" element={<About kind="laboratory" />} />
          <Route path="preparation" element={<PreparationPage />} />
          {["services", "tests", "packages"].map((type) => (
            <React.Fragment key={type}>
              <Route path={type} element={<Catalog key={type} type={type} />} />
              <Route path={type + "/:slug"} element={<Detail type={type} />} />
            </React.Fragment>
          ))}
          <Route path="book" element={<Booking />} />
          <Route path="home-collection" element={<Booking home />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<Detail type="blog" />} />
          <Route path="news" element={<Blog news />} />
        <Route path="faq" element={<FAQPage />} />
          <Route path="contact" element={<ContactPage />} />
          {["reports", "privacy", "terms", "disclaimer"].map(
            (type) => (
              <Route
                key={type}
                path={type}
                element={<InfoPage type={type} />}
              />
            ),
          )}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <a
        className="floating-call"
        aria-label="Call Biogen"
        href={"tel:" + site.tel}
      >
        <Phone size={22} />
      </a>
    </Lang.Provider>
  );
}
