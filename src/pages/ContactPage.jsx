import { Link } from "react-router-dom";
import { ArrowUpRight, FlaskConical, House, FileText } from "lucide-react";
import { useT } from "../context/language.js";
import { Heading } from "../components/common/Heading.jsx";
import { FAQ } from "../components/common/FAQ.jsx";
import { ContactMini } from "../components/contact/ContactMini.jsx";
import { Page } from "../components/common/Page.jsx";
import { RequestForm } from "../components/forms/RequestForm.jsx";
import { ContactMap } from "../components/contact/ContactMap.jsx";
export function ContactPage() {
  const t = useT();
  return <Page title={t('Contact Biogen', 'बायोजेनलाई सम्पर्क')} subtitle={t('We welcome enquiries about tests, packages and collection.', 'परीक्षण, प्याकेज र संकलनबारे बुझ्नुहोस्।')}>
    <div className="contact-page-layout">
      <RequestForm mode="contact" />
      <aside className="contact-right">
        <div className="contact-card">
          <h2>{t('Contact information', 'सम्पर्क जानकारी')}</h2>
          <ContactMini />
        </div>
        <ContactMap />
      </aside>
    </div>
    <div className="contact-assistance">
      <Heading title={t('How can we help?', 'हामी कसरी सहयोग गर्न सक्छौँ?')} />
      <div className="about-values">{[[FlaskConical, t('Test enquiries', 'परीक्षण जानकारी'), t('Explore the test directory and ask about availability or pricing.', 'परीक्षण सूची तथा उपलब्धता वा शुल्कबारे बुझ्नुहोस्।'), '/tests'], [House, t('Home collection', 'घरमै संकलन'), t('Discuss your sample collection preference and requirements.', 'नमुना संकलन आवश्यकताबारे छलफल गर्नुहोस्।'), '/home-collection'], [FileText, t('Report support', 'रिपोर्ट सहायता'), t('Learn how to contact the center for report assistance.', 'रिपोर्ट सहायताका लागि सम्पर्क गर्ने तरिका।'), '/reports']].map(([Icon, title, desc, url]) => <article key={url}>
          <span className="icon-tile">
            <Icon size={23} />
          </span>
          <h3>{title}</h3>
          <p>{desc}</p>
          <Link to={url} className="textlink">
            {t('View details', 'विवरण हेर्नुहोस्')}
            <ArrowUpRight size={16} />
          </Link>
        </article>)}</div>
    </div>
    <section className="spaced">
      <Heading title={t('Contact questions', 'सम्पर्कसम्बन्धी प्रश्न')} />
      <FAQ limit={4} />
    </section>
  </Page>;
}
