// import React, { useEffect } from "react";
// import { Link } from "react-router-dom";
// import ScrollExpandMedia from "./ScrollExpandMedia";

// const Hero = () => {
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   return (
//     <div className="min-h-screen">
//       <ScrollExpandMedia
//         mediaType="image"
//         mediaSrc="/hero-img.jpeg"
//         bgImageSrc="/hero-img.jpeg"
//         title="EventSphere Expos"
//         date="2026 Edition"
//         scrollToExpand="Scroll to Explore"
//         textBlend={false}
//       >
//         <div className="max-w-3xl mx-auto text-center space-y-6">
//           <h1 className="text-4xl md:text-5xl font-bold leading-tight">
//             Discover &amp; Manage Large Scale Expos Seamlessly
//           </h1>
//           <p className="text-base md:text-lg text-muted-foreground">
//             EventSphere connects organizers, exhibitors, and attendees in one
//             unified platform. Explore upcoming expos, reserve booths on
//             interactive floor plans, and never miss a session.
//           </p>
//           <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
//             <Link
//               to="/registerExhibitor"
//               className="btn btn-primary px-6"
//             >
//               Register Your Company
//             </Link>
//           </div>
//         </div>
//       </ScrollExpandMedia>
//     </div>
//   );
// };

// export default Hero;

// import React, { useEffect } from "react";
// import { Link } from "react-router-dom";
// import ScrollExpandMedia from "./ScrollExpandMedia";

// const Hero = () => {
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   return (
//     <div className="min-h-screen">
//       <ScrollExpandMedia
//         mediaType="image"
//         mediaSrc="/hero-img.jpeg"
//         bgImageSrc="/hero-img.jpeg"
//         title="EventSphere Expos"
//         date="2026 Edition"
//         scrollToExpand="Scroll to Explore"
//         textBlend={false}
//       >
//         <div className="max-w-3xl mx-auto text-center space-y-6">
//           <h1 className="text-4xl md:text-5xl font-bold leading-tight">
//             Discover &amp; Manage Large Scale Expos Seamlessly
//           </h1>
//           <p className="text-base md:text-lg text-muted-foreground">
//             EventSphere connects organizers, exhibitors, and attendees in one
//             unified platform. Explore upcoming expos, reserve booths on
//             interactive floor plans, and never miss a session.
//           </p>
//           <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
//             <Link
//               to="/registerExhibitor"
//               className="btn btn-primary px-6"
//             >
//               Register Your Company
//             </Link>
//           </div>
//         </div>
//       </ScrollExpandMedia>
//     </div>
//   );
// };

// export default Hero;
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden py-24 md:py-32 bg-zinc-50 dark:bg-[#191919]">
      {/* Subtle Background Grid & Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] dark:bg-[radial-gradient(#2e2e2c_1px,transparent_1px)] [background-size:24px_24px] opacity-60" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[340px] w-[540px] rounded-full bg-[#6b1d2f]/10 dark:bg-[#d97757]/10 blur-3xl" />

      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center max-w-4xl space-y-6">
        {/* Top Pill Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-[#323230] bg-white/80 dark:bg-[#222221]/80 backdrop-blur-md px-4 py-1.5 text-xs font-medium text-zinc-700 dark:text-[#ecebe4] shadow-sm">
          <Sparkles className="h-3.5 w-3.5 text-[#6b1d2f] dark:text-[#d97757]" />
          <span>All-in-One Expo & Event Management Platform</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-900 dark:text-[#ecebe4] leading-[1.12]">
          Discover & Manage Large Scale{" "}
          <span className="bg-gradient-to-r from-[#6b1d2f] via-zinc-800 to-zinc-600 dark:from-[#d97757] dark:via-[#ecebe4] dark:to-zinc-400 bg-clip-text text-transparent">
            Expos Seamlessly
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-600 dark:text-[#9e9d96] leading-relaxed">
          EventSphere connects organizers, exhibitors, and attendees in one
          unified platform. Explore upcoming expos, reserve booths on
          interactive floor plans, and never miss a session.
        </p>

        {/* Modern CTA Buttons */}
        <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          {/* Primary Button */}
          <Link
            to="/registerExhibitor"
            className="group relative inline-flex items-center justify-center gap-2.5 rounded-full bg-zinc-900 dark:bg-[#ecebe4] px-7 py-3.5 text-sm font-semibold text-white dark:text-zinc-950 shadow-[0_8px_24px_rgba(0,0,0,0.16)] dark:shadow-[0_8px_24px_rgba(255,255,255,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6b1d2f] dark:hover:bg-[#d97757] dark:hover:text-zinc-950"
          >
            <span>Register Your Company</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          {/* Secondary Glass Button */}
          <Link
            to="/registerAttendee"
            className="inline-flex items-center justify-center rounded-full border border-zinc-300 dark:border-[#343432] bg-white/80 dark:bg-[#222221]/80 backdrop-blur-md px-7 py-3.5 text-sm font-semibold text-zinc-800 dark:text-[#ecebe4] transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-500 dark:hover:border-zinc-400 hover:bg-white dark:hover:bg-[#282826]"
          >
            Join as Attendee
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
