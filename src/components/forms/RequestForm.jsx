import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, CalendarDays, Contact, Info } from "lucide-react";
import { site, tests, packages } from "../../data.js";
import { apiConfigured, request } from "../../api.js";
import { useT } from "../../context/language.js";
import { allVisible } from "../../utils/catalog.js";
import { Btn } from "../common/Button.jsx";
export function RequestForm({
  mode = 'book'
}) {
  const t = useT(),
    [params] = useSearchParams();
  const [status, setStatus] = useState(''),
    [collection, setCollection] = useState(mode === 'home' ? 'home' : 'visit');
  const [busy, setBusy] = useState(false);
  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kathmandu',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date());
  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (!apiConfigured) {
      setStatus('preview');
      return;
    }
    setBusy(true);
    setStatus('');
    try {
      await request(mode === 'contact' ? '/api/contact' : collection === 'home' ? '/api/home-collection' : '/api/appointments', data);
      setStatus('success');
      e.target.reset();
    } catch {
      setStatus('error');
    } finally {
      setBusy(false);
    }
  }
  return <form className="request-form" onSubmit={submit}>
    <div className="form-head">
      <h2>{t(mode === 'contact' ? 'Contact enquiry' : mode === 'home' ? 'Home collection request' : 'Appointment request', mode === 'contact' ? 'सम्पर्क अनुरोध' : mode === 'home' ? 'घरमै संकलन अनुरोध' : 'समय अनुरोध')}</h2>
      {/* {!apiConfigured && <p className="form-warning">
        <Info size={18} />
        {t('Preview only. Details are not sent or stored. Call the center to confirm.', 'पूर्वावलोकन मात्र। विवरण पठाइँदैन वा सुरक्षित गरिँदैन। पुष्टि गर्न फोन गर्नुहोस्।')}
      </p>} */}
    </div>
    <h3 className="form-group-title">
      <Contact size={19} />
      {t('Your contact details', 'तपाईंको सम्पर्क विवरण')}
    </h3>
    <div className="form-grid">
      <label>
        {t('Full name', 'पूरा नाम')}
        <input required name="name" autoComplete="name" placeholder={t('Your name', 'तपाईंको नाम')} />
      </label>
      <label>
        {t('Mobile number', 'मोबाइल नम्बर')}
        <input required name="phone" type="tel" inputMode="tel" autoComplete="tel" pattern="([+]977 ?)?9[0-9]{9}" placeholder="98XXXXXXXX" />
      </label>
      <label>
        {t('Email (optional)', 'इमेल (वैकल्पिक)')}
        <input name="email" type="email" autoComplete="email" placeholder="name@example.com" />
      </label>
      {mode !== 'contact' && <>
        <h3 className="full form-group-title">
          <CalendarDays size={19} />
          {t('Appointment preferences', 'समय प्राथमिकता')}
        </h3>
        <label className="full">
          {t('Test or package', 'परीक्षण वा प्याकेज')}
          <input name="test" list="test-suggestions" required defaultValue={params.get('test') || ''} placeholder={t('Enter test or package name', 'परीक्षण वा प्याकेजको नाम')} />
          <datalist id="test-suggestions">{[...allVisible(tests), ...allVisible(packages)].map(x => <option key={x.slug} value={x.en} />)}</datalist>
        </label>
        <label className="full">
          {t('Collection type', 'संकलन प्रकार')}
          <select name="collection" value={collection} onChange={e => setCollection(e.target.value)}>
            {mode !== 'home' && <option value="visit">{t('Visit center', 'केन्द्रमा आउनुहोस्')}</option>}
            <option value="home">{t('Home sample collection', 'घरमै नमुना संकलन')}</option>
          </select>
        </label>
        {collection === 'home' && <label className="full">
          {t('Collection address', 'संकलन ठेगाना')}
          <input name="address" autoComplete="street-address" required />
        </label>}
        <label>
          {t('Preferred date', 'रोजेको मिति')}
          <input name="date" type="date" min={today} required />
        </label>
        <label>
          {t('Preferred time', 'रोजेको समय')}
          <input name="time" type="time" required />
        </label>
      </>}
      <label className="full">
        {t('Additional message', 'थप सन्देश')}
        <textarea name="message" rows={4} placeholder={t('Please do not enter sensitive medical information.', 'संवेदनशील चिकित्सा जानकारी नलेख्नुहोस्।')} />
      </label>
    </div>
    <label className="consent">
      <input required name="consent" type="checkbox" />
      <span>{t('I agree to the', 'म सहमत छु')} <Link to="/privacy">{t('privacy notice', 'गोपनीयता सूचना')}</Link>.</span>
    </label>
    <Btn type="submit" disabled={busy}>
      {busy ? t('Submitting…', 'पठाउँदै…') : apiConfigured ? t('Submit request', 'अनुरोध पठाउनुहोस्') : t('Review request', 'अनुरोध समीक्षा')}
      <ArrowRight size={18} />
    </Btn>
    {status && <div className={'form-status ' + status} role="status">{status === 'preview' ? <>{t('Your form is complete, but no request was sent. Please call Biogen to arrange your appointment.', 'फाराम पूरा भएको छ तर अनुरोध पठाइएको छैन। समय मिलाउन बायोजेनलाई फोन गर्नुहोस्।')} <a href={'tel:' + site.tel}>{site.phone}</a></> : status === 'success' ? t('Request submitted. The center must confirm your appointment.', 'अनुरोध पठाइएको छ। समय केन्द्रले पुष्टि गर्नुपर्छ।') : t('Unable to send. Please try again or call the center.', 'अनुरोध पठाउन सकिएन। पुनः प्रयास वा फोन गर्नुहोस्।')}</div>}
  </form>;
}
