import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ArrowUpRight, MapPin, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useT } from "../../context/language.js";
import { Btn } from "../common/Button.jsx";
import { Photo } from "../common/Photo.jsx";
const heroSlides = [{
  en: 'Better health begins with the right diagnosis.',
  ne: 'सही निदानबाट स्वस्थ जीवनको सुरुवात।',
  desc: 'Explore laboratory testing, health checkup enquiries and convenient sample collection.',
  descNe: 'प्रयोगशाला परीक्षण, स्वास्थ्य परीक्षण तथा सुविधाजनक नमुना संकलनबारे बुझ्नुहोस्।',
  image: 'lab-research',
  to: '/book',
  cta: 'Book a lab test',
  ctaNe: 'परीक्षण बुक गर्नुहोस्'
}, {
  en: 'Make preventive health a priority.',
  ne: 'निवारक स्वास्थ्यलाई प्राथमिकता दिनुहोस्।',
  desc: 'Explore proposed health checkup options and enquire about availability.',
  descNe: 'स्वास्थ्य परीक्षण विकल्प र उपलब्धताबारे बुझ्नुहोस्।',
  image: 'lab-portrait',
  to: '/packages',
  cta: 'Explore packages',
  ctaNe: 'प्याकेज हेर्नुहोस्'
}, {
  en: 'Sample collection, closer to home.',
  ne: 'घरमै नमुना संकलन सेवा।',
  desc: 'Ask Biogen about home collection coverage and scheduling.',
  descNe: 'घरमै नमुना संकलनको क्षेत्र र समयबारे बुझ्नुहोस्।',
  image: 'collection',
  to: '/home-collection',
  cta: 'Request collection',
  ctaNe: 'संकलन अनुरोध'
}];
export function Hero() {
  const t = useT(),
    navigate = useNavigate(),
    reduce = useReducedMotion();
  const [idx, setIdx] = useState(0),
    [q, setQ] = useState('');
  const s = heroSlides[idx];
useEffect(() => {
  const timer = setInterval(() => {
    setIdx((prev) => (prev + 1) % heroSlides.length);
  }, 5500);

  return () => clearInterval(timer);
}, []);
useEffect(() => {
  if (reduce) return;

  const animations = Array.from(
    document.querySelectorAll(".hero-copy, .hero-media")
  ).map((element) =>
    element.animate(
      [{ opacity: 0.5 }, { opacity: 1 }],
      {
        duration: 1000,
        easing: "ease-in-out",
      }
    )
  );

  return () => animations.forEach((animation) => animation.cancel());
}, [idx, reduce]);
  return <section className="hero">
    <div className="container hero-shell"><div className="hero-grid">
        <motion.div className="hero-copy" initial={reduce ? false : {
          opacity: 0,
          y: 15
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: reduce ? 0 : .8,
          ease: 'easeInOut'
        }}>
          <div className="hero-brandline"><span /> {t('Biogen Diagnostic Center', 'बायोजेन डायग्नोस्टिक सेन्टर')}</div>
          <h1>{t(s.en, s.ne)}</h1>
          <p>{t(s.desc, s.descNe)}</p>
          <div className="button-row">
            <Btn to={s.to}>
              {t(s.cta, s.ctaNe)}
              <ArrowRight size={18} />
            </Btn>
            <Btn to="/packages" secondary>{t('Health packages', 'स्वास्थ्य प्याकेज')}</Btn>
          </div>
          <div className="hero-controls">
            <div className="slider-controls">
              <button aria-label="Previous slide" onClick={() => setIdx(prev => (prev - 1 + heroSlides.length) % heroSlides.length)}>
                <ChevronLeft size={18} />
              </button>
              {heroSlides.map((_, i) => <button key={i} className={'dot ' + (i === idx ? 'active' : '')} aria-label={'Slide ' + (i + 1)} aria-current={idx === i} onClick={() => setIdx(i)} />)}
              <button aria-label="Next slide" onClick={() => setIdx(prev => (prev + 1) % heroSlides.length)}>
                <ChevronRight size={18} />
              </button>
            </div>
            <span className="hero-location">
              <MapPin size={15} />
              {t('Budhanilkantha, Kathmandu', 'बुढानीलकण्ठ, काठमाडौं')}
            </span>
          </div>
        </motion.div>
        <motion.div className="hero-media" initial={reduce ? false : {
          opacity: .5
        }} animate={{
          opacity: 1
        }} transition={{
          duration: reduce ? 0 : .8,
          ease: "easeInOut"
        }}>
          <Photo name={s.image} eager alt="Illustrative laboratory healthcare photograph" />
          <span className="hero-photo-caption">{t('Illustrative photography', 'नमुना तस्बिर')}</span>
        </motion.div>
      </div>
<div className="hero-find">
        <div className="hero-find-label">
          <span className="icon-tile">
            <Search size={24} />
          </span>
          <div>
            <strong>{t('Find a laboratory test', 'प्रयोगशाला परीक्षण खोज्नुहोस्')}</strong>
            <small>{t('Search by test name', 'परीक्षणको नामबाट खोज्नुहोस्')}</small>
          </div>
        </div>
        <form className="hero-search" onSubmit={e => {
          e.preventDefault();
          navigate('/tests?q=' + encodeURIComponent(q));
        }}>
          <Search size={20} />
          <input aria-label={t('Search lab tests', 'परीक्षण खोज्नुहोस्')} placeholder={t('e.g. HbA1c, CBC, thyroid…', 'जस्तै एचबीए१सी, सीबीसी…')} value={q} onChange={e => setQ(e.target.value)} />
          <button type="submit">
            {t('Search tests', 'परीक्षण खोज्नुहोस्')}
            <ArrowRight size={16} />
          </button>
        </form>
        <Link to="/tests" className="textlink hero-all">
          {t('Browse all tests', 'सबै परीक्षण')}
          <ArrowUpRight size={16} />
        </Link>
      </div></div>
  </section>;
}
