import { Link } from "react-router-dom";
import { site } from "../../data.js";
export function Brand() {
  return <Link className="brand" to="/" aria-label="Biogen home">{site.logo ? <img src={site.logo} alt={site.name} /> : <div className="wordmark">
      <strong>bio<span>gen</span><i>.</i></strong>
      <small>DIAGNOSTIC CENTER</small>
    </div>}</Link>;
}
