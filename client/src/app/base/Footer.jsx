import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-zinc-300 border-t border-zinc-800 px-[14px] sm:px-8 lg:px-14 py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <h6 className="text-[15px] sm:text-[16px] font-semibold text-white uppercase tracking-wider mb-3">
            Services
          </h6>
          <div className="flex flex-col space-y-1.5">
            <Link to="/" className="text-[13px] sm:text-[14px] hover:text-white transition-colors">
              Branding
            </Link>
            <Link to="/" className="text-[13px] sm:text-[14px] hover:text-white transition-colors">
              Design
            </Link>
            <Link to="/" className="text-[13px] sm:text-[14px] hover:text-white transition-colors">
              Marketing
            </Link>
            <Link to="/" className="text-[13px] sm:text-[14px] hover:text-white transition-colors">
              Advertisement
            </Link>
          </div>
        </div>

        <div>
          <h6 className="text-[15px] sm:text-[16px] font-semibold text-white uppercase tracking-wider mb-3">
            Company
          </h6>
          <div className="flex flex-col space-y-1.5">
            <Link to="/about" className="text-[13px] sm:text-[14px] hover:text-white transition-colors">
              About us
            </Link>
            <Link to="/contact" className="text-[13px] sm:text-[14px] hover:text-white transition-colors">
              Contact
            </Link>
            <Link to="/" className="text-[13px] sm:text-[14px] hover:text-white transition-colors">
              Jobs
            </Link>
            <Link to="/" className="text-[13px] sm:text-[14px] hover:text-white transition-colors">
              Press kit
            </Link>
          </div>
        </div>

        <div>
          <h6 className="text-[15px] sm:text-[16px] font-semibold text-white uppercase tracking-wider mb-3">
            Legal
          </h6>
          <div className="flex flex-col space-y-1.5">
            <Link to="/" className="text-[13px] sm:text-[14px] hover:text-white transition-colors">
              Terms of use
            </Link>
            <Link to="/" className="text-[13px] sm:text-[14px] hover:text-white transition-colors">
              Privacy policy
            </Link>
            <Link to="/" className="text-[13px] sm:text-[14px] hover:text-white transition-colors">
              Cookie policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
