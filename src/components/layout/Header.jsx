import { useEffect, useState, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Menu,
  X,
  ChevronDown,
  FileText,
  Globe,
} from "lucide-react";
import { site } from "../../data.js";
import { useT } from "../../context/language.js";
import { nav } from "../../data/navigation.js";
import { Brand } from "./Brand.jsx";
import { Btn } from "../common/Button.jsx";
export function Header({ ne, setNe }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState("");
  const closeMenu = () => {
    setOpen(false);
    setDrop("");
  };
  const loc = useLocation();
  const headerRef = useRef(null);
  useEffect(() => {
    setOpen(false);
    setDrop("");
  }, [loc.pathname]);
  useEffect(() => {
    const close = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setDrop("");
      } else if (
        e.type === "pointerdown" &&
        !headerRef.current?.contains(e.target)
      ) {
        setOpen(false);
        setDrop("");
      }
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, []);
  return (
    <header ref={headerRef}>
      <div className="topbar">
        <div className="container top-inner">
          <span>
            <MapPin size={14} />
            {t(site.address, site.addressNe)}
          </span>
          <div>
            <a href={"tel:" + site.tel}>
              <Phone size={14} />
              {site.phone}
            </a>
            <button onClick={() => setNe(!ne)}>
              <Globe size={14} />
              {ne ? "English" : "नेपाली"}
            </button>
          </div>
        </div>
      </div>
      <div className="navwrap">
        <div className="container navbar">
          <Brand />
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="mobile-toggle"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav
            aria-label="Main navigation"
            className={open ? "nav open" : "nav"}
          >
           {nav.map(([en, np, to, items]) => (
  <div
    className={
      "nav-item " +
      (items?.some(
        (x) => loc.pathname === x[2] ||
               loc.pathname.startsWith(x[2] + "/")
      )
        ? "nav-current"
        : "")
    }
    key={en}
    onPointerEnter={(e) => {
      if (e.pointerType === "mouse" && items && !open) {
        setDrop(en);
      }
    }}
    onPointerLeave={(e) => {
      if (e.pointerType === "mouse" && !open) {
        setDrop((current) => current === en ? "" : current);
      }
    }}
  >
                <div className="nav-label">
                  <NavLink to={to} end={to === "/"} onClick={closeMenu}>
                    {t(en, np)}
                  </NavLink>
                  {items && (
                    <button
                      type="button"
                      aria-label={en + " submenu"}
                      aria-expanded={drop === en}
                      onClick={() => setDrop(drop === en ? "" : en)}
                    >
                      <ChevronDown size={14} />
                    </button>
                  )}
                </div>
                {items && (
                  <div className={"dropdown " + (drop === en ? "shown" : "")}>
                    {items.map(([a, b, u]) => (
                      <Link key={u} to={u} onClick={closeMenu}>
                        {t(a, b)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="mobile-actions">
              <Btn to="/book">{t("Book a Test", "परीक्षण बुक गर्नुहोस्")}</Btn>
              <Link to="/reports">{t("Report help", "रिपोर्ट सहायता")}</Link>
            </div>
          </nav>
          <div className="nav-actions">
            <Link
              className="report-link"
              to="/reports"
              title="Report assistance"
            >
              <FileText size={18} />
              <span>{t("Report help", "रिपोर्ट सहायता")}</span>
            </Link>
            <Btn to="/book">
              {t("Book a Test", "परीक्षण बुक")}
              <ArrowUpRight size={17} />
            </Btn>
          </div>
        </div>
      </div>
    </header>
  );
}
