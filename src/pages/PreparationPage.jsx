import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Phone,
  ClipboardList,
  Info,
} from "lucide-react";

import { Page } from "../components/common/Page.jsx";
import { Photo } from "../components/common/Photo.jsx";
import { useT } from "../context/language.js";
import { site } from "../data.js";

const preparationGuides = [
  {
    title: "Blood Test Preparation",
    titleNe: "रगत परीक्षण तयारी",
    image: "collection",
    points: [
      ["Confirm your requested blood test.", "आवश्यक रगत परीक्षण पुष्टि गर्नुहोस्।"],
      ["Ask about test-specific preparation.", "परीक्षणअनुसार तयारीबारे बुझ्नुहोस्।"],
      ["Confirm appointment requirements.", "भेटका आवश्यकताहरू पुष्टि गर्नुहोस्।"],
    ],
  },
  {
    title: "Urine Sample Collection",
    titleNe: "पिसाब नमुना संकलन",
    image: "sample",
    points: [
      ["Confirm the required sample type.", "आवश्यक नमुनाको प्रकार पुष्टि गर्नुहोस्।"],
      ["Ask about collection instructions.", "संकलन विधिबारे बुझ्नुहोस्।"],
      ["Confirm sample submission arrangements.", "नमुना बुझाउने व्यवस्था पुष्टि गर्नुहोस्।"],
    ],
  },
  {
    title: "Fasting Guidelines",
    titleNe: "उपवाससम्बन्धी निर्देशन",
    image: "health",
    points: [
      ["Ask whether your test requires fasting.", "उपवास आवश्यक छ कि छैन बुझ्नुहोस्।"],
      ["Confirm preparation with your clinician.", "स्वास्थ्यकर्मीसँग तयारी पुष्टि गर्नुहोस्।"],
      ["Follow your individual instructions.", "आफूलाई दिइएको निर्देशन पालना गर्नुहोस्।"],
    ],
  },
  {
    title: "Medication Guidelines",
    titleNe: "औषधिसम्बन्धी निर्देशन",
    image: "lab-portrait",
    points: [
      ["Discuss your current medications.", "हाल सेवन गरिरहेका औषधिबारे छलफल गर्नुहोस्।"],
      ["Ask about test-specific requirements.", "परीक्षणका विशेष आवश्यकताबारे बुझ्नुहोस्।"],
      ["Do not change medication without clinical guidance.", "चिकित्सकीय निर्देशनबिना औषधि परिवर्तन नगर्नुहोस्।"],
    ],
  },
  {
    title: "Home Sample Collection",
    titleNe: "घरमै नमुना संकलन",
    image: "home",
    points: [
      ["Confirm your collection address.", "संकलन ठेगाना पुष्टि गर्नुहोस्।"],
      ["Discuss your preferred appointment.", "उपयुक्त समयबारे छलफल गर्नुहोस्।"],
      ["Confirm collection requirements.", "संकलनका आवश्यकताहरू पुष्टि गर्नुहोस्।"],
    ],
  },
  {
    title: "Before Your Laboratory Visit",
    titleNe: "प्रयोगशाला आउनुअघि",
    image: "lab-corridor",
    points: [
      ["Confirm laboratory availability.", "प्रयोगशाला उपलब्धता पुष्टि गर्नुहोस्।"],
      ["Bring the requested documents.", "अनुरोध गरिएका कागजात ल्याउनुहोस्।"],
      ["Confirm any preparation instructions.", "तयारीसम्बन्धी निर्देशन पुष्टि गर्नुहोस्।"],
    ],
  },
];

