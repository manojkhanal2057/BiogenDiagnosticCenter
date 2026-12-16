import { useEffect, useState, useRef } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Maximize2,
} from "lucide-react";
import { gallery, galleryCategories } from "../extendedData.js";
import { useT } from "../context/language.js";
import { allVisible } from "../utils/catalog.js";
import { Photo } from "../components/common/Photo.jsx";
import { Page } from "../components/common/Page.jsx";
import { DemoNotice } from "../components/common/DemoNotice.jsx";
export function Gallery() {
  const t = useT();
  const [filter, setFilter] = useState("all"),
    [selected, setSelected] = useState(null);
  const trigger = useRef(null),
    dialog = useRef(null);
  const images = allVisible(gallery);
  const filtered = images.filter(
    (x) => filter === "all" || x.category === filter,
  );
  const current = filtered.findIndex((x) => x.id === selected);
  const active = filtered[current];
  const close = () => {
    setSelected(null);
    trigger.current?.focus();
  };
  const move = (delta) => {
    if (filtered.length)
      setSelected(
        filtered[(current + delta + filtered.length) % filtered.length].id,
      );
  };
  useEffect(() => {
    if (!selected) return;
    dialog.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [Boolean(selected)]);
  return (
    <Page
      title={t("Laboratory gallery", "प्रयोगशाला ग्यालरी")}
      subtitle={t(
        "Explore different spaces, equipment, collection workflows and healthcare photography.",
        "विभिन्न स्थान, उपकरण, संकलन प्रक्रिया र स्वास्थ्य तस्बिरहरू हेर्नुहोस्।",
      )}
    >
      
      <div className="gallery-topline">
        <div className="filter-tabs" aria-label="Gallery filters">
          {galleryCategories.map((c) => (
            <button
              type="button"
              key={c.id}
              aria-pressed={filter === c.id}
              className={filter === c.id ? "active" : ""}
              onClick={() => {
                setFilter(c.id);
                setSelected(null);
              }}
            >
              {t(c.en, c.ne)}
              <span>
                {
                  images.filter((x) => c.id === "all" || x.category === c.id)
                    .length
                }
              </span>
            </button>
          ))}
        </div>
        <small className="muted">
          {filtered.length} {t("photos", "तस्बिर")}
        </small>
      </div>
      <div className="gallery-grid enhanced-gallery">
        {filtered.map((x) => (
          <button
            key={x.id}
            type="button"
            className="gallery-card"
            aria-label={"View " + x.id + " image"}
            onClick={(e) => {
              trigger.current = e.currentTarget;
              setSelected(x.id);
            }}
          >
            <div className="gallery-photo">
              <Photo name={x.image} alt={t(x.en, x.ne)} />
              <span className="gallery-zoom">
                <Maximize2 size={18} />
              </span>
            </div>
            <div className="gallery-caption">
              <strong>{t(x.en, x.ne)}</strong>
              <span>
                {t(
                  galleryCategories.find((c) => c.id === x.category).en,
                  galleryCategories.find((c) => c.id === x.category).ne,
                )}
              </span>
            </div>
          </button>
        ))}
      </div>
      {!filtered.length && (
        <div className="empty">
          <ImageIcon size={30} />
          <p>
            {t(
              "No approved photos in this category yet.",
              "यो वर्गमा स्वीकृत तस्बिर छैनन्।",
            )}
          </p>
        </div>
      )}
      {active && (
        <div
          className="lightbox enhanced-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={t("Photo preview", "तस्बिर पूर्वावलोकन")}
          tabIndex={-1}
          ref={dialog}
          onClick={close}
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
            if (e.key === "ArrowLeft") move(-1);
            if (e.key === "ArrowRight") move(1);
            if (e.key === "Tab") {
              const controls = Array.from(
                dialog.current.querySelectorAll("button"),
              );
              const first = controls[0],
                last = controls.at(-1);
              if (
                e.shiftKey &&
                (document.activeElement === first ||
                  document.activeElement === dialog.current)
              ) {
                e.preventDefault();
                last.focus();
              } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
              }
            }
          }}
        >
          <div
            className="gallery-lightbox-inner"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="lightbox-close"
              aria-label="Close image"
              onClick={close}
            >
              <X size={24} />
            </button>
            <button
              className="lightbox-prev"
              aria-label="Previous image"
              onClick={() => move(-1)}
            >
              <ChevronLeft size={25} />
            </button>
            <Photo name={active.image} alt={t(active.en, active.ne)} eager />
            <button
              className="lightbox-next"
              aria-label="Next image"
              onClick={() => move(1)}
            >
              <ChevronRight size={25} />
            </button>
            <div className="lightbox-caption">
              <strong>{t(active.en, active.ne)}</strong>
              <small>
                {current + 1} / {filtered.length} ·{" "}
                {t("Illustrative photo", "नमुना तस्बिर")}
              </small>
            </div>
          </div>
        </div>
      )}
    </Page>
  );
}
