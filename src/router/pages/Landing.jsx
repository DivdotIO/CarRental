
import React from "react";
import {
  ArrowRight,
  CarFront,
  ShieldCheck,
  Clock3,
  MapPin,
  CheckCircle2,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <div className="min-h-screen bg-[#FFF4E8] dark:bg-[#191919] text-[#29211D] dark:text-[#FFF4E8] transition-colors duration-300">

      {/* Hero Section */}
      <section className="relative min-h-[620px] flex items-center overflow-hidden">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2000&auto=format&fit=crop')",
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#191919] via-[#191919]/90 to-[#191919]/30" />

        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto w-full px-6 lg:px-10 py-24">

          <div className="max-w-2xl">

            <div className="inline-flex items-center gap-2 bg-[#FF6B35]/15 border border-[#FF6B35]/30 rounded-full px-4 py-2 text-sm text-[#F7C59F] mb-7">
              <Star size={15} className="fill-[#FF6B35] text-[#FF6B35]" />
              Your journey, your freedom
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-[#FFF4E8] leading-tight tracking-tight">
              Find Your Perfect
              <span className="text-[#FF6B35]"> Ride.</span>
              <br />
              Drive Your Way.
            </h1>

            <p className="text-[#C7C0B8] text-base sm:text-lg mt-6 leading-8 max-w-xl">
              Explore premium cars, enjoy hassle-free bookings and make
              every journey memorable with DriveEase.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mt-9">

              <Link
                to="/cars"
                className="flex items-center gap-3 bg-[#FF6B35] hover:bg-[#E85D2A] text-[#191919] px-7 py-4 rounded-xl font-bold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#FF6B35]/20"
              >
                Explore Cars
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/mybooking"
                className="flex items-center gap-2 border border-[#FFF4E8]/40 text-[#FFF4E8] px-7 py-4 rounded-xl font-semibold hover:bg-[#FFF4E8]/10 transition-all"
              >
                My Bookings
              </Link>

            </div>

            {/* Trust Points */}
            <div className="flex flex-wrap items-center gap-6 mt-12">

              <div className="flex items-center gap-2 text-[#C7C0B8] text-sm">
                <CheckCircle2 size={17} className="text-[#FF6B35]" />
                Easy Booking
              </div>

              <div className="flex items-center gap-2 text-[#C7C0B8] text-sm">
                <CheckCircle2 size={17} className="text-[#FF6B35]" />
                Secure Payments
              </div>

              <div className="flex items-center gap-2 text-[#C7C0B8] text-sm">
                <CheckCircle2 size={17} className="text-[#FF6B35]" />
                Premium Cars
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 bg-[#FFF4E8] dark:bg-[#191919] transition-colors duration-300">

        <div className="text-center max-w-2xl mx-auto mb-14">

          <p className="text-[#E85D2A] font-bold text-sm uppercase tracking-widest">
            Why DriveEase
          </p>

          <h2 className="text-3xl sm:text-4xl font-black text-[#29211D] dark:text-[#FFF4E8] mt-3">
            Your Journey Deserves Better
          </h2>

          <p className="text-[#66564D] dark:text-[#C7C0B8] mt-4 leading-7">
            We make renting a car simple, convenient and comfortable
            so you can focus on enjoying the journey.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Feature 1 */}
          <div className="p-8 rounded-2xl bg-white dark:bg-[#343434] border border-[#E9D9CC] dark:border-[#414141] hover:border-[#FF6B35] hover:shadow-xl hover:shadow-[#FF6B35]/5 transition-all duration-300">

            <div className="w-14 h-14 rounded-xl bg-[#F7C59F]/30 dark:bg-[#453027] flex items-center justify-center">
              <CarFront size={27} className="text-[#FF6B35]" />
            </div>

            <h3 className="text-xl font-bold text-[#29211D] dark:text-[#FFF4E8] mt-6">
              Premium Car Collection
            </h3>

            <p className="text-[#66564D] dark:text-[#C7C0B8] text-sm leading-7 mt-3">
              Discover a wide range of cars that match your style,
              comfort and travel needs.
            </p>

          </div>

          {/* Feature 2 */}
          <div className="p-8 rounded-2xl bg-white dark:bg-[#343434] border border-[#E9D9CC] dark:border-[#414141] hover:border-[#FF6B35] hover:shadow-xl hover:shadow-[#FF6B35]/5 transition-all duration-300">

            <div className="w-14 h-14 rounded-xl bg-[#F7C59F]/30 dark:bg-[#453027] flex items-center justify-center">
              <ShieldCheck size={27} className="text-[#FF6B35]" />
            </div>

            <h3 className="text-xl font-bold text-[#29211D] dark:text-[#FFF4E8] mt-6">
              Safe & Secure
            </h3>

            <p className="text-[#66564D] dark:text-[#C7C0B8] text-sm leading-7 mt-3">
              Enjoy a smooth rental experience with a simple and
              secure booking process.
            </p>

          </div>

          {/* Feature 3 */}
          <div className="p-8 rounded-2xl bg-white dark:bg-[#343434] border border-[#E9D9CC] dark:border-[#414141] hover:border-[#FF6B35] hover:shadow-xl hover:shadow-[#FF6B35]/5 transition-all duration-300">

            <div className="w-14 h-14 rounded-xl bg-[#F7C59F]/30 dark:bg-[#453027] flex items-center justify-center">
              <Clock3 size={27} className="text-[#FF6B35]" />
            </div>

            <h3 className="text-xl font-bold text-[#29211D] dark:text-[#FFF4E8] mt-6">
              Flexible Rentals
            </h3>

            <p className="text-[#66564D] dark:text-[#C7C0B8] text-sm leading-7 mt-3">
              Choose a rental duration that works for your plans
              and travel at your own pace.
            </p>

          </div>

        </div>
      </section>

      {/* How It Works */}
      <section className="bg-[#F7C59F]/20 dark:bg-[#191919] py-20 transition-colors duration-300">

        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="text-center mb-14">

            <p className="text-[#E85D2A] font-bold text-sm uppercase tracking-widest">
              Simple Process
            </p>

            <h2 className="text-3xl sm:text-4xl font-black text-[#29211D] dark:text-[#FFF4E8] mt-3">
              Get on the Road in 3 Steps
            </h2>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            {/* Step 1 */}
            <div className="text-center">

              <div className="w-16 h-16 mx-auto rounded-2xl bg-[#FF6B35] text-[#191919] flex items-center justify-center shadow-lg shadow-[#FF6B35]/20">
                <CarFront size={30} />
              </div>

              <h3 className="font-bold text-xl text-[#29211D] dark:text-[#FFF4E8] mt-5">
                01. Choose Your Car
              </h3>

              <p className="text-[#66564D] dark:text-[#C7C0B8] text-sm leading-7 mt-3">
                Explore our collection and select the car that
                fits your journey.
              </p>

            </div>

            {/* Step 2 */}
            <div className="text-center">

              <div className="w-16 h-16 mx-auto rounded-2xl bg-[#FF6B35] text-[#191919] flex items-center justify-center shadow-lg shadow-[#FF6B35]/20">
                <Clock3 size={30} />
              </div>

              <h3 className="font-bold text-xl text-[#29211D] dark:text-[#FFF4E8] mt-5">
                02. Book Your Ride
              </h3>

              <p className="text-[#66564D] dark:text-[#C7C0B8] text-sm leading-7 mt-3">
                Select your rental dates and complete
                your booking easily.
              </p>

            </div>

            {/* Step 3 */}
            <div className="text-center">

              <div className="w-16 h-16 mx-auto rounded-2xl bg-[#FF6B35] text-[#191919] flex items-center justify-center shadow-lg shadow-[#FF6B35]/20">
                <MapPin size={30} />
              </div>

              <h3 className="font-bold text-xl text-[#29211D] dark:text-[#FFF4E8] mt-5">
                03. Enjoy Your Journey
              </h3>

              <p className="text-[#66564D] dark:text-[#C7C0B8] text-sm leading-7 mt-3">
                Pick up your car and enjoy the freedom
                to explore wherever you want.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 bg-[#FFF4E8] dark:bg-[#191919] transition-colors duration-300">

        <div className="relative overflow-hidden bg-[#191919] border border-[#414141] rounded-3xl px-8 py-14 md:p-16 text-center">

          <div className="absolute w-64 h-64 rounded-full bg-[#FF6B35]/20 blur-3xl -top-32 -right-16" />
          <div className="absolute w-48 h-48 rounded-full bg-[#F7C59F]/10 blur-3xl -bottom-28 -left-10" />

          <div className="relative">

            <p className="text-[#FF6B35] text-sm font-bold uppercase tracking-[0.2em] mb-4">
              Your next destination
            </p>

            <h2 className="text-3xl sm:text-4xl font-black text-[#FFF4E8]">
              Your Next Adventure Awaits!
            </h2>

            <p className="text-[#C7C0B8] mt-4 max-w-xl mx-auto leading-7">
              Don't wait for the perfect moment. Find your ride
              and make your next journey unforgettable.
            </p>

            <Link
              to="/cars"
              className="inline-flex items-center gap-3 bg-[#FF6B35] text-[#191919] px-8 py-4 rounded-xl font-bold mt-8 hover:bg-[#E85D2A] transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-[#FF6B35]/20"
            >
              Browse All Cars
              <ArrowRight size={19} />
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Landing;
