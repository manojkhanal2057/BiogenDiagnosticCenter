import { useT } from "../context/language.js";
import { Heading } from "../components/common/Heading.jsx";
import { Quick } from "../components/home/QuickLinks.jsx";
import { Page } from "../components/common/Page.jsx";
import { TeamGrid } from "../components/team/TeamGrid.jsx";
export function TeamPage() {
  const t = useT();
  return <Page title={t('Our team', 'हाम्रो टोली')} subtitle={t('Explore the proposed laboratory and patient support team structure.', 'प्रस्तावित प्रयोगशाला तथा बिरामी सहायता टोलीको संरचना हेर्नुहोस्।')}>
    <div className="section-heading">
      <div>
        <h2>{t('Meet the team', 'टोलीसँग परिचित हुनुहोस्')}</h2>
        <p>{t('Laboratory operations, sample collection and patient support.', 'प्रयोगशाला सञ्चालन, नमुना संकलन र बिरामी सहायता।')}</p>
      </div>
    </div>
    <TeamGrid />
    <div className="spaced">
      <Heading title={t('Patient support at every step', 'प्रत्येक चरणमा बिरामी सहायता')} />
      <Quick />
    </div>
  </Page>;
}
