import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useT } from "../../context/language.js";
import { Photo } from "../common/Photo.jsx";
export function TeamCard({
  person
}) {
  const t = useT();
  return <article className="team-card">
    <Link to={'/team/' + person.slug} className="team-photo">
      <Photo name={person.image} alt={t('Illustrative profile portrait, not an actual Biogen employee', 'नमुना प्रोफाइल तस्बिर, वास्तविक कर्मचारी होइन')} />
     
    </Link>
    <div className="team-card-body">
      <span className="team-department">{t(person.department, person.departmentNe)}</span>
      <h3>
        <Link to={'/team/' + person.slug}>{t(person.name, person.nameNe)}</Link>
      </h3>
      <p className="team-role">{t(person.role, person.roleNe)}</p>
      <p>{t(person.summary, person.summaryNe)}</p>
      <Link className="textlink" to={'/team/' + person.slug}>
        {t('View profile', 'प्रोफाइल हेर्नुहोस्')}
        <ArrowUpRight size={17} />
      </Link>
    </div>
  </article>;
}
