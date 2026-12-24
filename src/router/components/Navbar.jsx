
import React, { useEffect, useState } from "react";
import {
  Bell,
  ChevronDown,
  CarFront,
  Home,
  CalendarDays,
  Sun,
  Moon,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import Notification from "../pages/Notification";

const Navbar = () => {

  // Theme State
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  const [showNotifications, setShowNotifications] = useState(false);

  const navigate = useNavigate();

  // Apply Theme Globally
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);

    localStorage.setItem(
      "theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  // Toggle Theme
  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  // Navigation Link Styling
  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
      isActive
        ? "bg-[#FF6B35]/10 text-[#FF6B35]"
        : "text-[#66564D] dark:text-[#C7C0B8] hover:bg-[#FF6B35]/10 hover:text-[#FF6B35]"
    }`;

  return (
    <nav className="fixed top-0 left-0 w-full h-20 z-50 bg-[#FFF4E8] dark:bg-[#191919] border-b border-[#E9D9CC] dark:border-[#414141] shadow-sm transition-colors duration-300">

      <div className="mx-auto px-4 lg:px-8 h-full flex items-center justify-between">

        {/* Logo */}
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-2.5 cursor-pointer"
        >
          <div className="w-11 h-11 bg-[#FF6B35] rounded-xl flex items-center justify-center shadow-md shadow-orange-500/20">
            <CarFront className="w-6 h-6 text-white" />
          </div>

          <span className="text-xl font-extrabold tracking-tight text-[#29211D] dark:text-[#FFF4E8]">
            Drive<span className="text-[#FF6B35]">Ease</span>
          </span>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-2 bg-white/60 dark:bg-[#343434] p-1.5 rounded-2xl border border-[#E9D9CC] dark:border-[#414141]">

          <NavLink to="/" className={navLinkClass}>
            <Home size={17} />
            Home
          </NavLink>

          <NavLink to="/cars" className={navLinkClass}>
            <CarFront size={17} />
            Cars
          </NavLink>

          <NavLink to="/MyBooking" className={navLinkClass}>
            <CalendarDays size={17} />
            My Bookings
          </NavLink>

        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3 sm:gap-5">

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-white dark:bg-[#343434] border border-[#E9D9CC] dark:border-[#414141] text-[#FF6B35] hover:bg-[#FF6B35]/10 transition-all"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          {/* Notifications */}
          <div className="relative">

            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className={`relative w-10 h-10 flex items-center justify-center rounded-xl transition-all ${
                showNotifications
                  ? "bg-[#FF6B35]/10 text-[#FF6B35]"
                  : "text-[#66564D] dark:text-[#C7C0B8] hover:bg-[#FF6B35]/10 hover:text-[#FF6B35]"
              }`}
            >
              <Bell size={21} strokeWidth={1.8} />

              <span className="absolute top-2 right-2 w-2 h-2 bg-[#FF6B35] rounded-full ring-2 ring-[#FFF4E8] dark:ring-[#191919]" />
            </button>

            {/* Notification Dropdown */}
            {showNotifications && (
              <Notification
                onClose={() => setShowNotifications(false)}
              />
            )}

          </div>

          {/* Divider */}
          <div className="h-8 w-px bg-[#E9D9CC] dark:bg-[#414141]" />

          {/* Profile */}
          <div
            onClick={() => navigate("/profile")}
            className="flex items-center gap-2 sm:gap-3 cursor-pointer group"
          >
            <img
              src="https://i.pravatar.cc/100?img=12"
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover ring-2 ring-[#FF6B35]/30 group-hover:ring-[#FF6B35] transition-all"
            />

            <div className="hidden sm:block">
              <p className="text-sm font-bold text-[#29211D] dark:text-[#FFF4E8]">
                Divyanshu
              </p>

              <p className="text-xs text-[#66564D] dark:text-[#C7C0B8]">
                Premium Member
              </p>
            </div>

            <ChevronDown
              size={16}
              className="text-[#66564D] dark:text-[#C7C0B8] hidden sm:block group-hover:text-[#FF6B35] transition-colors"
            />
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
