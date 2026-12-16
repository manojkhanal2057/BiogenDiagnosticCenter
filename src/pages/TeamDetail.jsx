import { Link, useParams } from "react-router-dom";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { catalogVisible } from "../data.js";
import { team } from "../extendedData.js";
import { useT } from "../context/language.js";
import { allVisible } from "../utils/catalog.js";
import { Btn } from "../components/common/Button.jsx";
import { Heading } from "../components/common/Heading.jsx";
import { Photo } from "../components/common/Photo.jsx";
import { Page } from "../components/common/Page.jsx";
import { DemoNotice } from "../components/common/DemoNotice.jsx";
import { TeamCard } from "../components/team/TeamCard.jsx";
import { NotFound } from "./NotFound.jsx";
export function TeamDetail() {
  const t = useT(),
    {
      slug
    } = useParams();
  const person = team.find(x => x.slug === slug && catalogVisible(x));
  if (!person) return <NotFound />;
  return <Page title={t(person.name, person.nameNe)} subtitle={t(person.role, person.roleNe)}>
    <Link className="textlink back" to="/team">
      <ArrowLeft size={17} />
      {t('Back to team', 'टोलीमा फर्कनुहोस्')}
    </Link>
    <DemoNotice>{t('This is a fictional profile with an illustrative stock photograph. No qualifications or real staff affiliation have been confirmed.', 'यो नमुना तस्बिरसहित काल्पनिक प्रोफाइल हो। योग्यता वा वास्तविक कर्मचारी सम्बन्ध पुष्टि भएको छैन।')}</DemoNotice>
    <div className="profile-layout">
      <div className="profile-photo">
        <Photo name={person.image} alt="Illustrative team profile photograph" />
       
      </div>
      <div className="profile-summary">
        <span className="team-department">{t(person.department, person.departmentNe)}</span>
        <h2>{t('Profile overview', 'प्रोफाइल परिचय')}</h2>
        <p>{t(person.summary, person.summaryNe)}</p>
        <h3>{t('Example responsibilities', 'उदाहरण जिम्मेवारी')}</h3>
        <ul className="detail-checklist">{person.responsibilities.map(x => <li key={x}>
            <CheckCircle2 size={18} />
            {x}
          </li>)}</ul>
        <Btn to="/contact">
          {t('Contact the center', 'केन्द्रमा सम्पर्क गर्नुहोस्')}
          <ArrowRight size={17} />
        </Btn>
      </div>
    </div>
    <div className="spaced">
      <Heading title={t('Other team profiles', 'अन्य टोली प्रोफाइल')} to="/team" action={t('All team members', 'सबै प्रोफाइल')} />
      <div className="team-grid">{allVisible(team).filter(x => x.slug !== slug).slice(0, 3).map(x => <TeamCard key={x.slug} person={x} />)}</div>
    </div>
  </Page>;
}
