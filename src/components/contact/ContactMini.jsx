import { MapPin, Phone } from "lucide-react";
import { site } from "../../data.js";
import { useT } from "../../context/language.js";
export function ContactMini() {
  const t = useT();
  return <div className="contact-info">
    <div>
      <span className="icon-tile">
        <MapPin />
      </span>
      <div>
        <h3>{t('Visit the center', 'केन्द्रमा आउनुहोस्')}</h3>
        <p>{t(site.address, site.addressNe)}</p>
      </div>
    </div>
    <div>
      <span className="icon-tile">
        <Phone />
      </span>
      <div>
        <h3>{t('Talk to us', 'हामीसँग कुरा गर्नुहोस्')}</h3>
        <a href={'tel:' + site.tel}>{site.phone}</a>
      </div>
    </div>
    <p className="small muted">{t('Contact and location are from supplied marketing material. Confirm before visiting.', 'सम्पर्क र ठेगाना उपलब्ध प्रचार सामग्रीबाट लिइएको हो। आउनुअघि पुष्टि गर्नुहोस्।')}</p>
    <a className="btn btn-outline" href={'tel:' + site.tel}>
      <Phone size={16} />
      {t('Call center', 'फोन गर्नुहोस्')}
    </a>
  </div>;
}
