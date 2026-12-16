import { ArrowRight, Search, FlaskConical, FileText, CalendarDays } from "lucide-react";
import { useT } from "../../context/language.js";
import { Heading } from "../common/Heading.jsx";
export function HomeJourney() {
  const t = useT();
  return <section className="section journey">
    <div className="container">
      <Heading title={t('How it works', 'सेवा प्रक्रिया')} />
      <div className="journey-grid">{[[Search, 'Choose a test', 'परीक्षण छान्नुहोस्'], [CalendarDays, 'Request an appointment', 'समय अनुरोध'], [FlaskConical, 'Provide your sample', 'नमुना दिनुहोस्'], [FileText, 'Receive report guidance', 'रिपोर्ट जानकारी']].map(([Icon, a, b], i) => <div key={a}>
          <span>
            <Icon size={27} />
          </span>
          <h3>{t(a, b)}</h3>
          {i < 3 && <ArrowRight className="journey-arrow" />}
        </div>)}</div>
    </div>
  </section>;
}
