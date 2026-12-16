import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { site } from "../data.js";
import { useT } from "../context/language.js";
import { Page } from "../components/common/Page.jsx";
export function InfoPage({
  type
}) {
  const t = useT();
  const content = {
    reports: [t('Report assistance', 'रिपोर्ट सहायता'), t('The secure online report portal is not connected yet. Do not enter patient identifiers on this website. Contact the center for approved instructions to obtain your report.', 'सुरक्षित अनलाइन रिपोर्ट पोर्टल जोडिएको छैन। बिरामीको पहिचान विवरण यहाँ नराख्नुहोस्। रिपोर्ट लिन केन्द्रसँग सम्पर्क गर्नुहोस्।')],
    preparation: [t('Test preparation guide', 'परीक्षण तयारी मार्गदर्शन'), t('Confirm the exact test and any specific preparation requirements with your clinician or the laboratory before your appointment. Bring the documents they request. Do not change medication without clinical guidance.', 'समयअघि चिकित्सक वा प्रयोगशालासँग परीक्षण र विशेष तयारी पुष्टि गर्नुहोस्। अनुरोध गरिएका कागजात ल्याउनुहोस्। चिकित्सकीय निर्देशनबिना औषधि परिवर्तन नगर्नुहोस्।')],
    privacy: [t('Privacy notice', 'गोपनीयता सूचना'), t('This frontend preview does not transmit or persist patient form details unless a real API is configured. Language preference may be stored locally. Do not enter sensitive medical information. Before deployment the center must provide its approved data handling and retention policy.', 'वास्तविक एपीआई नजोडेसम्म यो पूर्वावलोकनले बिरामीका फाराम विवरण पठाउँदैन वा सुरक्षित गर्दैन। भाषा प्राथमिकता स्थानीय रूपमा राखिन सक्छ। संवेदनशील जानकारी नलेख्नुहोस्। प्रकाशनअघि आधिकारिक नीति चाहिन्छ।')],
    terms: [t('Terms and conditions', 'नियम र सर्तहरू'), t('This website preview provides information and enquiry tools, not confirmed appointments or guaranteed service availability. Verify service details with Biogen. Official business terms require approval before launch.', 'यो पूर्वावलोकनले जानकारी र अनुरोधका उपकरण दिन्छ, पुष्टि भएका समय वा सेवा ग्यारेन्टी होइन। सेवा विवरण बायोजेनसँग पुष्टि गर्नुहोस्। प्रकाशनअघि आधिकारिक सर्त स्वीकृत हुनुपर्छ।')],
    disclaimer: [t('Medical disclaimer', 'चिकित्सा अस्वीकरण'), t('Educational information is not a diagnosis or individualized medical advice. Discuss testing and report interpretation with a qualified healthcare professional.', 'शैक्षिक जानकारी निदान वा व्यक्तिगत चिकित्सा सल्लाह होइन। परीक्षण र रिपोर्टबारे योग्य स्वास्थ्यकर्मीसँग छलफल गर्नुहोस्।')]
  }[type];
  return <Page title={content[0]}>
    <div className="prose-panel">
      <p>{content[1]}</p>
      {type === 'reports' ? <a className="btn btn-primary" href={'tel:' + site.tel}>
        <Phone size={17} />
        {t('Contact for report assistance', 'रिपोर्ट सहायता सम्पर्क')}
      </a> : <Link className="textlink" to="/contact">
        {t('Contact Biogen', 'बायोजेन सम्पर्क')}
        <ArrowRight size={17} />
      </Link>}
    </div>
  </Page>;
}
