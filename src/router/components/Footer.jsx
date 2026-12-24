
import React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CarFront,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#FFF4E8] dark:bg-[#191919] text-[#29211D] dark:text-[#FFF4E8] transition-colors duration-300">

      {/* Background Accent */}
      <div className="absolute -top-32 -right-20 w-80 h-80 bg-[#FF6B35]/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#FF6B35]/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-14 pb-7">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#E9D9CC] dark:border-white/10">

          {/* Brand */}
          <div className="lg:col-span-2">

            <Link to="/" className="inline-flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-[#FF6B35] rounded-2xl flex items-center justify-center">
                <CarFront size={27} className="text-[#191919]" />
              </div>

              <span className="text-2xl font-black tracking-tight">
                Drive<span className="text-[#FF6B35]">Ease</span>
              </span>
            </Link>

            <h2 className="text-3xl md:text-4xl font-black leading-tight max-w-md">
              YOUR JOURNEY.
              <span className="block text-[#FF6B35]">YOUR RULES.</span>
            </h2>

            <p className="text-[#66564D] dark:text-[#A9A29B] text-sm leading-7 mt-4 max-w-sm">
              Experience the freedom of the road with premium cars,
              effortless bookings and journeys worth remembering.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-5 text-sm text-[#66564D] dark:text-[#A9A29B]">
              <a href="#" className="hover:text-[#FF6B35] transition-colors">
                Instagram
              </a>

              <a href="#" className="hover:text-[#FF6B35] transition-colors">
                LinkedIn
              </a>

              <a href="#" className="hover:text-[#FF6B35] transition-colors">
                Facebook
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] mb-6">
              Explore
            </h3>

            <div className="space-y-4 text-sm text-[#66564D] dark:text-[#A9A29B]">
              <Link to="/" className="flex items-center gap-2 hover:text-[#FF6B35] transition-colors">
                <ArrowRight size={14} /> Home
              </Link>

              <Link to="/cars" className="flex items-center gap-2 hover:text-[#FF6B35] transition-colors">
                <ArrowRight size={14} /> Browse Cars
              </Link>

              <Link to="/mybooking" className="flex items-center gap-2 hover:text-[#FF6B35] transition-colors">
                <ArrowRight size={14} /> My Bookings
              </Link>

              <Link to="/profile" className="flex items-center gap-2 hover:text-[#FF6B35] transition-colors">
                <ArrowRight size={14} /> My Profile
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] mb-6">
              Get In Touch
            </h3>

            <div className="space-y-4 text-sm text-[#66564D] dark:text-[#A9A29B]">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-[#FF6B35] shrink-0" />
                <p>DriveEase Car Rentals<br />Bhopal, India</p>
              </div>

              <p className="leading-6">
                Have a question or need assistance?
                <span className="block text-[#29211D] dark:text-[#FFF4E8] mt-1">
                  We're here to help.
                </span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">

          <p className="text-xs text-[#8A7B70] dark:text-[#858078]">
            © {new Date().getFullYear()} DriveEase. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em]">
            <span className="w-2 h-2 rounded-full bg-[#FF6B35]" />
            DRIVE DIFFERENT. DRIVE EASE.
          </div>

          <Link
            to="/cars"
            className="text-xs font-semibold text-[#FF6B35] hover:text-[#E85D2A] dark:hover:text-[#F7C59F] flex items-center gap-2 transition-colors"
          >
            Find Your Ride <ArrowUpRight size={15} />
          </Link>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
