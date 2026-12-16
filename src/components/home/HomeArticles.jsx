import { articles } from "../../data.js";
import { useT } from "../../context/language.js";
import { allVisible } from "../../utils/catalog.js";
import { Heading } from "../common/Heading.jsx";
import { Card } from "../common/Card.jsx";
export function HomeArticles() {
  const t = useT();
  return <section className="section">
    <div className="container">
      <Heading title={t('Health awareness', 'स्वास्थ्य सचेतना')} desc={t('Questions to discuss with your healthcare professional.', 'स्वास्थ्यकर्मीसँग छलफल गर्न सकिने प्रश्नहरू।')} to="/blog" action={t('Read more', 'थप पढ्नुहोस्')} />
      <div className="card-grid">{allVisible(articles).slice(0, 3).map(x => <Card key={x.slug} item={x} base="blog" kind="article" />)}</div>
    </div>
  </section>;
}
