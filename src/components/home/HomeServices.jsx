import { services } from "../../data.js";
import { useT } from "../../context/language.js";
import { allVisible } from "../../utils/catalog.js";
import { Heading } from "../common/Heading.jsx";
import { PreviewNote } from "../common/PreviewNote.jsx";
import { Card } from "../common/Card.jsx";
export function HomeServices() {
  const t = useT();
  return <section className="section tint">
    <div className="container">
      <Heading title={t('Laboratory services', 'प्रयोगशाला सेवाहरू')} desc={t('Explore diagnostic disciplines and enquire about availability.', 'निदानका प्रकार र उपलब्धताबारे बुझ्नुहोस्।')} to="/services" action={t('All services', 'सबै सेवा')} />
      <PreviewNote />
      <div className="card-grid">{allVisible(services).slice(0, 3).map(x => <Card key={x.slug} item={x} base="services" />)}</div>
      {!allVisible(services).length && <p>{t('Contact the center for the confirmed service list.', 'पुष्टि भएको सेवा सूचीका लागि सम्पर्क गर्नुहोस्।')}</p>}
    </div>
  </section>;
}
