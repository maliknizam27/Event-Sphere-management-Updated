// // import React, { useEffect } from "react";
// // import { Link } from "react-router-dom";
// // import ScrollExpandMedia from "./ScrollExpandMedia";

// // const Hero = () => {
// //   useEffect(() => {
// //     window.scrollTo(0, 0);
// //   }, []);

// //   return (
// //     <div className="min-h-screen">
// //       <ScrollExpandMedia
// //         mediaType="image"
// //         mediaSrc="/hero-img.jpeg"
// //         bgImageSrc="/hero-img.jpeg"
// //         title="EventSphere Expos"
// //         date="2026 Edition"
// //         scrollToExpand="Scroll to Explore"
// //         textBlend={false}
// //       >
// //         <div className="max-w-3xl mx-auto text-center space-y-6">
// //           <h1 className="text-4xl md:text-5xl font-bold leading-tight">
// //             Discover &amp; Manage Large Scale Expos Seamlessly
// //           </h1>
// //           <p className="text-base md:text-lg text-muted-foreground">
// //             EventSphere connects organizers, exhibitors, and attendees in one
// //             unified platform. Explore upcoming expos, reserve booths on
// //             interactive floor plans, and never miss a session.
// //           </p>
// //           <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
// //             <Link
// //               to="/registerExhibitor"
// //               className="btn btn-primary px-6"
// //             >
// //               Register Your Company
// //             </Link>
// //           </div>
// //         </div>
// //       </ScrollExpandMedia>
// //     </div>
// //   );
// // };

// // export default Hero;

// // import React, { useEffect } from "react";
// // import { Link } from "react-router-dom";
// // import ScrollExpandMedia from "./ScrollExpandMedia";

// // const Hero = () => {
// //   useEffect(() => {
// //     window.scrollTo(0, 0);
// //   }, []);

// //   return (
// //     <div className="min-h-screen">
// //       <ScrollExpandMedia
// //         mediaType="image"
// //         mediaSrc="/hero-img.jpeg"
// //         bgImageSrc="/hero-img.jpeg"
// //         title="EventSphere Expos"
// //         date="2026 Edition"
// //         scrollToExpand="Scroll to Explore"
// //         textBlend={false}
// //       >
// //         <div className="max-w-3xl mx-auto text-center space-y-6">
// //           <h1 className="text-4xl md:text-5xl font-bold leading-tight">
// //             Discover &amp; Manage Large Scale Expos Seamlessly
// //           </h1>
// //           <p className="text-base md:text-lg text-muted-foreground">
// //             EventSphere connects organizers, exhibitors, and attendees in one
// //             unified platform. Explore upcoming expos, reserve booths on
// //             interactive floor plans, and never miss a session.
// //           </p>
// //           <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
// //             <Link
// //               to="/registerExhibitor"
// //               className="btn btn-primary px-6"
// //             >
// //               Register Your Company
// //             </Link>
// //           </div>
// //         </div>
// //       </ScrollExpandMedia>
// //     </div>
// //   );
// // };

// // export default Hero;
// import React from "react";
// import { Link } from "react-router-dom";
// import { ArrowRight, Sparkles } from "lucide-react";

// const Hero = () => {
//   return (
//     <section className="relative overflow-hidden py-24 md:py-32 bg-zinc-50 dark:bg-[#191919]">
//       {/* Subtle Background Grid & Glow */}
//       <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] dark:bg-[radial-gradient(#2e2e2c_1px,transparent_1px)] [background-size:24px_24px] opacity-60" />
//       <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[340px] w-[540px] rounded-full bg-[#6b1d2f]/10 dark:bg-[#d97757]/10 blur-3xl" />

//       <div className="relative z-10 container mx-auto px-4 md:px-6 text-center max-w-4xl space-y-6">
//         {/* Top Pill Badge */}
//         <div className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-[#323230] bg-white/80 dark:bg-[#222221]/80 backdrop-blur-md px-4 py-1.5 text-xs font-medium text-zinc-700 dark:text-[#ecebe4] shadow-sm">
//           <Sparkles className="h-3.5 w-3.5 text-[#6b1d2f] dark:text-[#d97757]" />
//           <span>All-in-One Expo & Event Management Platform</span>
//         </div>

