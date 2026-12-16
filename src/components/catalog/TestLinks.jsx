import { Link } from "react-router-dom";
import { ArrowUpRight, FlaskConical } from "lucide-react";
import { catalogVisible, tests } from "../../data.js";
import { useT, useName } from "../../context/language.js";
export function TestLinks({
  slugs
}) {
  const t = useT(),
    name = useName();
  const items = slugs.map(slug => tests.find(x => x.slug === slug && catalogVisible(x))).filter(Boolean);
  return items.length ? <div className="included-test-grid">{items.map(x => <Link key={x.slug} to={'/tests/' + x.slug}>
      <span className="included-icon">
        <FlaskConical size={17} />
      </span>
      <div>
        <strong>{name(x)}</strong>
        <small>{x.category}</small>
      </div>
      <ArrowUpRight size={16} />
    </Link>)}</div> : <p>{t('The center can confirm the relevant test list.', 'सम्बन्धित परीक्षण सूची केन्द्रबाट पुष्टि गर्नुहोस्।')}</p>;
}
