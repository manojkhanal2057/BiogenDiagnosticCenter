import { useT } from "../../context/language.js";
import { ContactMini } from "../contact/ContactMini.jsx";
import { AreaMap } from "../contact/AreaMap.jsx";
export function HomeVisit() {
  const t = useT();
  return <section className="section tint">
    <div className="container">
      <div className="contact-grid home-visit-card">
        <div className="home-visit-info">
          <h2>{t('Visit Biogen Diagnostic Center', 'बायोजेन डायग्नोस्टिक सेन्टरमा आउनुहोस्')}</h2>
          <p>{t('Contact us to confirm your visit or ask about laboratory services.', 'भेट वा प्रयोगशाला सेवाबारे जानकारी लिन सम्पर्क गर्नुहोस्।')}</p>
          <ContactMini />
        </div>
        <div>
          <AreaMap home />
          {/* <small className="small muted map-area-note">{t("Area map only; exact business pin not verified.", "क्षेत्रको नक्सा मात्र; वास्तविक पिन पुष्टि भएको छैन।")}</small> */}
        </div>
      </div>
    </div>
  </section>;
}
