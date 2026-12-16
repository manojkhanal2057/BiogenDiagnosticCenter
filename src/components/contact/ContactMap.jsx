import { MapPin } from "lucide-react";
import { useT } from "../../context/language.js";
import { AreaMap, MapDirections } from "./AreaMap.jsx";
export function ContactMap() {
  const t = useT();
  return <div className="contact-map-panel">
    <div className="map-title">
      <span className="icon-tile">
        <MapPin size={23} />
      </span>
      <div>
        <h3>{t('Find the center', 'केन्द्र फेला पार्नुहोस्')}</h3>
        <p>{t('Hattigauda, Budhanilkantha, Kathmandu', 'हात्तीगौडा, बुढानीलकण्ठ, काठमाडौं')}</p>
      </div>
    </div>
    <AreaMap />
    <div className="map-bottom">
      <small>{t('Area map only; the exact Biogen pin is not verified.', 'क्षेत्रको नक्सा मात्र; वास्तविक बायोजेन पिन पुष्टि भएको छैन।')}</small>
      <MapDirections />
    </div>
  </div>;
}
