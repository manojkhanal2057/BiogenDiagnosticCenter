import { useT } from "../../context/language.js";
import { Heading } from "../common/Heading.jsx";
import { TeamGrid } from "../team/TeamGrid.jsx";
export function HomeTeam() {
  const t = useT();
  return <section className="section">
    <div className="container">
      <Heading title={t('Our proposed team', 'प्रस्तावित टोली')} desc={t('Meet the presentation profiles for laboratory and patient support roles.', 'प्रयोगशाला र बिरामी सहायता भूमिकाका नमुना प्रोफाइल हेर्नुहोस्।')} to="/team" action={t('Meet the team', 'टोली हेर्नुहोस्')} />
      <TeamGrid limit={3} />
    </div>
  </section>;
}
