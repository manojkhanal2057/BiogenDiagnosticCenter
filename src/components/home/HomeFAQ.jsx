import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useT } from "../../context/language.js";
import { FAQ } from "../common/FAQ.jsx";
export function HomeFAQ() {
  const t = useT();
  return <section className="section">
    <div className="container faq-grid">
      <div>
        <h2>{t('Frequently asked questions', 'प्रायः सोधिने प्रश्नहरू')}</h2>
        <p>{t('Find answers about visiting and enquiring at Biogen.', 'बायोजेनको सेवा र सम्पर्कबारे जानकारी।')}</p>
        <Link className="textlink" to="/faq">
          {t('All questions', 'सबै प्रश्नहरू')}
          <ArrowRight size={16} />
        </Link>
      </div>
      <FAQ limit={4} />
    </div>
  </section>;
}
