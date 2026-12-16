import { ArrowRight } from "lucide-react";
import { useT } from "../context/language.js";
import { Btn } from "../components/common/Button.jsx";
import { Page } from "../components/common/Page.jsx";
export function NotFound() {
  const t = useT();
  return <Page title={t('Page not found', 'पृष्ठ फेला परेन')}>
    <div className="empty">
      <h2>404</h2>
      <p>{t('The requested page is not available.', 'खोजिएको पृष्ठ उपलब्ध छैन।')}</p>
      <Btn to="/">
        {t('Return home', 'गृहपृष्ठमा फर्कनुहोस्')}
        <ArrowRight size={17} />
      </Btn>
    </div>
  </Page>;
}
