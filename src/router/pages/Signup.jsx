
import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    CarFront,
    Eye,
    EyeOff,
    UserRound,
    Mail,
    Lock,
    ArrowRight,
    Globe,
} from "lucide-react";
import axios from "axios";

const Signup = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const navigate = useNavigate();

    const name = useRef();
    const email = useRef();
    const password = useRef();
    const first = useRef();
    const last = useRef();

    const handleSubmit = async (e) => {
        e.preventDefault();

        console.log(first.current.value);
        console.log(email.current.value);
        console.log(password.current.value);
        console.log("Signup submitted");

        const userData = {
            firstName: first.current.value,
            lastName: last.current.value,
            email: email.current.value,
            password: password.current.value,
        };

        try {
            const response = await axios.post(
                "http://localhost:8080/api/v1/auth/register",
                userData
            );

            console.log(response);
            navigate("/login");
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="min-h-screen flex bg-[#FFF4E8] dark:bg-[#191919] transition-colors duration-300">

            {/* Left Side - Branding */}
            <div className="hidden lg:flex lg:w-1/2 bg-[#FFF4E8] dark:bg-[#191919] relative overflow-hidden transition-colors duration-300">

                {/* Same Image for Both Themes */}
                <img
                    src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200"
                    alt="Sports car"
                    className="absolute inset-0 w-full h-full object-cover brightness-125 opacity-85 dark:brightness-75 dark:opacity-40 transition-all duration-500"
                />

                {/* Theme-based Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FFF4E8]/65 via-[#FFF4E8]/45 to-[#F7C59F]/25 dark:from-[#191919]/95 dark:via-[#191919]/75 dark:to-[#E85D2A]/40 transition-colors duration-500" />

                {/* Decorative Glow */}
                <div className="absolute -bottom-32 -right-20 w-96 h-96 bg-[#FF6B35]/20 rounded-full blur-3xl" />

                <div className="relative z-10 flex flex-col justify-between p-14 w-full">

                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 bg-[#FF6B35] rounded-xl flex items-center justify-center">
                            <CarFront size={27} className="text-white" />
                        </div>

                        <h1 className="text-2xl font-bold text-[#29211D] dark:text-white">
                            Drive<span className="text-[#FF6B35]">Ease</span>
                        </h1>
                    </div>

                    {/* Content */}
                    <div className="max-w-lg">

                        <p className="text-[#E85D2A] dark:text-[#FF6B35] font-semibold text-sm uppercase tracking-widest">
                            Start Your Journey
                        </p>

                        <h2 className="text-5xl font-bold text-[#29211D] dark:text-[#FFF4E8] leading-tight mt-5">
                            Every Great Journey
                            <span className="text-[#FF6B35]"> Starts Here.</span>
                        </h2>

                        <p className="text-[#66564D] dark:text-[#C7C0B8] text-lg mt-6 leading-relaxed">
                            Create your account and unlock a world of
                            comfortable rides, exciting destinations
                            and unforgettable experiences.
                        </p>

                        {/* Highlights */}
                        <div className="grid grid-cols-2 gap-4 mt-10">

                            <div className="bg-white/70 dark:bg-white/10 backdrop-blur-md border border-[#E9D9CC] dark:border-white/10 rounded-xl p-4">
                                <h3 className="text-2xl font-bold text-[#FF6B35]">
                                    Easy
                                </h3>

                                <p className="text-[#66564D] dark:text-[#C7C0B8] text-sm mt-1">
                                    Quick Booking
                                </p>
                            </div>

                            <div className="bg-white/70 dark:bg-white/10 backdrop-blur-md border border-[#E9D9CC] dark:border-white/10 rounded-xl p-4">
                                <h3 className="text-2xl font-bold text-[#FF6B35]">
                                    Secure
                                </h3>

                                <p className="text-[#66564D] dark:text-[#C7C0B8] text-sm mt-1">
                                    Safe Payments
                                </p>
                            </div>

                        </div>
                    </div>

                    <p className="text-[#66564D] dark:text-[#C7C0B8] text-sm">
                        © 2026 DriveEase. All rights reserved.
                    </p>

                </div>
            </div>

            {/* Right Side - Signup Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10">

                <div className="w-full max-w-md">

                    {/* Mobile Logo */}
                    <div className="flex lg:hidden items-center gap-2 mb-8">
                        <CarFront className="text-[#FF6B35]" size={30} />

                        <h1 className="text-2xl font-bold text-[#29211D] dark:text-[#FFF4E8]">
                            Drive<span className="text-[#FF6B35]">Ease</span>
                        </h1>
                    </div>

                    {/* Heading */}
                    <div className="mb-7">
                        <p className="text-[#FF6B35] text-xs font-semibold uppercase tracking-widest mb-2">
                            Join DriveEase
                        </p>

                        <h2 className="text-3xl font-bold text-[#29211D] dark:text-[#FFF4E8]">
                            Create Account
                        </h2>

                        <p className="text-[#66564D] dark:text-[#C7C0B8] mt-2 text-sm">
                            Join DriveEase and start your journey today.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">

                        {/* First Name */}
                        <div>
                            <label className="block text-sm font-semibold text-[#343434] dark:text-[#FFF4E8] mb-2">
                                First Name
                            </label>

                            <div className="relative">
                                <UserRound
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FF6B35]"
                                />

                                <input
                                    ref={first}
                                    type="text"
                                    placeholder="Enter your first name"
                                    required
                                    className="w-full h-12 pl-12 pr-4 rounded-xl border border-[#E9D9CC] dark:border-[#414141] bg-white dark:bg-[#343434] text-[#29211D] dark:text-[#FFF4E8] placeholder:text-[#A89A90] outline-none text-sm focus:border-[#FF6B35] focus:ring-4 focus:ring-[#FF6B35]/10 transition"
                                />
                            </div>
                        </div>

                        {/* Last Name */}
                        <div>
                            <label className="block text-sm font-semibold text-[#343434] dark:text-[#FFF4E8] mb-2">
                                Last Name
                            </label>

                            <div className="relative">
                                <UserRound
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FF6B35]"
                                />

                                <input
                                    ref={last}
                                    type="text"
                                    placeholder="Enter your last name"
                                    required
                                    className="w-full h-12 pl-12 pr-4 rounded-xl border border-[#E9D9CC] dark:border-[#414141] bg-white dark:bg-[#343434] text-[#29211D] dark:text-[#FFF4E8] placeholder:text-[#A89A90] outline-none text-sm focus:border-[#FF6B35] focus:ring-4 focus:ring-[#FF6B35]/10 transition"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-semibold text-[#343434] dark:text-[#FFF4E8] mb-2">
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FF6B35]"
                                />

                                <input
                                    ref={email}
                                    type="email"
                                    placeholder="you@example.com"
                                    required
                                    className="w-full h-12 pl-12 pr-4 rounded-xl border border-[#E9D9CC] dark:border-[#414141] bg-white dark:bg-[#343434] text-[#29211D] dark:text-[#FFF4E8] placeholder:text-[#A89A90] outline-none text-sm focus:border-[#FF6B35] focus:ring-4 focus:ring-[#FF6B35]/10 transition"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-semibold text-[#343434] dark:text-[#FFF4E8] mb-2">
                                Password
                            </label>

                            <div className="relative">
                                <Lock
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FF6B35]"
                                />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Create a password"
                                    required
                                    ref={password}
                                    className="w-full h-12 pl-12 pr-12 rounded-xl border border-[#E9D9CC] dark:border-[#414141] bg-white dark:bg-[#343434] text-[#29211D] dark:text-[#FFF4E8] placeholder:text-[#A89A90] outline-none text-sm focus:border-[#FF6B35] focus:ring-4 focus:ring-[#FF6B35]/10 transition"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A89A90] hover:text-[#FF6B35] transition"
                                >
                                    {showPassword ? (
                                        <EyeOff size={19} />
                                    ) : (
                                        <Eye size={19} />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Terms */}
                        <div className="flex items-start gap-2 pt-1">
                            <input
                                type="checkbox"
                                id="terms"
                                required
                                className="w-4 h-4 mt-0.5 accent-[#FF6B35]"
                            />

                            <label
                                htmlFor="terms"
                                className="text-sm text-[#66564D] dark:text-[#C7C0B8]"
                            >
                                I agree to the

                                <Link
                                    to="/terms"
                                    className="text-[#E85D2A] font-semibold mx-1 hover:underline"
                                >
                                    Terms & Conditions
                                </Link>

                                and

                                <Link
                                    to="/privacy"
                                    className="text-[#E85D2A] font-semibold ml-1 hover:underline"
                                >
                                    Privacy Policy
                                </Link>
                            </label>
                        </div>

                        {/* Signup Button */}
                        <button
                            type="submit"
                            className="w-full h-12 bg-[#FF6B35] hover:bg-[#E85D2A] text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#FF6B35]/20"
                        >
                            Create Account
                            <ArrowRight size={18} />
                        </button>

                    </form>

                    {/* Divider */}
                    <div className="flex items-center gap-4 my-5">
                        <div className="h-px bg-[#E9D9CC] dark:bg-[#414141] flex-1" />

                        <span className="text-xs text-[#A89A90]">
                            OR SIGN UP WITH
                        </span>

                        <div className="h-px bg-[#E9D9CC] dark:bg-[#414141] flex-1" />
                    </div>

                    {/* Google Button */}
                    <button
                        type="button"
                        className="w-full h-12 border border-[#E9D9CC] dark:border-[#414141] rounded-xl flex items-center justify-center gap-3 text-sm font-semibold text-[#343434] dark:text-[#FFF4E8] hover:bg-[#F7C59F]/20 dark:hover:bg-[#343434] transition"
                    >
                        <Globe size={19} className="text-[#FF6B35]" />
                        Continue with Google
                    </button>

                    {/* Login Link */}
                    <p className="text-center text-sm text-[#66564D] dark:text-[#C7C0B8] mt-6">
                        Already have an account?

                        <Link
                            to="/login"
                            className="text-[#E85D2A] font-semibold ml-1 hover:underline"
                        >
                            Sign In
                        </Link>
                    </p>

                </div>
            </div>
        </div>
    );
};

export default Signup;
