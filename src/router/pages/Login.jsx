
import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    CarFront,
    Eye,
    EyeOff,
    Mail,
    Lock,
    ArrowRight,
    Globe
} from "lucide-react";
import axios from "axios";

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const email = useRef();
    const password = useRef();

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log(email.current.value);
        console.log(password.current.value);
        console.log("Signup submitted");

        const userData = {
            email: email.current.value,
            password: password.current.value
        };

        try {
            const response = await axios.post(
                "http://localhost:8080/api/v1/auth/login",
                userData
            );
            console.log(response);
            navigate("/");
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
                    src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1200"
                    alt="Luxury car"
                    className="absolute inset-0 w-full h-full object-cover brightness-125 opacity-85 dark:brightness-75 dark:opacity-40 transition-all duration-500"
                />

                {/* Theme-based Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FFF4E8]/65 via-[#FFF4E8]/45 to-[#F7C59F]/25 dark:from-[#191919]/95 dark:via-[#191919]/80 dark:to-[#E85D2A]/40 transition-colors duration-500" />

                {/* Decorative Glow */}
                <div className="absolute -bottom-32 -right-20 w-96 h-96 bg-[#FF6B35]/20 rounded-full blur-3xl" />

                <div className="relative z-10 flex flex-col justify-between p-10 xl:p-14 w-full">

                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 bg-[#FF6B35] rounded-xl flex items-center justify-center shadow-lg shadow-[#FF6B35]/20">
                            <CarFront size={27} className="text-white" />
                        </div>

                        <h1 className="text-2xl font-bold text-[#29211D] dark:text-[#FFF4E8]">
                            Drive<span className="text-[#FF6B35]">Ease</span>
                        </h1>
                    </div>

                    {/* Content */}
                    <div className="max-w-lg">

                        <p className="text-[#E85D2A] dark:text-[#FF6B35] font-semibold text-sm uppercase tracking-widest">
                            Welcome to DriveEase
                        </p>

                        <h2 className="text-4xl xl:text-5xl font-bold text-[#29211D] dark:text-[#FFF4E8] leading-tight mt-5">
                            Your Journey.
                            <span className="text-[#FF6B35]"> Your Freedom.</span>
                        </h2>

                        <p className="text-[#66564D] dark:text-[#C7C0B8] text-lg mt-6 leading-relaxed">
                            Book your favorite car, explore new destinations
                            and experience hassle-free travel with us.
                        </p>

                        {/* Customer Trust */}
                        <div className="mt-10 flex items-center gap-3">

                            <div className="flex -space-x-3">
                                <img
                                    src="https://i.pravatar.cc/100?img=12"
                                    alt="Customer"
                                    className="w-10 h-10 rounded-full border-2 border-[#FFF4E8] dark:border-[#191919]"
                                />
                                <img
                                    src="https://i.pravatar.cc/100?img=32"
                                    alt="Customer"
                                    className="w-10 h-10 rounded-full border-2 border-[#FFF4E8] dark:border-[#191919]"
                                />
                                <img
                                    src="https://i.pravatar.cc/100?img=45"
                                    alt="Customer"
                                    className="w-10 h-10 rounded-full border-2 border-[#FFF4E8] dark:border-[#191919]"
                                />
                            </div>

                            <p className="text-[#66564D] dark:text-[#C7C0B8] text-sm">
                                Trusted by happy travelers
                            </p>
                        </div>

                        {/* Decorative Accent */}
                        <div className="mt-10 w-20 h-1 bg-[#FF6B35] rounded-full" />

                    </div>

                    <p className="text-[#66564D] dark:text-[#C7C0B8]/70 text-sm">
                        © 2026 DriveEase. All rights reserved.
                    </p>

                </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">

                <div className="w-full max-w-md">

                    {/* Mobile Logo */}
                    <div className="flex lg:hidden items-center gap-2 mb-10">
                        <div className="w-10 h-10 bg-[#FF6B35] rounded-xl flex items-center justify-center">
                            <CarFront className="text-white" size={25} />
                        </div>

                        <h1 className="text-2xl font-bold text-[#29211D] dark:text-[#FFF4E8]">
                            Drive<span className="text-[#FF6B35]">Ease</span>
                        </h1>
                    </div>

                    {/* Heading */}
                    <div className="mb-8">
                        <p className="text-[#FF6B35] text-sm font-semibold uppercase tracking-widest mb-3">
                            Welcome Back
                        </p>

                        <h2 className="text-3xl font-bold text-[#29211D] dark:text-[#FFF4E8]">
                            Sign In to Your Account
                        </h2>

                        <p className="text-[#66564D] dark:text-[#C7C0B8] mt-2 text-sm">
                            Please enter your details to continue your journey.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-semibold text-[#343434] dark:text-[#FFF4E8] mb-2">
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A8998D]"
                                />

                                <input
                                    ref={email}
                                    type="email"
                                    placeholder="you@example.com"
                                    required
                                    className="w-full h-12 pl-12 pr-4 rounded-xl border border-[#E9D9CC] dark:border-[#414141] bg-white dark:bg-[#343434] text-[#29211D] dark:text-[#FFF4E8] placeholder:text-[#A8998D] outline-none text-sm focus:border-[#FF6B35] focus:ring-4 focus:ring-[#FF6B35]/10 transition"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <div className="flex justify-between mb-2">
                                <label className="text-sm font-semibold text-[#343434] dark:text-[#FFF4E8]">
                                    Password
                                </label>

                                <Link
                                    to="/forgot-password"
                                    className="text-sm font-medium text-[#FF6B35] hover:text-[#E85D2A] transition"
                                >
                                    Forgot Password?
                                </Link>
                            </div>

                            <div className="relative">
                                <Lock
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A8998D]"
                                />

                                <input
                                    ref={password}
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    required
                                    className="w-full h-12 pl-12 pr-12 rounded-xl border border-[#E9D9CC] dark:border-[#414141] bg-white dark:bg-[#343434] text-[#29211D] dark:text-[#FFF4E8] placeholder:text-[#A8998D] outline-none text-sm focus:border-[#FF6B35] focus:ring-4 focus:ring-[#FF6B35]/10 transition"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A8998D] hover:text-[#FF6B35] transition"
                                >
                                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                </button>
                            </div>
                        </div>

                        {/* Remember Me */}
                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                id="remember"
                                className="w-4 h-4 accent-[#FF6B35]"
                            />

                            <label
                                htmlFor="remember"
                                className="text-sm text-[#66564D] dark:text-[#C7C0B8]"
                            >
                                Remember me
                            </label>
                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            className="w-full h-12 bg-[#FF6B35] hover:bg-[#E85D2A] text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#FF6B35]/20"
                        >
                            Sign In
                            <ArrowRight size={18} />
                        </button>

                    </form>

                    {/* Divider */}
                    <div className="flex items-center gap-4 my-7">
                        <div className="h-px bg-[#E9D9CC] dark:bg-[#414141] flex-1" />

                        <span className="text-xs text-[#A8998D] font-medium">
                            OR CONTINUE WITH
                        </span>

                        <div className="h-px bg-[#E9D9CC] dark:bg-[#414141] flex-1" />
                    </div>

                    {/* Google Button */}
                    <button
                        type="button"
                        className="w-full h-12 border border-[#E9D9CC] dark:border-[#414141] rounded-xl flex items-center justify-center gap-3 text-sm font-semibold text-[#343434] dark:text-[#FFF4E8] bg-white dark:bg-[#343434] hover:bg-[#F7C59F]/20 dark:hover:bg-[#414141] transition"
                    >
                        <Globe size={19} className="text-[#FF6B35]" />
                        Continue with Google
                    </button>

                    {/* Signup Link */}
                    <p className="text-center text-sm text-[#66564D] dark:text-[#C7C0B8] mt-8">
                        Don't have an account?

                        <Link
                            to="/signup"
                            className="text-[#FF6B35] font-semibold ml-1 hover:text-[#E85D2A] transition"
                        >
                            Create Account
                        </Link>
                    </p>

                </div>
            </div>
        </div>
    );
};

export default Login;
