
import { ChevronDown } from "lucide-react";
import { faq } from "../../data.js";
import { useT } from "../../context/language.js";
export function FAQ({
  limit = 99
}) {
  const t = useT();
  return <div className="faq-list">{faq.slice(0, limit).map(([a, b, c, d]) => <details key={a}>
      <summary>
        {t(a, b)}
        <ChevronDown size={18} />
      </summary>
      <p>{t(c, d)}</p>
    </details>)}</div>;
}
