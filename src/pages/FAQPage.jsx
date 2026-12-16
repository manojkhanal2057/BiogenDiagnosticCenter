import { Link } from "react-router-dom";
import { Phone, ArrowRight, CalendarDays } from "lucide-react";

import { FAQ } from "../components/common/FAQ.jsx";
import { Page } from "../components/common/Page.jsx";
import { Photo } from "../components/common/Photo.jsx";
import { useT } from "../context/language.js";
import { site } from "../data.js";

export function FAQPage() {
  const t = useT();

  return (
    <Page
      title={t(
        "Frequently Asked Questions",
        "प्रायः सोधिने प्रश्नहरू"
      )}
      subtitle={t(
        "Find answers to common questions about our laboratory services.",
        "प्रयोगशाला सेवासम्बन्धी सामान्य प्रश्नहरूको उत्तर पाउनुहोस्।"
      )}
    >
      <div className="faq-page-layout">

        {/* Left: FAQ */}
        <div className="faq-main">
          <h2>{t("General Questions", "सामान्य प्रश्नहरू")}</h2>

          <p>
            {t(
              "Everything you need to know before visiting Biogen.",
              "बायोजेन आउनुअघि जान्नुपर्ने जानकारी।"
            )}
          </p>

          <FAQ />
        </div>

        {/* Right: Patient Support */}
        <aside className="faq-sidebar">

          <div className="faq-support-card">
            <Photo
              name="lab-portrait"
              alt="Illustrative laboratory professional"
            />

            <div className="faq-support-body">
              <h3>
                {t("Still have questions?", "अझै प्रश्नहरू छन्?")}
              </h3>

              <p>
                {t(
                  "Contact our center for assistance with laboratory tests, health packages and sample collection.",
                  "परीक्षण, स्वास्थ्य प्याकेज तथा नमुना संकलनबारे जानकारीका लागि सम्पर्क गर्नुहोस्।"
                )}
              </p>

              <a
                href={"tel:" + site.tel}
                className="faq-support-phone"
              >
                <Phone size={19} />

                <div>
                  <small>{t("Talk to us", "सम्पर्क गर्नुहोस्")}</small>
                  <strong>{site.phone}</strong>
                </div>
              </a>

              <Link to="/contact" className="btn btn-primary">
                {t("Contact Us", "सम्पर्क गर्नुहोस्")}
                <ArrowRight size={16} />
              </Link>

              <Link to="/book" className="btn btn-outline">
                <CalendarDays size={17} />
                {t("Book a Test", "परीक्षण बुक गर्नुहोस्")}
              </Link>
            </div>
          </div>

        </aside>
      </div>
    </Page>
  );
}