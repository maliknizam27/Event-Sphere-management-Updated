// import React from 'react'
// import Hero from '../blocks/Hero'
// import Events from './Events'
// import About from './About'
// import HowItWorks from './HowItWork'
// import Testimonials from './Testimonials'
// import CtaSection from './CtaSection'

// const LandingScreen = () => {
//   return (
//     <>
//       <Hero />
//       <About />
//       <Events />
//       <HowItWorks />
//       <CtaSection />
//       <Testimonials />
//     </>
//   )
// }

// export default LandingScreen

import React from "react";
import Hero from "../blocks/Hero";
import Events from "./Events";
import About from "./About";
import HowItWorks from "./HowItWork";
import Testimonials from "./Testimonials";
import CtaSection from "./CtaSection";

const LandingScreen = () => {
  return (
    <main className="min-h-screen bg-[#f4fbf8] dark:bg-[#040E0C] text-slate-900 dark:text-white transition-colors duration-300">
      <Hero />
      <About />
      <Events />
      <HowItWorks />
      <CtaSection />
      <Testimonials />
    </main>
  );
};

export default LandingScreen;
