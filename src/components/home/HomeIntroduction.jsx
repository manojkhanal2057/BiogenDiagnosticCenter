import { Link } from "react-router-dom";

import {
  ArrowRight,
  FlaskConical,
  House,
  HeartPulse,
} from "lucide-react";

import { useT } from "../../context/language.js";
import { Btn } from "../common/Button.jsx";
import { Photo } from "../common/Photo.jsx";

export function HomeIntroduction() {
  const t = useT();

  const features = [
    {
      icon: FlaskConical,
      en: "Laboratory Testing",
      ne: "प्रयोगशाला परीक्षण",
      to: "/tests",
    },
    {
      icon: House,
      en: "Home Sample Collection",
      ne: "घरमै नमुना संकलन",
      to: "/home-collection",
    },
    {
      icon: HeartPulse,
      en: "Health Checkup Packages",
      ne: "स्वास्थ्य परीक्षण प्याकेज",
      to: "/packages",
    },
  ];

  return (
    <section className="section premium-intro">
      <div className="container premium-intro-grid">

        {/* Left: Laboratory Images */}
        <div className="premium-intro-visual">

          <div className="premium-intro-main-image">
            <Photo
              name="lab-corridor"
              alt="Illustrative laboratory professional"
            />

            <span className="premium-intro-photo-note">
              {t("Illustrative photography", "नमुना तस्बिर")}
            </span>
          </div>

          <div className="premium-intro-secondary-image">
            <Photo
              name="lab-research"
              alt="Illustrative laboratory research"
            />
          </div>

          <div className="premium-intro-accent" />

        </div>

        {/* Right: About Content */}
        <div className="premium-intro-content">

          <div className="eyebrow">
            <span />
            {t("About Biogen", "बायोजेन परिचय")}
          </div>

          <h2>
            {t(
              "Your Partner in",
              "तपाईंको स्वास्थ्य यात्रामा"
            )}
            {" "}
            <span>
              {t("Diagnostic Care", "सहयोगी")}
            </span>
          </h2>

          <p>
            {t(
              "Biogen Diagnostic Center in Kathmandu focuses on laboratory testing enquiries, preventive health awareness and convenient access to diagnostic services.",
              "काठमाडौंस्थित बायोजेन डायग्नोस्टिक सेन्टर प्रयोगशाला परीक्षण, निवारक स्वास्थ्य सचेतना र सुविधाजनक निदान सेवामा केन्द्रित छ।"
            )}
          </p>

          <div className="premium-intro-features">
            {features.map(({ icon: Icon, en, ne, to }) => (
              <Link
                to={to}
                key={en}
                className="premium-intro-feature"
              >
                <div className="premium-intro-icon">
                  <Icon size={21} />
                </div>

                <strong>{t(en, ne)}</strong>

                <ArrowRight size={16} />
              </Link>
            ))}
          </div>

          <Btn to="/about">
            {t("More About Biogen", "बायोजेनबारे थप जान्नुहोस्")}
            <ArrowRight size={17} />
          </Btn>

        </div>
      </div>
    </section>
  );
}