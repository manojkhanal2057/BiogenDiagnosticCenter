import { useState } from "react";
import { team } from "../../extendedData.js";
import { useT } from "../../context/language.js";
import { allVisible } from "../../utils/catalog.js";
import { DemoNotice } from "../common/DemoNotice.jsx";
import { TeamCard } from "./TeamCard.jsx";
export function TeamGrid({
  limit
} = {}) {
  const t = useT(),
    [filter, setFilter] = useState('all');
  const people = allVisible(team);
  const departments = ['all', ...new Set(people.map(x => x.department))];
  const shown = people.filter(x => filter === 'all' || x.department === filter).slice(0, limit || people.length);
  return <>
   
    {!limit && <div className="filter-tabs" aria-label="Team department filters">{departments.map(d => <button type="button" key={d} aria-pressed={filter === d} className={filter === d ? 'active' : ''} onClick={() => setFilter(d)}>{d === 'all' ? t('All departments', 'सबै विभाग') : t(d, people.find(x => x.department === d)?.departmentNe)}</button>)}</div>}
    <div className="team-grid">{shown.map(x => <TeamCard key={x.slug} person={x} />)}</div>
    {!shown.length && <p className="muted">{t('Approved team profiles will appear here.', 'स्वीकृत टोलीको प्रोफाइल यहाँ देखिनेछन्।')}</p>}
  </>;
}