//         {/* Main Heading */}
//         <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-900 dark:text-[#ecebe4] leading-[1.12]">
//           Discover & Manage Large Scale{" "}
//           <span className="bg-gradient-to-r from-[#6b1d2f] via-zinc-800 to-zinc-600 dark:from-[#d97757] dark:via-[#ecebe4] dark:to-zinc-400 bg-clip-text text-transparent">
//             Expos Seamlessly
//           </span>
//         </h1>

//         <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-600 dark:text-[#9e9d96] leading-relaxed">
//           EventSphere connects organizers, exhibitors, and attendees in one
//           unified platform. Explore upcoming expos, reserve booths on
//           interactive floor plans, and never miss a session.
//         </p>

//         <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3.5">
//           <Link
//             to="/registerExhibitor"
//             className="group relative inline-flex items-center justify-center gap-2.5 rounded-full bg-zinc-900 dark:bg-[#ecebe4] px-7 py-3.5 text-sm font-semibold text-white dark:text-zinc-950 shadow-[0_8px_24px_rgba(0,0,0,0.16)] dark:shadow-[0_8px_24px_rgba(255,255,255,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6b1d2f] dark:hover:bg-[#d97757] dark:hover:text-zinc-950"
//           >
//             <span>Register Your Company</span>
//             <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
//           </Link>

//           {/* Secondary Glass Button */}
//           <Link
//             to="/registerAttendee"
//             className="inline-flex items-center justify-center rounded-full border border-zinc-300 dark:border-[#343432] bg-white/80 dark:bg-[#222221]/80 backdrop-blur-md px-7 py-3.5 text-sm font-semibold text-zinc-800 dark:text-[#ecebe4] transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-500 dark:hover:border-zinc-400 hover:bg-white dark:hover:bg-[#282826]"
//           >
//             Join as Attendee
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

