
import React from "react";
import { Link } from "react-router-dom";
import BrandLogo from "@/components/BrandLogo";

const Footer = () => {
  const productLinks = [
    "Floor Plans",
    "Booth Booking",
    "Live Analytics",
    "Exhibitor Portal",
  ];

  const legalLinks = [
    "Terms of use",
    "Privacy policy",
    "Cookie policy",
  ];

  return (
    <footer className="relative overflow-hidden border-t border-emerald-950/10 dark:border-emerald-500/15 bg-[#eaf7f2] dark:bg-[#030A08] text-slate-600 dark:text-slate-400 px-[14px] sm:px-8 lg:px-14 py-14 transition-colors duration-300">

      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_0%,rgba(16,185,129,0.12),transparent_75%)]" />

      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/50 dark:via-emerald-400/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-10">

        {/* Brand Logo */}
        <div className="sm:col-span-3 lg:col-span-2">

      
        <Link
          to="/"
          className="inline-flex items-center shrink-0"
        >
          <BrandLogo className="h-14 sm:h-16 w-auto max-w-[260px]" />
        </Link>


          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-600 dark:text-slate-400">
            One unified command center for expo organizers, exhibitors, and attendees.
          </p>

        </div>

        {/* Product */}
        <div>

          <h4 className="text-xs font-semibold text-slate-900 dark:text-white uppercase tracking-widest mb-4">
            Product
          </h4>

          <div className="flex flex-col space-y-2.5">

            {productLinks.map((item) => (
              <Link
                key={item}
                to="/"
                className="text-[13px] sm:text-[14px] text-slate-600 dark:text-slate-400 w-fit transition-all duration-200 hover:translate-x-1.5 hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                {item}
              </Link>
            ))}

          </div>

        </div>

        {/* Company */}
        <div>

          <h4 className="text-xs font-semibold text-slate-900 dark:text-white uppercase tracking-widest mb-4">
            Company
          </h4>

          <div className="flex flex-col space-y-2.5">

            <Link to="/about" className="footer-link">
              About us
            </Link>

            <Link to="/contact" className="footer-link">
              Contact
            </Link>

            <Link to="/" className="footer-link">
              Jobs
            </Link>

            <Link to="/" className="footer-link">
              Press kit
            </Link>

          </div>

        </div>

        {/* Legal */}
        <div>

          <h4 className="text-xs font-semibold text-slate-900 dark:text-white uppercase tracking-widest mb-4">
            Legal
          </h4>

          <div className="flex flex-col space-y-2.5">

            

          </div>

        </div>

      </div>

      {/* Bottom Copyright */}
      <div className="relative max-w-7xl mx-auto mt-12 border-t border-emerald-950/10 dark:border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600 dark:text-slate-400">

        <p>
          &copy; {new Date().getFullYear()} EventSphere Management. All rights reserved.
        </p>

        <span className="text-emerald-600 dark:text-emerald-400 font-medium">
          Built for next-gen expos
        </span>

      </div>

      {/* Footer Link Styling */}
      <style>{`
        .footer-link {
          width: fit-content;
          font-size: 13px;
          color: #64748b;
          transition: all 200ms ease;
        }

        .footer-link:hover {
          transform: translateX(6px);
          color: #059669;
        }

        .dark .footer-link {
          color: #94a3b8;
        }

        .dark .footer-link:hover {
          color: #34d399;
        }
      `}</style>

    </footer>
  );
};

export default Footer;


// import React from "react";
// import { Link } from "react-router-dom";

// const Footer = () => {
//   return (
//     <footer className="bg-[#0b132b] text-white/70 border-t-2 border-[#5bc0be] px-[14px] sm:px-8 lg:px-14 py-10">
//       <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-8">
//         <div className="sm:col-span-3 lg:col-span-2">
//           <Link to="/" className="font-heading text-2xl font-semibold text-white">
//             Event<span className="text-[#5bc0be]">Sphere</span>
//           </Link>
//           <p className="mt-3 max-w-xs text-sm leading-6">
//             One platform for organizers, exhibitors and attendees.
//           </p>
//         </div>

//         <div>
//           <h4 className="text-[15px] sm:text-[16px] font-semibold text-white uppercase tracking-wider mb-3">
//             Services
//           </h4>
//           <div className="flex flex-col space-y-1.5">
//             <Link to="/" className="text-[13px] sm:text-[14px] w-fit transition-all duration-200 hover:translate-x-1 hover:text-[#5bc0be]">
//               Branding
//             </Link>
//             <Link to="/" className="text-[13px] sm:text-[14px] w-fit transition-all duration-200 hover:translate-x-1 hover:text-[#5bc0be]">
//               Design
//             </Link>
//             <Link to="/" className="text-[13px] sm:text-[14px] w-fit transition-all duration-200 hover:translate-x-1 hover:text-[#5bc0be]">
//               Marketing
//             </Link>
//             <Link to="/" className="text-[13px] sm:text-[14px] w-fit transition-all duration-200 hover:translate-x-1 hover:text-[#5bc0be]">
//               Advertisement
//             </Link>
//           </div>
//         </div>

//         <div>
//           <h4 className="text-[15px] sm:text-[16px] font-semibold text-white uppercase tracking-wider mb-3">
//             Company
//           </h4>
//           <div className="flex flex-col space-y-1.5">
//             <Link to="/about" className="text-[13px] sm:text-[14px] w-fit transition-all duration-200 hover:translate-x-1 hover:text-[#5bc0be]">
//               About us
//             </Link>
//             <Link to="/contact" className="text-[13px] sm:text-[14px] w-fit transition-all duration-200 hover:translate-x-1 hover:text-[#5bc0be]">
//               Contact
//             </Link>
//             <Link to="/" className="text-[13px] sm:text-[14px] w-fit transition-all duration-200 hover:translate-x-1 hover:text-[#5bc0be]">
//               Jobs
//             </Link>
//             <Link to="/" className="text-[13px] sm:text-[14px] w-fit transition-all duration-200 hover:translate-x-1 hover:text-[#5bc0be]">
//               Press kit
//             </Link>
//           </div>
//         </div>

//         <div>
//           <h4 className="text-[15px] sm:text-[16px] font-semibold text-white uppercase tracking-wider mb-3">
//             Legal
//           </h4>
//           <div className="flex flex-col space-y-1.5">
//             <Link to="/" className="text-[13px] sm:text-[14px] w-fit transition-all duration-200 hover:translate-x-1 hover:text-[#5bc0be]">
//               Terms of use
//             </Link>
//             <Link to="/" className="text-[13px] sm:text-[14px] w-fit transition-all duration-200 hover:translate-x-1 hover:text-[#5bc0be]">
//               Privacy policy
//             </Link>
//             <Link to="/" className="text-[13px] sm:text-[14px] w-fit transition-all duration-200 hover:translate-x-1 hover:text-[#5bc0be]">
//               Cookie policy
//             </Link>
//           </div>
//         </div>
//       </div>

//       <p className="max-w-7xl mx-auto mt-10 border-t border-white/10 pt-6 text-sm">
//         &copy; {new Date().getFullYear()} EventSphere Management. All rights reserved.
//       </p>
//     </footer>
//   );
// };

// export default Footer;
