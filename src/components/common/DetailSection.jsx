export function DetailSection({
  title,
  children,
  id,
  icon: Icon
}) {
  return <section className="detail-panel" id={id}>
    <h2>{Icon && <Icon size={23} />} {title}</h2>
    <div className="detail-panel-content">{children}</div>
  </section>;
}
