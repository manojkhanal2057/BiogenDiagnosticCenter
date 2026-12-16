import { useT } from "../../context/language.js";
import { Heading } from "../common/Heading.jsx";
import { Photo } from "../common/Photo.jsx";
export function HomeGallery() {
  const t = useT();
  return <section className="section tint">
    <div className="container">
      <Heading title={t('Laboratory & facilities', 'प्रयोगशाला र सुविधा')}  to="/gallery" action={t('View gallery', 'ग्यालरी')} />
      <div className="gallery-grid">{['hero', 'equipment', 'work'].map(x => <Photo name={x} key={x} />)}</div>
    </div>
  </section>;
}