export function PreparationPage() {
  const t = useT();

  return (
    <Page
      title={t("Test Preparation Guide", "परीक्षण तयारी मार्गदर्शन")}
      subtitle={t(
        "Helpful information to prepare for your laboratory visit.",
        "प्रयोगशाला आउनुअघि आवश्यक उपयोगी जानकारी।"
      )}
    >
      {/* Introduction */}
      <div className="prep-intro">
        <div className="prep-intro-content">
          <h2>
            {t(
              "Prepare for your laboratory visit",
              "प्रयोगशाला भेटका लागि तयारी गर्नुहोस्"
            )}
          </h2>

          <p>
            {t(
              "Preparation requirements may differ depending on the requested laboratory test. Contact our center to confirm the appropriate instructions before your appointment.",
              "परीक्षणअनुसार तयारीका आवश्यकताहरू फरक हुन सक्छन्। भेटअघि आवश्यक निर्देशन पुष्टि गर्न केन्द्रमा सम्पर्क गर्नुहोस्।"
            )}
          </p>

          <Link to="/contact" className="btn btn-primary">
            {t("Contact Our Center", "केन्द्रमा सम्पर्क गर्नुहोस्")}
            <ArrowRight size={17} />
          </Link>
        </div>

        <Photo
          name="lab-research"
          alt="Illustrative laboratory professional"
        />
      </div>

      {/* Preparation Cards */}
      <div className="prep-heading">
        <h2>{t("Preparation Guidelines", "तयारीसम्बन्धी मार्गदर्शन")}</h2>
        <p>
          {t(
            "General guidance to discuss with your laboratory or clinician.",
            "प्रयोगशाला वा स्वास्थ्यकर्मीसँग छलफल गर्न सामान्य जानकारी।"
          )}
        </p>
      </div>

      <div className="prep-notice">
        <Info size={19} />
        {t(
          "Sample content for website presentation. Confirm all test-specific preparation instructions with Biogen.",
          "वेबसाइट प्रस्तुतिका लागि नमुना सामग्री। परीक्षणअनुसारका निर्देशन बायोजेनसँग पुष्टि गर्नुहोस्।"
        )}
      </div>

      <div className="prep-grid">
        {preparationGuides.map((guide) => (
          <article className="prep-card" key={guide.title}>
            <Photo
              name={guide.image}
              alt="Illustrative healthcare photograph"
            />

            <div className="prep-card-body">
              <h3>{t(guide.title, guide.titleNe)}</h3>

              <ul>
                {guide.points.map(([en, ne]) => (
                  <li key={en}>
                    <CheckCircle2 size={17} />
                    <span>{t(en, ne)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {/* Checklist & Support */}
      <div className="prep-bottom-grid">
        <div className="prep-checklist">
          <ClipboardList size={30} />

          <h2>
            {t("Before Your Appointment", "भेटअघि गर्नुपर्ने तयारी")}
          </h2>

          {[
            ["Confirm your requested test.", "आवश्यक परीक्षण पुष्टि गर्नुहोस्।"],
            ["Confirm your appointment date and time.", "भेटको मिति र समय पुष्टि गर्नुहोस्।"],
            ["Bring the requested documents.", "आवश्यक कागजात ल्याउनुहोस्।"],
            ["Ask about preparation requirements.", "तयारीका आवश्यकताबारे बुझ्नुहोस्।"],
          ].map(([en, ne]) => (
            <div className="prep-check-item" key={en}>
              <CheckCircle2 size={19} />
              <span>{t(en, ne)}</span>
            </div>
          ))}
        </div>

        <div className="prep-assistance">
          <Phone size={30} />

          <h2>{t("Need Assistance?", "सहायता चाहिन्छ?")}</h2>

          <p>
            {t(
              "Contact our center to discuss your laboratory test and preparation requirements.",
              "प्रयोगशाला परीक्षण र आवश्यक तयारीबारे बुझ्न सम्पर्क गर्नुहोस्।"
            )}
          </p>

          <a className="prep-phone" href={"tel:" + site.tel}>
            {site.phone}
          </a>

          <Link to="/book" className="btn btn-white">
            {t("Book a Lab Test", "परीक्षण बुक गर्नुहोस्")}
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </Page>
  );
}