const Hero = () => {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let width = (canvas.width = section.offsetWidth);
    let height = (canvas.height = section.offsetHeight);

    const pointer = { x: width * 0.72, y: height * 0.46, active: false };
    let smoothX = pointer.x;
    let smoothY = pointer.y;

    const isMobile = () => window.innerWidth < 640;
    let spacing = isMobile() ? 22 : 26;
    let dots = [];
    let tick = 0;

    const initDots = () => {
      spacing = isMobile() ? 22 : 26;
      dots = [];
      for (let x = spacing / 2; x < width; x += spacing) {
        for (let y = spacing / 2; y < height; y += spacing) {
          dots.push({ baseX: x, baseY: y, x, y });
        }
      }
    };

    initDots();

    const handleResize = () => {
      if (!section || !canvas) return;
      width = canvas.width = section.offsetWidth;
      height = canvas.height = section.offsetHeight;
      initDots();
    };

    const updatePointer = (clientX, clientY) => {
      const rect = section.getBoundingClientRect();
      pointer.x = clientX - rect.left;
      pointer.y = clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerMove = (e) => updatePointer(e.clientX, e.clientY);
    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const render = () => {
      tick += 0.016;
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains("dark");

      const targetFocusX = pointer.active
        ? pointer.x
        : width * 0.72 + Math.cos(tick * 0.9) * 45;
      const targetFocusY = pointer.active
        ? pointer.y
        : height * 0.46 + Math.sin(tick * 1.1) * 32;

      smoothX += (targetFocusX - smoothX) * 0.14;
      smoothY += (targetFocusY - smoothY) * 0.14;

      const radius = isMobile() ? 135 : 185;

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        const dx = smoothX - dot.baseX;
        const dy = smoothY - dot.baseY;
        const dist = Math.hypot(dx, dy);

        let targetX = dot.baseX;
        let targetY = dot.baseY;
        let alpha = isDark ? 0.25 : 0.35;
        let size = 1.45;

        if (dist < radius) {
          const force = (radius - dist) / radius;
          targetX = dot.baseX - (dx / (dist || 1)) * force * 9;
          targetY = dot.baseY - (dy / (dist || 1)) * force * 9;
          alpha = (isDark ? 0.25 : 0.35) + force * 0.65;
          size = 1.45 + force * 2.1;
        }

        dot.x += (targetX - dot.x) * 0.15;
        dot.y += (targetY - dot.y) * 0.15;

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, size, 0, Math.PI * 2);

        if (isDark) {
          ctx.fillStyle =
            dist < radius
              ? `rgba(16, 185, 129, ${alpha})`
              : `rgba(110, 231, 183, ${alpha})`;
        } else {
          ctx.fillStyle =
            dist < radius
              ? `rgba(5, 150, 105, ${alpha})`
              : `rgba(6, 78, 59, ${alpha * 0.65})`;
        }
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    window.addEventListener("resize", handleResize);
    section.addEventListener("pointermove", handlePointerMove, { passive: true });
    section.addEventListener("touchstart", handleTouchMove, { passive: true });
    section.addEventListener("touchmove", handleTouchMove, { passive: true });
    section.addEventListener("pointerleave", handlePointerLeave);
    section.addEventListener("touchend", handlePointerLeave);
    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      section.removeEventListener("pointermove", handlePointerMove);
      section.removeEventListener("touchstart", handleTouchMove);
      section.removeEventListener("touchmove", handleTouchMove);
      section.removeEventListener("pointerleave", handlePointerLeave);
      section.removeEventListener("touchend", handlePointerLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f4fbf8] dark:bg-[#040E0C] text-slate-900 dark:text-white border-b border-emerald-950/10 dark:border-white/10 min-h-[calc(100vh-4rem)] min-h-[calc(100dvh-4rem)] flex items-center px-4 sm:px-8 lg:px-14 py-16 transition-colors duration-300"
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_50%_at_50%_0%,rgba(16,185,129,0.14),transparent_75%)]" />

      <div className="relative z-10 max-w-6xl w-full mx-auto">
        <h1 className="animate-reveal-1 text-4xl sm:text-6xl lg:text-[74px] font-bold tracking-tight leading-[1.08] text-slate-900 dark:text-white max-w-4xl">
          Where Events Meet Innovation, {" "}
          <span className="italic font-serif font-normal bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 dark:from-emerald-200 dark:via-emerald-400 dark:to-teal-200 bg-clip-text text-transparent pr-2">
            Your Events, Perfectly
          </span>{" "}
          Connected
        </h1>

        <p className="animate-reveal-2 mt-6 sm:mt-7 max-w-xl text-base sm:text-lg text-slate-600 dark:text-slate-300/85 leading-relaxed">
Discover a smarter way to plan, manage, and experience events. Connect organizers, exhibitors, and attendees through seamless bookings, interactive experiences, and powerful event management — all in one place.        </p>

        <div className="animate-reveal-3 mt-9 sm:mt-10 flex flex-wrap items-center gap-5 sm:gap-6">
          <Link
            to="/registerExhibitor"
            className="group relative overflow-hidden inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 dark:from-emerald-400 dark:to-teal-400 px-7 py-3.5 text-sm font-bold text-white dark:text-slate-950 shadow-[0_0_25px_rgba(16,185,129,0.3)] hover:shadow-[0_0_40px_rgba(16,185,129,0.55)] hover:-translate-y-0.5 transition-all duration-300"
          >
            <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/45 animate-beam" />
            <span>Register your company</span>
            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1.5"
            />
          </Link>

          <Link
            to="/portal/expos"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors py-2 border-b border-slate-300 dark:border-white/20 hover:border-emerald-500 dark:hover:border-emerald-300"
          >
            <span>Explore upcoming expos</span>
            <Sparkles
              size={15}
              className="text-emerald-600 dark:text-emerald-300 transition-transform duration-300 group-hover:rotate-12"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
