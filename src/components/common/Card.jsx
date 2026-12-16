import { Link } from "react-router-dom";
import { ArrowUpRight, HeartPulse, Microscope, BookOpen } from "lucide-react";
import { useT, useName } from "../../context/language.js";
import { Photo } from "./Photo.jsx";
export function Card({
  item,
  base,
  kind = 'service'
}) {
  const t = useT(),
    name = useName();
  const url = '/' + base + '/' + item.slug;
  const Icon = kind === 'package' ? HeartPulse : kind === 'article' ? BookOpen : Microscope;
  return <article className={'item-card ' + kind}>
<Link to={url} className="card-photo" aria-label={name(item)}>
      <Photo name={item.image} alt={t('Illustrative healthcare photograph', 'स्वास्थ्यसम्बन्धी नमुना तस्बिर')} />
    </Link>
<div className="card-body"><span className="card-symbol" aria-hidden="true">
        <Icon size={23} />
      </span><h3>
        <Link to={url}>{name(item)}</Link>
      </h3><p>{t(item.description, item.descriptionNe)}</p>
{kind === 'package' && <div className="package-price">
        <small>{t('Package price', 'प्याकेज मूल्य')}</small>
        <strong>{item.price ? 'NPR ' + item.price : t('Contact for price', 'मूल्यका लागि सम्पर्क')}</strong>
      </div>}
<div className="card-footer">
        {kind !== 'article' && !item.isVerified && <small className="pending">{t('Availability to confirm', 'उपलब्धता पुष्टि गर्नुपर्ने')}</small>}
        <Link className="textlink" to={url}>
          {t(kind === 'article' ? 'Read article' : 'View details', kind === 'article' ? 'लेख पढ्नुहोस्' : 'विवरण हेर्नुहोस्')}
          <ArrowUpRight size={17} />
        </Link>
      </div></div></article>;
}
