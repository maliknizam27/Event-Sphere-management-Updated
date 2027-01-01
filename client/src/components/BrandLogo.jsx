import React from "react";

const BrandLogo = ({ className = "h-12 sm:h-14 w-auto" }) => {
  return (
    <img
      src="/ESM-Logo.png"
      alt="EventSphere Management"
      draggable="false"
      className={`${className} block object-contain object-left select-none mix-blend-multiply dark:mix-blend-screen`}
    />
  );
};

export default BrandLogo;
