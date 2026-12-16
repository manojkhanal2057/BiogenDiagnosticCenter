import { Info } from "lucide-react";
import { useT } from "../../context/language.js";
export function DemoNotice({
  children
}) {
  const t = useT();
  return <div className="demo-notice">
    <Info size={17} />
    <span>{children || t('Presentation sample. Confirm the actual details with Biogen before relying on them.', 'यो प्रस्तुतिको नमुना हो। वास्तविक विवरण बायोजेनबाट पुष्टि गर्नुहोस्।')}</span>
  </div>;
}
