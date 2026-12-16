import { Link } from "react-router-dom";
import { ArrowUpRight, FlaskConical } from "lucide-react";
import { tests } from "../../data.js";
import { useT, useName } from "../../context/language.js";
import { allVisible } from "../../utils/catalog.js";
import { Heading } from "../common/Heading.jsx";
export function HomeTests() {
  const t = useT(),
    name = useName();
  return <section className="section">
    <div className="container">
      <Heading title={t('Explore lab tests', 'प्रयोगशाला परीक्षणहरू')} desc={t('Find a test and contact Biogen to confirm availability.', 'परीक्षण खोज्नुहोस् र उपलब्धता पुष्टि गर्नुहोस्।')} to="/tests" action={t('Browse all tests', 'सबै परीक्षण')} />
      <div className="test-grid">{allVisible(tests).slice(0, 6).map(x => <Link className="test-mini" key={x.slug} to={'/tests/' + x.slug}>
          <span className="icon-tile">
            <FlaskConical size={22} />
          </span>
          <div>
            <strong>{name(x)}</strong>
            <small>{t('Enquire about availability', 'उपलब्धताबारे बुझ्नुहोस्')}</small>
          </div>
          <ArrowUpRight size={17} />
        </Link>)}</div>
    </div>
  </section>;
}
