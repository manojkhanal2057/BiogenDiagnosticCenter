import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight, Search, FlaskConical, Grid2X2, List } from "lucide-react";
import { services, tests, packages } from "../data.js";
import { useT, useName } from "../context/language.js";
import { allVisible } from "../utils/catalog.js";
import { Btn } from "../components/common/Button.jsx";
import { PreviewNote } from "../components/common/PreviewNote.jsx";
import { Card } from "../components/common/Card.jsx";
import { Page } from "../components/common/Page.jsx";
export function Catalog({
  type
}) {
  const t = useT(),
    name = useName(),
    [params, setParams] = useSearchParams();
  const query = params.get('q') || '';
  const [cat, setCat] = useState('All'),
    [sort, setSort] = useState('default'),
    [view, setView] = useState('grid');
  const data = type === 'tests' ? tests : type === 'services' ? services : packages;
  const list = allVisible(data);
  const categories = ['All', ...new Set(list.map(x => x.category))];
  const filtered = list.filter(x => (cat === 'All' || x.category === cat) && [x.en, x.ne, x.description, x.category].join(' ').toLowerCase().includes(query.toLowerCase()));
  if (sort === 'az') filtered.sort((a, b) => name(a).localeCompare(name(b)));
  if (sort === 'za') filtered.sort((a, b) => name(b).localeCompare(name(a)));
  const title = type === 'tests' ? t('Lab test directory', 'प्रयोगशाला परीक्षण सूची') : type === 'services' ? t('Laboratory services', 'प्रयोगशाला सेवाहरू') : t('Health checkup packages', 'स्वास्थ्य परीक्षण प्याकेज');
  return <Page title={title} subtitle={t('Explore options and confirm availability with the center.', 'विकल्पहरू हेर्नुहोस् र केन्द्रसँग उपलब्धता पुष्टि गर्नुहोस्।')}>
    <PreviewNote />
    <div className="catalog-controls">
      <label className="search-field">
        <Search size={19} />
        <input aria-label="Search catalog" value={query} placeholder={t('Search…', 'खोज्नुहोस्…')} onChange={e => setParams(e.target.value ? {
          q: e.target.value
        } : {})} />
      </label>
      <select aria-label="Filter category" value={cat} onChange={e => setCat(e.target.value)}>{categories.map(c => <option key={c}>{c}</option>)}</select>
      <select aria-label="Sort" value={sort} onChange={e => setSort(e.target.value)}>
        <option value="default">{t('Default order', 'पूर्वनिर्धारित क्रम')}</option>
        <option value="az">A–Z</option>
        <option value="za">Z–A</option>
      </select>
      <div className="view-toggle">
        <button aria-label="Grid view" aria-pressed={view === 'grid'} onClick={() => setView('grid')}>
          <Grid2X2 size={19} />
        </button>
        <button aria-label="List view" aria-pressed={view === 'list'} onClick={() => setView('list')}>
          <List size={19} />
        </button>
      </div>
    </div>
    <p className="muted small">{filtered.length} {t('results', 'नतिजा')}</p>
    {!filtered.length ? <div className="empty">
      <Search size={36} />
      <h2>{t('No matching records', 'मिल्दो नतिजा छैन')}</h2>
      <p>{t('Try another search or contact the center.', 'अर्को खोज गर्नुहोस् वा केन्द्रमा सम्पर्क गर्नुहोस्।')}</p>
      <Btn onClick={() => {
        setParams({});
        setCat('All');
      }}>{t('Clear filters', 'फिल्टर हटाउनुहोस्')}</Btn>
    </div> : type === 'tests' ? <div className={view === 'grid' ? 'test-grid' : 'test-list'}>{filtered.map(x => <Link className="test-mini" key={x.slug} to={'/tests/' + x.slug}>
        <span className="icon-tile">
          <FlaskConical />
        </span>
        <div>
          <strong>{name(x)}</strong>
          <small>{t('Contact for availability & price', 'उपलब्धता र शुल्कबारे बुझ्नुहोस्')}</small>
        </div>
        <ArrowUpRight size={17} />
      </Link>)}</div> : <div className={view === 'grid' ? 'card-grid' : 'card-list'}>{filtered.map(x => <Card key={x.slug} item={x} base={type} kind={type === 'packages' ? 'package' : 'service'} />)}</div>}
  </Page>;
}
