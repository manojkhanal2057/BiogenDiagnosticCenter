import { Link } from "react-router-dom";
import { ArrowUpRight, FlaskConical, HeartPulse, House, FileText } from "lucide-react";
import { useT } from "../../context/language.js";
export function Quick() {
  const t = useT();
  return <div className="container quick-grid">{[[FlaskConical, 'Find a lab test', 'परीक्षण खोज्नुहोस्', '/tests'], [HeartPulse, 'Health packages', 'स्वास्थ्य प्याकेज', '/packages'], [House, 'Home collection', 'घरमै संकलन', '/home-collection'], [FileText, 'Report assistance', 'रिपोर्ट सहायता', '/reports']].map(([Icon, a, b, to]) => <Link key={to} to={to} className="quick-card">
      <span className="icon-tile">
        <Icon size={25} />
      </span>
      <strong>{t(a, b)}</strong>
      <ArrowUpRight size={18} />
    </Link>)}</div>;
}
