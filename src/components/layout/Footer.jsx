import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { site } from "../../data.js";
import { useT } from "../../context/language.js";
import { Brand } from "./Brand.jsx";
export function Footer() {
  const t = useT();
  return <footer>
    <div className="container footer-grid">
      <div>
        <Brand />
        <p>{t('Diagnostic testing and patient support in Kathmandu, Nepal.', 'काठमाडौं, नेपालमा निदान परीक्षण र बिरामी सहायता।')}</p>
        <a className="footer-phone" href={'tel:' + site.tel}>
          <Phone size={16} />
          {site.phone}
        </a>
      </div>
      <div>
        <h3>{t('Explore', 'हेर्नुहोस्')}</h3>
        {[['About Biogen', 'बायोजेन परिचय', '/about'], ['Our Laboratory', 'प्रयोगशाला', '/laboratory'], ['Gallery', 'ग्यालरी', '/gallery'], ['Health Awareness', 'स्वास्थ्य सचेतना', '/blog']].map(([a, b, u]) => <Link key={u} to={u}>{t(a, b)}</Link>)}
      </div>
      <div>
        <h3>{t('Patient services', 'बिरामी सेवा')}</h3>
        {[['Lab Tests', 'परीक्षण', '/tests'], ['Health Packages', 'स्वास्थ्य प्याकेज', '/packages'], ['Home Collection', 'घरमै संकलन', '/home-collection'], ['Report Assistance', 'रिपोर्ट सहायता', '/reports']].map(([a, b, u]) => <Link key={u} to={u}>{t(a, b)}</Link>)}
      </div>
      <div>
        <h3>{t('Contact us', 'सम्पर्क')}</h3>
        <p>
          <MapPin size={16} />
          {t(site.address, site.addressNe)}
        </p>
        <Link to="/contact">
          {t('Contact information', 'सम्पर्क जानकारी')}
          <ArrowRight size={15} />
        </Link>
        <p className="small">{t('Please confirm contact details before visiting.', 'आउनुअघि सम्पर्क विवरण पुष्टि गर्नुहोस्।')}</p>
      </div>
    </div>
    <div className="container footer-bottom">
      <span>© {new Date().getFullYear()} Biogen Diagnostic Center</span>
      <div>
        <Link to="/privacy">{t('Privacy', 'गोपनीयता')}</Link>
        <Link to="/terms">{t('Terms', 'सर्तहरू')}</Link>
        <Link to="/disclaimer">{t('Medical disclaimer', 'चिकित्सा अस्वीकरण')}</Link>
      </div>
    </div>
  </footer>;
}
