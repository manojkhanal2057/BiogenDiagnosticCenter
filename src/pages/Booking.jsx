import { useT } from "../context/language.js";
import { Photo } from "../components/common/Photo.jsx";
import { FAQ } from "../components/common/FAQ.jsx";
import { ContactMini } from "../components/contact/ContactMini.jsx";
import { Page } from "../components/common/Page.jsx";
import { RequestForm } from "../components/forms/RequestForm.jsx";
export function Booking({
  home = false
}) {
  const t = useT();
  return <Page title={home ? t('Home sample collection', 'घरमै नमुना संकलन') : t('Book a lab test', 'प्रयोगशाला परीक्षण बुक')} subtitle={t('Choose your preferred test and time. The center must confirm availability.', 'रोजेको परीक्षण र समय छान्नुहोस्। उपलब्धता केन्द्रले पुष्टि गर्नुपर्छ।')}>
    <div className="form-layout">
      <RequestForm mode={home ? 'home' : 'book'} />
      <aside className="booking-aside">
        <div className="aside-photo">
          <Photo name={home ? 'collection' : 'lab-portrait'} />
          <small className="photo-note">{t('Illustrative photography', 'नमुना तस्बिर')}</small>
        </div>
        <ContactMini />
        <div className="next-steps">
          <h3>{t('What happens next?', 'त्यसपछि के हुन्छ?')}</h3>
          <p>{t('Confirm your request and any preparation instructions with the center before your visit or collection.', 'भेट वा संकलनअघि अनुरोध र तयारीबारे केन्द्रसँग पुष्टि गर्नुहोस्।')}</p>
        </div>
      </aside>
    </div>
    {home && <div className="spaced">
      <h2>{t('Home collection questions', 'घरमै संकलनसम्बन्धी प्रश्न')}</h2>
      <FAQ limit={3} />
    </div>}
  </Page>;
}
