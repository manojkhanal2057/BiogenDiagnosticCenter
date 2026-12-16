import { Link, useParams } from "react-router-dom";
import { ArrowRight, ArrowLeft, MapPin, Phone, ChevronRight, Search, FlaskConical, HeartPulse, House, FileText, CalendarDays, CheckCircle2, Clock, BookOpen, ClipboardList, MessageCircle } from "lucide-react";
import { site, preview, catalogVisible, services, tests, packages, articles } from "../data.js";
import { samplePackageTests, serviceRelatedTests } from "../extendedData.js";
import { useT, useName } from "../context/language.js";
import { Btn } from "../components/common/Button.jsx";
import { Heading } from "../components/common/Heading.jsx";
import { Photo } from "../components/common/Photo.jsx";
import { Card } from "../components/common/Card.jsx";
import { FAQ } from "../components/common/FAQ.jsx";
import { Page } from "../components/common/Page.jsx";
import { DemoNotice } from "../components/common/DemoNotice.jsx";
import { TestLinks } from "../components/catalog/TestLinks.jsx";
import { DetailSection } from "../components/common/DetailSection.jsx";
import { NotFound } from "./NotFound.jsx";
export function Detail({
  type
}) {
  const t = useT(),
    name = useName(),
    {
      slug
    } = useParams();
  const source = type === 'tests' ? tests : type === 'services' ? services : type === 'packages' ? packages : articles;
  const item = source.find(x => x.slug === slug && catalogVisible(x));
  if (!item) return <NotFound />;
  const blog = type === 'blog',
    pkg = type === 'packages',
    service = type === 'services';
  const packageTests = item.isVerified ? item.includedTests || [] : preview ? samplePackageTests[item.slug] || [] : [];
  const related = source.filter(x => x.slug !== slug && catalogVisible(x)).sort((a, b) => (b.category === item.category) - (a.category === item.category)).slice(0, 3);
  const sections = [['overview', t('Overview', 'परिचय')], ...(!blog ? [[pkg ? 'included' : 'information', pkg ? t('Included tests', 'समावेश परीक्षण') : t('Test information', 'परीक्षण जानकारी')], ['preparation', t('Before your visit', 'भेटअघि')], ['process', t('How to enquire', 'अनुरोध प्रक्रिया')]] : [['discussion', t('Discussion points', 'छलफलका विषय')]]), ['questions', t('Common questions', 'सामान्य प्रश्न')]];
  return <Page title={name(item)} subtitle={t(item.description, item.descriptionNe)}>
 <Link to={'/' + type} className="textlink back">
      <ArrowLeft size={17} />
      {t('Back to listing', 'सूचीमा फर्कनुहोस्')}
    </Link>
 <div className="detail-grid extended-detail-grid">
      <div className="detail-main">
 <div className="detail-feature">
          <Photo name={item.image} className="detail-photo" alt={t('Illustrative laboratory photograph', 'प्रयोगशालाको नमुना तस्बिर')} />
          <span className="photo-note">{t('Illustrative photography', 'नमुना तस्बिर')}</span>
        </div>
 <div className="detail-meta">
          <span>
            <span className="icon-tile">{blog ? <BookOpen size={21} /> : pkg ? <HeartPulse size={21} /> : <FlaskConical size={21} />}</span>
            <div>
              <small>{t('Category', 'वर्ग')}</small>
              <strong>{item.category}</strong>
            </div>
          </span>
          {!blog && <>
            <span>
              <span className="icon-tile">
                <CheckCircle2 size={20} />
              </span>
              <div>
                <small>{t('Availability', 'उपलब्धता')}</small>
                <strong>{item.isVerified ? t('Ask center', 'केन्द्रसँग बुझ्नुहोस्') : t('Confirm with center', 'केन्द्रबाट पुष्टि')}</strong>
              </div>
            </span>
            <span>
              <span className="icon-tile">
                <Clock size={20} />
              </span>
              <div>
                <small>{t('Reporting time', 'रिपोर्ट समय')}</small>
                <strong>{item.reportingTime || t('To be confirmed', 'पुष्टि हुन बाँकी')}</strong>
              </div>
            </span>
          </>}
        </div>
 
 <DetailSection id="overview" title={blog ? t('Article overview', 'लेख परिचय') : pkg ? t('About the package', 'प्याकेजबारे') : service ? t('About the service', 'सेवाबारे') : t('About the test', 'परीक्षणबारे')} icon={BookOpen}>
          <p>{t(item.description, item.descriptionNe)}</p>
          {blog ? <p>{t(item.body, item.bodyNe)}</p> : <p>{t('Discuss the appropriate test or package with a qualified healthcare professional. Contact the center for confirmed availability, instructions and charges before making any arrangements.', 'उपयुक्त परीक्षण वा प्याकेजबारे स्वास्थ्यकर्मीसँग छलफल गर्नुहोस्। समय मिलाउनुअघि उपलब्धता, निर्देशन र शुल्क केन्द्रसँग पुष्टि गर्नुहोस्।')}</p>}
        </DetailSection>
 {blog ? <DetailSection id="discussion" title={t('Discussion points for your clinician', 'चिकित्सकसँग छलफल गर्ने विषय')} icon={MessageCircle}>
          <ul className="detail-checklist">{[t('Which assessment is appropriate for my circumstances?', 'मेरो अवस्थामा कुन मूल्याङ्कन उपयुक्त हुन्छ?'), t('What information or previous reports should I bring?', 'कुन जानकारी वा पुराना रिपोर्ट ल्याउने?'), t('How should I discuss the results and next steps?', 'नतिजा र आगामी कदमबारे कसरी छलफल गर्ने?')].map(x => <li key={x}>
              <CheckCircle2 size={18} />
              {x}
            </li>)}</ul>
          <p className="small muted">{t('Educational information only. A clinician must review this draft before publication.', 'शैक्षिक जानकारी मात्र। प्रकाशनअघि चिकित्सकीय समीक्षा आवश्यक छ।')}</p>
        </DetailSection> : <>
 {pkg ? <DetailSection id="included" title={t('Tests included in this package', 'प्याकेजमा समावेश परीक्षण')} icon={ClipboardList}>
           
            <TestLinks slugs={packageTests} />
            <div className="detail-price-line">
              <span>{t('Package price', 'प्याकेज मूल्य')}</span>
              <strong>{item.isVerified && item.price != null ? 'NPR ' + item.price : t('Contact for confirmed price', 'पुष्टि भएको मूल्यका लागि सम्पर्क')}</strong>
            </div>
          </DetailSection> : <DetailSection id="information" title={service ? t('Related test categories', 'सम्बन्धित परीक्षण') : t('Test information', 'परीक्षण जानकारी')} icon={FlaskConical}>{service ? <>
              <p>{t('Explore related catalog entries; the center must verify the actual service scope.', 'सम्बन्धित सूची हेर्नुहोस्; वास्तविक सेवा केन्द्रबाट पुष्टि गर्नुपर्छ।')}</p>
              <TestLinks slugs={serviceRelatedTests[item.slug] || []} />
            </> : <dl className="detail-info-table">{[[t('Test name', 'परीक्षण नाम'), name(item)], [t('Category', 'वर्ग'), item.category], [t('Sample type', 'नमुना प्रकार'), item.sampleType || t('Confirm with laboratory', 'प्रयोगशालासँग पुष्टि')], [t('Preparation', 'तयारी'), item.preparation || t('Ask for test-specific instructions', 'परीक्षणअनुसार निर्देशन लिनुहोस्')], [t('Reporting time', 'रिपोर्ट समय'), item.reportingTime || t('Not confirmed', 'पुष्टि भएको छैन')], [t('Price', 'मूल्य'), item.isVerified && item.price != null ? 'NPR ' + item.price : t('Contact for price', 'मूल्यका लागि सम्पर्क')]].map(([a, b]) => <div key={a}>
                <dt>{a}</dt>
                <dd>{b}</dd>
              </div>)}</dl>}</DetailSection>}
 <DetailSection id="preparation" title={t('Before your visit', 'भेटअघि तयारी')} icon={ClipboardList}>
            <ul className="detail-checklist">{[t('Confirm the requested test, sample collection method and availability.', 'परीक्षण, नमुना संकलन विधि र उपलब्धता पुष्टि गर्नुहोस्।'), t('Ask the center or your clinician for test-specific preparation.', 'परीक्षणअनुसार तयारीको निर्देशन लिनुहोस्।'), t('Bring any documents requested by your healthcare professional.', 'स्वास्थ्यकर्मीले अनुरोध गरेका कागजात ल्याउनुहोस्।')].map(x => <li key={x}>
                <CheckCircle2 size={18} />
                {x}
              </li>)}</ul>
          </DetailSection>
 <DetailSection id="process" title={t('How to enquire', 'अनुरोध प्रक्रिया')} icon={CalendarDays}>
            <div className="detail-steps">{[[Search, t('Choose an option', 'विकल्प छान्नुहोस्')], [CalendarDays, t('Request an appointment', 'समय अनुरोध')], [Phone, t('Confirm with the center', 'केन्द्रसँग पुष्टि गर्नुहोस्')]].map(([Icon, label]) => <div key={label}>
                <span>
                  <Icon size={22} />
                </span>
                <strong>{label}</strong>
              </div>)}</div>
            <p>{t('A website request is not a confirmed appointment. Confirm arrangements directly with the center.', 'वेबसाइट अनुरोध पुष्टि भएको समय होइन। केन्द्रसँग प्रत्यक्ष पुष्टि गर्नुहोस्।')}</p>
          </DetailSection></>}
 <DetailSection id="questions" title={t('Frequently asked questions', 'प्रायः सोधिने प्रश्न')} icon={MessageCircle}>
          <FAQ limit={3} />
        </DetailSection>
 </div>
      <aside className="detail-aside">
        <div className="detail-sidebar">
          <h3>{t('Need assistance?', 'सहायता चाहिन्छ?')}</h3>
          <p>{t('Speak with Biogen about your requirements.', 'आफ्नो आवश्यकताबारे बायोजेनसँग बुझ्नुहोस्।')}</p>
          {!blog && <Btn to={'/book?test=' + encodeURIComponent(item.en)}>
            {t('Enquire about this option', 'यस विकल्पबारे बुझ्नुहोस्')}
            <ArrowRight size={17} />
          </Btn>}
          <a className="btn btn-outline" href={'tel:' + site.tel}>
            <Phone size={16} />
            {site.phone}
          </a>
          <div className="aside-links">
            <Link to="/home-collection">
              <House size={18} />
              {t('Home collection', 'घरमै संकलन')}
              <ArrowRight size={15} />
            </Link>
            <Link to="/reports">
              <FileText size={18} />
              {t('Report assistance', 'रिपोर्ट सहायता')}
              <ArrowRight size={15} />
            </Link>
            <Link to="/contact">
              <MapPin size={18} />
              {t('Contact and location', 'सम्पर्क र स्थान')}
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
        <nav className="detail-contents" aria-label={t('Page contents', 'पृष्ठ सामग्री')}>
          <h3>{t('On this page', 'यस पृष्ठमा')}</h3>
          {sections.map(([id, label]) => <a key={id} href={'#' + id}>
            {label}
            <ChevronRight size={15} />
          </a>)}
        </nav>
        {related.length > 0 && <div className="detail-contents">
          <h3>{t('Related options', 'सम्बन्धित विकल्प')}</h3>
          {related.map(x => <Link key={x.slug} to={'/' + type + '/' + x.slug}>
            <strong>{name(x)}</strong>
            <ChevronRight size={15} />
          </Link>)}
        </div>}
      </aside>
    </div>
 {related.length > 0 && <div className="spaced related-section">
      <Heading title={blog ? t('Related articles', 'सम्बन्धित लेख') : t('You may also explore', 'अन्य विकल्पहरू')} to={'/' + type} action={t('View all', 'सबै हेर्नुहोस्')} />
      <div className="card-grid">{related.map(x => <Card key={x.slug} item={x} base={type} kind={pkg ? 'package' : blog ? 'article' : 'service'} />)}</div>
    </div>}
 </Page>;
}
