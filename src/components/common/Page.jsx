import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useT } from "../../context/language.js";
function Banner({
  title,
  subtitle
}) {
  const t = useT();
  return <section className="banner">
    <div className="container">
      <div className="breadcrumbs">
        <Link to="/">{t('Home', 'गृहपृष्ठ')}</Link>
        <ChevronRight size={14} />
        <span>{title}</span>
      </div>
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
    </div>
  </section>;
}
export function Page({
  title,
  subtitle,
  children
}) {
  return <>
    <Banner title={title} subtitle={subtitle} />
    <section className="section inner-content">
      <div className="container">{children}</div>
    </section>
  </>;
}
