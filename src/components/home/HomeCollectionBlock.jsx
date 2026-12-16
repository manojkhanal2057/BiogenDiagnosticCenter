import { ArrowRight, House } from "lucide-react";
import { useT } from "../../context/language.js";
import { Btn } from "../common/Button.jsx";
import { Photo } from "../common/Photo.jsx";
export function HomeCollectionBlock() {
  const t = useT();
  return <section className="home-collect">
    <div className="container collect-grid">
      <div>
        <span className="eyebrow light">
          <House size={17} />
          {t('Home sample collection', 'घरमै नमुना संकलन')}
        </span>
        <h2>{t('Laboratory testing at your doorstep.', 'अब घरमै नमुना संकलन सेवा।')}</h2>
        <p>{t('Ask our center about arranging a convenient collection appointment and preparing for your test.', 'सुविधाजनक संकलन समय र परीक्षण तयारीबारे केन्द्रसँग बुझ्नुहोस्।')}</p>
        <div className="collect-steps">{[t('Choose your test', 'परीक्षण छान्नुहोस्'), t('Confirm collection', 'संकलन पुष्टि गर्नुहोस्'), t('Get report guidance', 'रिपोर्ट जानकारी लिनुहोस्')].map((x, i) => <div key={x}>
            <span>{i + 1}</span>
            {x}
          </div>)}</div>
        <Btn to="/home-collection" white>
          {t('Request home collection', 'घरमै संकलन अनुरोध')}
          <ArrowRight size={17} />
        </Btn>
      </div>
      <div className="collect-image">
        <Photo name="collection" alt="Illustrative sample collection photograph" />
        <span className="photo-note">{t('Illustrative photography', 'नमुना तस्बिर')}</span>
      </div>
    </div>
  </section>;
}
