import { packages } from "../../data.js";
import { useT } from "../../context/language.js";
import { allVisible } from "../../utils/catalog.js";
import { Heading } from "../common/Heading.jsx";
import { PreviewNote } from "../common/PreviewNote.jsx";
import { Card } from "../common/Card.jsx";
export function HomePackages() {
  const t = useT();
  return <section className="section tint">
    <div className="container">
      <Heading title={t('Health checkup packages', 'स्वास्थ्य परीक्षण प्याकेज')} desc={t('Discuss suitable screening options with your healthcare professional.', 'उपयुक्त परीक्षणबारे स्वास्थ्यकर्मीसँग छलफल गर्नुहोस्।')} to="/packages" action={t('All packages', 'सबै प्याकेज')} />
      <PreviewNote />
      <div className="card-grid">{allVisible(packages).slice(0, 3).map(x => <Card key={x.slug} item={x} base="packages" kind="package" />)}</div>
    </div>
  </section>;
}
