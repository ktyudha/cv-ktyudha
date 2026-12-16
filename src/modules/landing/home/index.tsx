import { FunctionComponent } from "react";
import HeroSection from "../sections/HeroSection";
import ExperienceSection from "../sections/ExperienceSection";
import PortofolioSection from "../sections/PortfolioSection";
import SkillsSection from "../sections/SkillsSection";
import AchievementSection from "../sections/AchievementSection";
// import CounterSection from "../sections/CounterSection";
// import CategorySection from "../sections/CategorySection";
// import VideoSection from "../sections/VideoSection";
// import ServiceSection from "../sections/ServiceSection";
// import CourseSection from "../sections/CourseSection";
// import TestimoniSection from "../sections/TestimoniSection";
// import SubscribeSection from "../sections/SubscribeSection";
import ContactSection from "../sections/ContactSection";
import FooterSection from "../sections/FooterSection";

const LandingHome: FunctionComponent = () => {
  return (
    <>
      <HeroSection />
      <ExperienceSection />
      <AchievementSection />
      <PortofolioSection />
      <SkillsSection />
      {/* <CounterSection /> */}
      {/* <ServiceSection /> */}
      {/* <AboutSection /> */}
      {/* <VideoSection /> */}
      {/* <CategorySection /> */}
      {/* <CourseSection /> */}
      {/* <TestimoniSection /> */}
      {/* <SubscribeSection /> */}

      <ContactSection />
      <FooterSection />
    </>
  );
};

export default LandingHome;
