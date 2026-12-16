import { HeartPulse, CalendarDays, ShieldCheck, BookOpen } from "lucide-react";
import { useT } from "../../context/language.js";
import { Heading } from "../common/Heading.jsx";
export function HomeValues() {
  const t = useT();
  return <section className="section">
    <div className="container">
      <Heading title={t('A patient-focused approach', 'बिरामी केन्द्रित दृष्टिकोण')} />
      <div className="values-grid">{[[HeartPulse, 'Patient support', 'बिरामी सहायता'], [CalendarDays, 'Appointment enquiries', 'समय अनुरोध'], [ShieldCheck, 'Focus on laboratory quality', 'प्रयोगशाला गुणस्तरमा ध्यान'], [BookOpen, 'Health awareness', 'स्वास्थ्य सचेतना']].map(([Icon, a, b]) => <div key={a}>
          <span className="icon-tile">
            <Icon size={25} />
          </span>
          <h3>{t(a, b)}</h3>
        </div>)}</div>
    </div>
  </section>;
}
