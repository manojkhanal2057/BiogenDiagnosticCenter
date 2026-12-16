import { useState } from "react";
import {
  Quote,
  ChevronLeft,
  ChevronRight,
  UserRound,
} from "lucide-react";

import { useT } from "../../context/language.js";

const testimonials = [
  {
    id: 1,
    name: "Kapil khanal",
    role: "Laboratory Test Enquiry",
    review:
      "Clear information about laboratory tests and preparation made it easier to plan my visit.",
  },
  {
    id: 2,
    name: "Dipak Acharya",
    role: "Home Collection Enquiry",
    review:
      "The home sample collection option is convenient for people who find it difficult to visit a laboratory.",
  },
  {
    id: 3,
    name: "Lokmani Sharma",
    role: "Health Package Enquiry",
    review:
      "Having information about different health checkup options helped me understand what to discuss with my healthcare professional.",
  },
  {
    id: 4,
    name: "Manu Dangaura",
    role: "Appointment Enquiry",
    review:
      "A simple appointment request process makes planning a laboratory visit more convenient.",
  },
  {
    id: 5,
    name: "Sita Gautam",
    role: "Patient Support",
    review:
      "Helpful communication and clear instructions are important when arranging diagnostic tests.",
  },
];

export function HomeTestimonials() {
  const t = useT();
  const [index, setIndex] = useState(0);

  const visibleTestimonials = Array.from(
    { length: 3 },
    (_, i) => testimonials[(index + i) % testimonials.length]
  );

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setIndex(
      (prev) =>
        (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="section home-testimonials">
      <div className="container">

        {/* Section Heading */}

        <div className="testimonial-heading">

          <div>
            <div className="eyebrow">
              <span />
              {t("Patient Experiences", "बिरामीका अनुभवहरू")}
            </div>

            <h2>
              {t(
                "Patient Testimonials",
                "बिरामीका प्रतिक्रियाहरू"
              )}
            </h2>

           
          </div>

          <div className="testimonial-controls">

            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={prevSlide}
            >
              <ChevronLeft size={21} />
            </button>

            <button
              type="button"
              aria-label="Next testimonial"
              onClick={nextSlide}
            >
              <ChevronRight size={21} />
            </button>

          </div>
        </div>

        {/* Testimonial Cards */}

        <div
          className="testimonial-grid"
          aria-live="polite"
        >

          {visibleTestimonials.map((item) => (
            <article
              className="testimonial-card"
              key={item.id}
            >

              <div className="testimonial-card-top">
                <Quote size={32} />

                
              </div>

              <p className="testimonial-review">
                “{item.review}”
              </p>

              <div className="testimonial-person">

                <div className="testimonial-avatar">
                  <UserRound size={25} />
                </div>

                <div>
                  <h3>{item.name}</h3>
                  <span>{item.role}</span>
                </div>

              </div>
            </article>
          ))}

        </div>

        {/* Slider Dots */}

        <div className="testimonial-dots">

          {testimonials.map((item, i) => (
            <button
              type="button"
              key={item.id}
              aria-label={`Testimonial ${i + 1}`}
              aria-current={index === i ? "true" : undefined}
              className={index === i ? "active" : ""}
              onClick={() => setIndex(i)}
            />
          ))}

        </div>
      </div>
    </section>
  );
}