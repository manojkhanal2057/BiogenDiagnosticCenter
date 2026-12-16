import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
export function Heading({
  title,
  desc,
  to,
  action
}) {
  return <div className="section-heading">
    <div>
      <h2>{title}</h2>
      {desc && <p>{desc}</p>}
    </div>
    {to && <Link to={to} className="textlink">
      {action}
      <ArrowRight size={17} />
    </Link>}
  </div>;
}
