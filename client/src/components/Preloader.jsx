import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const Preloader = () => {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  const [logoAnimate, setLogoAnimate] = useState(false);
  const [slideUp, setSlideUp] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!isHome) return;

    const startLogo = requestAnimationFrame(() => {
      setLogoAnimate(true);
    });

    const startSlide = setTimeout(() => {
      setSlideUp(true);
    }, 2300);

    const finishPreloader = setTimeout(() => {
      setDone(true);
    }, 3950);

    return () => {
      cancelAnimationFrame(startLogo);
      clearTimeout(startSlide);
      clearTimeout(finishPreloader);
    };
  }, [isHome]);

  if (!isHome || done) return null;

  return (
    <div
      id="site-preloader"
      className={`fixed inset-0 z-[999999] flex items-center justify-center overflow-hidden bg-[#141414] transition-transform duration-[1600ms] ease-in-out ${
        slideUp ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
    >
      <div className="preloader-logo flex flex-col items-center justify-center">
        {/* Agar aap ke paas logo image hai toh neeche <img> uncomment karke src lagayein */}
        {/* <img
          src="/logo.png"
          alt="EventSphere"
          className={`w-[200px] h-auto transition-all duration-[2500ms] ease-[cubic-bezier(.19,1,.22,1)] ${
            logoAnimate ? "scale-100 opacity-100" : "scale-[4] opacity-0"
          }`}
        /> */}

        {/* Montserrat Heading Brand Text */}
        <span
          className={`font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[#ecebe4] transition-all duration-[2500ms] ease-[cubic-bezier(.19,1,.22,1)] ${
            logoAnimate ? "scale-100 opacity-100" : "scale-[4] opacity-0"
          }`}
        >
          EventSphere
        </span>
      </div>
    </div>
  );
};

export default Preloader;
