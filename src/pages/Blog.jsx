import { articles } from "../data.js";
import { useT } from "../context/language.js";
import { allVisible } from "../utils/catalog.js";
import { Card } from "../components/common/Card.jsx";
import { Page } from "../components/common/Page.jsx";
export function Blog({
  news = false
}) {
  const t = useT();
  return <Page title={t(news ? 'News & updates' : 'Health awareness', news ? 'समाचार र अपडेट' : 'स्वास्थ्य सचेतना')} subtitle={t(news ? 'Official announcements will be published after approval.' : 'Educational drafts for medical review before publication.', news ? 'आधिकारिक सूचना स्वीकृतिपछि प्रकाशित हुनेछन्।' : 'प्रकाशनअघि चिकित्सा समीक्षा आवश्यक शैक्षिक मस्यौदा।')}>
    <div className="card-grid">{allVisible(articles).map(x => <Card key={x.slug} item={x} base="blog" kind="article" />)}</div>
  </Page>;
}
