import {
  ArrowRight,
  HeartPulse,
  ShieldCheck,
  ClipboardList,
  Target,
  Eye,
  FlaskConical,
  Microscope,
  FileText,
  CalendarDays,
  MapPin,
  Phone,
} from "lucide-react";

import { gallery } from "../extendedData.js";
import { useT } from "../context/language.js";
import { allVisible } from "../utils/catalog.js";
import { site } from "../data.js";

import { Btn } from "../components/common/Button.jsx";
import { Heading } from "../components/common/Heading.jsx";
import { Photo } from "../components/common/Photo.jsx";
import { Quick } from "../components/home/QuickLinks.jsx";
import { Page } from "../components/common/Page.jsx";
import { DemoNotice } from "../components/common/DemoNotice.jsx";
import { TeamGrid } from "../components/team/TeamGrid.jsx";
import { TeamPage } from "./TeamPage.jsx";

export function About({ kind = "about" }) {
  const t = useT();

  if (kind === "team") return <TeamPage />;

  const laboratory = kind === "laboratory";

  const principles = [
    {
      icon: Target,
      title: t("Our Mission", "हाम्रो ध्येय"),
      desc: t(
        "To support accessible diagnostic services through patient-focused communication, coordinated testing enquiries and responsible laboratory practices.",
        "बिरामी केन्द्रित सूचना, परीक्षण समन्वय र जिम्मेवार प्रयोगशाला अभ्यासमार्फत पहुँचयोग्य निदान सेवामा सहयोग गर्ने।"
      ),
    },
    {
      icon: Eye,
      title: t("Our Vision", "हाम्रो दूरदृष्टि"),
      desc: t(
        "To develop a patient-focused diagnostic center that emphasizes quality, healthcare awareness and continuous improvement.",
        "गुणस्तर, स्वास्थ्य सचेतना र निरन्तर सुधारलाई प्राथमिकता दिने बिरामी केन्द्रित निदान केन्द्र विकास गर्ने।"
      ),
    },
    {
      icon: ClipboardList,
      title: t("Our Objectives", "हाम्रा उद्देश्यहरू"),
      desc: t(
        "To encourage preventive health awareness, simplify diagnostic enquiries and improve coordination of patient services.",
        "निवारक स्वास्थ्य सचेतना प्रवर्द्धन, परीक्षण जानकारी सहज बनाउने र बिरामी सेवा समन्वय सुधार गर्ने।"
      ),
    },
  ];

  const values = [
    {
      icon: HeartPulse,
      title: t("Patient-Centered Care", "बिरामी केन्द्रित सेवा"),
      desc: t(
        "Prioritizing clear communication and individual patient requirements.",
        "स्पष्ट संवाद र बिरामीको व्यक्तिगत आवश्यकतालाई प्राथमिकता दिने।"
      ),
    },
    {
      icon: ShieldCheck,
      title: t("Quality-Focused Approach", "गुणस्तर केन्द्रित दृष्टिकोण"),
      desc: t(
        "Emphasizing responsible laboratory practices and documented processes.",
        "जिम्मेवार प्रयोगशाला अभ्यास र व्यवस्थित प्रक्रियामा जोड दिने।"
      ),
    },
    {
      icon: FlaskConical,
      title: t("Diagnostic Services", "निदान सेवाहरू"),
      desc: t(
        "Supporting enquiries about laboratory testing and health assessments.",
        "प्रयोगशाला परीक्षण र स्वास्थ्य मूल्याङ्कनसम्बन्धी जानकारीमा सहयोग गर्ने।"
      ),
    },
    {
      icon: CalendarDays,
      title: t("Convenient Access", "सहज पहुँच"),
      desc: t(
        "Helping patients coordinate appointments and sample collection requirements.",
        "बिरामीलाई भेटको समय र नमुना संकलन आवश्यकतामा सहयोग गर्ने।"
      ),
    },
  ];

  const workflow = [
    {
      icon: ClipboardList,
      title: t("Test Enquiry", "परीक्षण जानकारी"),
      desc: t(
        "Confirm the requested test and preparation requirements.",
        "आवश्यक परीक्षण र तयारी पुष्टि गर्नुहोस्।"
      ),
    },
    {
      icon: FlaskConical,
      title: t("Sample Collection", "नमुना संकलन"),
      desc: t(
        "Coordinate the appropriate sample collection method.",
        "उपयुक्त नमुना संकलन विधि समन्वय गर्नुहोस्।"
      ),
    },
    {
      icon: Microscope,
      title: t("Laboratory Processing", "प्रयोगशाला प्रक्रिया"),
      desc: t(
        "Sample processing according to the relevant laboratory workflow.",
        "सम्बन्धित प्रयोगशाला प्रक्रियाअनुसार नमुना परीक्षण।"
      ),
    },
    {
      icon: FileText,
      title: t("Report Assistance", "रिपोर्ट सहायता"),
      desc: t(
        "Contact the center for report availability and guidance.",
        "रिपोर्ट उपलब्धता र मार्गदर्शनका लागि सम्पर्क गर्नुहोस्।"
      ),
    },
  ];

  return (
    <Page
      title={
        laboratory
          ? t("Our Laboratory", "हाम्रो प्रयोगशाला")
          : t("About Biogen", "बायोजेन परिचय")
      }
      subtitle={
        laboratory
          ? t(
              "Explore laboratory services, facilities and diagnostic workflows.",
              "प्रयोगशाला सेवा, सुविधा र निदान प्रक्रिया हेर्नुहोस्।"
            )
          : t(
              "Learn more about Biogen Diagnostic Center.",
              "बायोजेन डायग्नोस्टिक सेन्टरबारे थप जान्नुहोस्।"
            )
      }
    >
      {/* Introduction */}

      <div className="about-premium-intro">

        <div className="about-premium-visual">
          <div className="about-premium-main-photo">
            <Photo
              name={laboratory ? "equipment" : "lab-corridor"}
              alt="Illustrative laboratory photograph"
            />

            <span className="about-photo-note">
              {t("Illustrative photography", "नमुना तस्बिर")}
            </span>
          </div>

          <div className="about-premium-small-photo">
            <Photo
              name={laboratory ? "work" : "lab-research"}
              alt="Illustrative laboratory professional"
            />
          </div>

          <div className="about-image-accent" />
        </div>

        <div className="about-premium-copy">

          <div className="eyebrow">
            <span />
            {laboratory
              ? t("Our Laboratory", "हाम्रो प्रयोगशाला")
              : t("Who We Are", "हाम्रो परिचय")}
          </div>

          <h2>
            {laboratory
              ? t(
                  "Laboratory Services & Facilities",
                  "प्रयोगशाला सेवा तथा सुविधा"
                )
              : t(
                  "Biogen Diagnostic Center",
                  "बायोजेन डायग्नोस्टिक सेन्टर"
                )}
          </h2>

          <p>
            {laboratory
              ? t(
                  "Explore diagnostic testing disciplines, sample collection workflows and laboratory facilities. Patients can contact Biogen to confirm the availability of specific tests and equipment.",
                  "निदान परीक्षण, नमुना संकलन प्रक्रिया र प्रयोगशाला सुविधाबारे जानकारी लिनुहोस्। उपलब्ध परीक्षण तथा उपकरण पुष्टि गर्न बायोजेनलाई सम्पर्क गर्नुहोस्।"
                )
              : t(
                  "Biogen Diagnostic Center is located in Hattigauda, Budhanilkantha, Kathmandu. The center focuses on diagnostic service enquiries, preventive health awareness and patient support.",
                  "बायोजेन डायग्नोस्टिक सेन्टर हात्तीगौडा, बुढानीलकण्ठ, काठमाडौंमा अवस्थित छ। केन्द्र निदान सेवा, निवारक स्वास्थ्य सचेतना र बिरामी सहायतामा केन्द्रित छ।"
                )}
          </p>

          <p>
            {t(
              "Patients can explore laboratory tests, health checkup packages and home sample collection options through our website and contact the center for confirmation.",
              "बिरामीले वेबसाइटमार्फत परीक्षण, स्वास्थ्य प्याकेज र घरमै नमुना संकलनका विकल्प हेर्न तथा पुष्टि गर्न केन्द्रमा सम्पर्क गर्न सक्छन्।"
            )}
          </p>

          <div className="about-location">

            <div className="about-location-icon">
              <MapPin size={23} />
            </div>

            <div>
              <strong>{t("Our Location", "हाम्रो स्थान")}</strong>
              <p>{t(site.address, site.addressNe)}</p>
            </div>
          </div>

          <div className="about-action-buttons">

            <Btn to="/contact">
              {t("Contact Biogen", "बायोजेनलाई सम्पर्क")}
              <ArrowRight size={17} />
            </Btn>

            <Btn to="/services" secondary>
              {t("Explore Services", "सेवाहरू हेर्नुहोस्")}
            </Btn>

          </div>
        </div>
      </div>

      {/* Mission, Vision & Objectives */}

      {!laboratory && (
        <section className="about-principles-section">

          <Heading
            title={t(
              "Mission, Vision & Objectives",
              "ध्येय, दूरदृष्टि तथा उद्देश्य"
            )}
          />

          <DemoNotice>
            {t(
              "Proposed mission, vision and objectives for presentation. Subject to management approval.",
              "प्रस्तुतिका लागि प्रस्तावित ध्येय, दूरदृष्टि र उद्देश्य। व्यवस्थापनबाट स्वीकृत हुन बाँकी।"
            )}
          </DemoNotice>

          <div className="about-principles-grid">
            {principles.map(({ icon: Icon, title, desc }) => (
              <article
                className="about-principle-card"
                key={title}
              >
                <div className="about-card-icon">
                  <Icon size={27} />
                </div>

                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Patient Care / Laboratory Workflow */}

      <section className="about-approach-section">

        <Heading
          title={
            laboratory
              ? t("Laboratory Workflow", "प्रयोगशाला प्रक्रिया")
              : t("Our Approach to Patient Care", "बिरामी सेवाप्रतिको दृष्टिकोण")
          }
          desc={t(
            "A proposed approach focused on communication and coordinated patient support.",
            "संवाद र व्यवस्थित बिरामी सहायतामा केन्द्रित प्रस्तावित दृष्टिकोण।"
          )}
        />

        <div className="about-approach-grid">
          {(laboratory ? workflow : values).map(
            ({ icon: Icon, title, desc }) => (
              <article
                className="about-approach-card"
                key={title}
              >
                <div className="about-card-icon">
                  <Icon size={25} />
                </div>

                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            )
          )}
        </div>
      </section>

      {/* Team */}

      {!laboratory && (
        <section className="spaced">

          <Heading
            title={t("Our Proposed Team", "प्रस्तावित टोली")}
            to="/team"
            action={t("Meet Our Team", "टोली हेर्नुहोस्")}
          />

          <TeamGrid limit={3} />

        </section>
      )}

      {/* Laboratory Gallery */}

      <section className="spaced">

        <Heading
          title={t(
            "Laboratory & Facilities",
            "प्रयोगशाला तथा सुविधाहरू"
          )}
          to="/gallery"
          action={t("View Gallery", "ग्यालरी हेर्नुहोस्")}
        />

        <DemoNotice>
          {t(
            "Illustrative laboratory photographs. Actual facility photographs are awaiting approval.",
            "प्रयोगशालाका नमुना तस्बिरहरू। वास्तविक तस्बिरहरू स्वीकृत हुन बाँकी।"
          )}
        </DemoNotice>

        <div className="about-premium-gallery">

          {allVisible(gallery)
            .filter((x) =>
              ["laboratory", "equipment"].includes(x.category)
            )
            .slice(0, 3)
            .map((x) => (
              <div className="about-gallery-item" key={x.id}>
                <Photo name={x.image} alt={t(x.en, x.ne)} />

                <span>{t(x.en, x.ne)}</span>
              </div>
            ))}

        </div>
      </section>

      {/* Patient Services */}

      <section className="spaced about-service-section">

        <Heading
          title={t("Explore Patient Services", "बिरामी सेवाहरू")}
        />

        <Quick />

      </section>

      {/* Contact CTA */}

      <section className="about-contact-cta">

        <div>
          <h2>
            {t(
              "Let Us Assist You",
              "हामी तपाईंलाई सहयोग गर्न तयार छौँ"
            )}
          </h2>

          <p>
            {t(
              "Contact Biogen for laboratory tests, health packages and appointment enquiries.",
              "प्रयोगशाला परीक्षण, स्वास्थ्य प्याकेज तथा भेटसम्बन्धी जानकारीका लागि सम्पर्क गर्नुहोस्।"
            )}
          </p>
        </div>

        <div className="about-cta-actions">

          <a
            href={"tel:" + site.tel}
            className="btn btn-white"
          >
            <Phone size={18} />
            {site.phone}
          </a>

          <Btn to="/book" white>
            {t("Book a Test", "परीक्षण बुक गर्नुहोस्")}
            <ArrowRight size={17} />
          </Btn>

        </div>
      </section>
    </Page>
  );
}