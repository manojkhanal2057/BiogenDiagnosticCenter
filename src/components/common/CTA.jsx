import { ArrowRight, Phone } from "lucide-react";
import { site } from "../../data.js";
import { useT } from "../../context/language.js";
import { Btn } from "./Button.jsx";
export function CTA() {
  const t = useT();
  return <section className="cta">
    <div className="container cta-inner">
      <div>
        <h2>{t('Take the first step towards better health.', 'स्वस्थ जीवनतर्फ पहिलो कदम।')}</h2>
        <p>{t('Speak with Biogen about your diagnostic needs.', 'आफ्नो निदान आवश्यकताबारे बायोजेनसँग कुरा गर्नुहोस्।')}</p>
      </div>
      <div className="button-row">
        <Btn to="/book" white>
          {t('Book a test', 'परीक्षण बुक')}
          <ArrowRight size={17} />
        </Btn>
        <a href={'tel:' + site.tel} className="btn btn-light-outline">
          <Phone size={16} />
          {t('Call us', 'फोन गर्नुहोस्')}
        </a>
      </div>
    </div>
  </section>;
}
