import { Hero } from "../components/home/Hero.jsx";
import { Quick } from "../components/home/QuickLinks.jsx";
import { HomeCollectionBlock } from "../components/home/HomeCollectionBlock.jsx";
import { HomeIntroduction } from "../components/home/HomeIntroduction.jsx";
import { HomeServices } from "../components/home/HomeServices.jsx";
import { HomeTests } from "../components/home/HomeTests.jsx";
import { HomePackages } from "../components/home/HomePackages.jsx";
import { HomeValues } from "../components/home/HomeValues.jsx";
import { HomeTeam } from "../components/home/HomeTeam.jsx";
import { HomeGallery } from "../components/home/HomeGallery.jsx";
import { HomeArticles } from "../components/home/HomeArticles.jsx";
import { HomeJourney } from "../components/home/HomeJourney.jsx";
import { HomeVisit } from "../components/home/HomeVisit.jsx";
import { CTA } from "../components/common/CTA.jsx";
import { HomeTestimonials } from "../components/home/HomeTestimonials.jsx";
export function Home() {
  return <>
    <Hero />
    <Quick />
    <HomeIntroduction />
    <HomeServices />
    <HomeTests />
    <HomePackages />
    <HomeCollectionBlock />
    <HomeValues />
    <HomeTeam />
    <HomeGallery />
    <HomeArticles />
    <HomeTestimonials />
    <HomeJourney />

    <HomeVisit />
    <CTA />
  </>;
}
