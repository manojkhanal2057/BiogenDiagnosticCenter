import { Navigation, ExternalLink } from "lucide-react";
import { galleryArea } from "../../extendedData.js";
import { useT } from "../../context/language.js";
export function MapDirections({
  overlay = false
}) {
  const t = useT(),
    q = encodeURIComponent(galleryArea);
  return <a className={'btn btn-primary ' + (overlay ? 'map-direction' : '')} href={'https://www.google.com/maps/search/?api=1&query=' + q} target="_blank" rel="noopener noreferrer">
    <Navigation size={17} />
    {t('Get Directions', 'दिशा हेर्नुहोस्')}
    <ExternalLink size={14} />
  </a>;
}
export function AreaMap({
  home = false
}) {
  const t = useT(),
    q = encodeURIComponent(galleryArea);
  return <div className={home ? "home-visit-map" : "map-frame"}>
    <iframe title={t('Hattigauda area map', 'हात्तीगौडा क्षेत्रको नक्सा')} src={'https://maps.google.com/maps?q=' + q + '&z=15&output=embed'} loading="lazy" allowFullScreen referrerPolicy="no-referrer" />
    {home && <MapDirections overlay />}
  </div>;
}
