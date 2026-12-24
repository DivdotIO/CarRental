
import React, { useState } from "react";
import {
    UserRound,
    Mail,
    Phone,
    MapPin,
    Camera,
    ShieldCheck,
    LockKeyhole,
    Pencil,
    Save,
    X,
    CarFront,
} from "lucide-react";
import { Link } from "react-router-dom";

const Profile = () => {
    const [isEditing, setIsEditing] = useState(false);

    const [user, setUser] = useState({
        name: "Divyanshu Sinha",
        email: "divyanshu@gmail.com",
        phone: "+91 9876543210",
        location: "Bhopal, Madhya Pradesh",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setUser((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSave = () => {
        setIsEditing(false);
    };

    return (
        <div className="min-h-screen bg-[#FFF4E8] dark:bg-[#191919] px-5 lg:px-10 py-12 transition-colors duration-300">

            <div className="max-w-7xl mx-auto">

                {/* Page Heading */}
                <div className="mb-10">
                    <p className="text-[#FF6B35] text-sm font-semibold uppercase tracking-wider">
                        Account Settings
                    </p>

                    <h1 className="text-3xl md:text-4xl font-bold text-[#29211D] dark:text-[#FFF4E8] mt-2">
                        My <span className="text-[#FF6B35]">Profile</span>
                    </h1>

                    <p className="text-[#66564D] dark:text-[#C7C0B8] mt-2">
                        Manage your personal information and account details.
                    </p>
                </div>

                {/* Profile Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left Profile Card */}
                    <div className="bg-white dark:bg-[#343434] rounded-2xl border border-[#E9D9CC] dark:border-[#414141] shadow-sm p-7 h-fit">

                        <div className="flex flex-col items-center text-center">

                            {/* Profile Image */}
                            <div className="relative">

                                <div className="w-32 h-32 rounded-full p-1 border-2 border-[#FF6B35]">
                                    <img
                                        src="https://i.pravatar.cc/300?img=12"
                                        alt="Profile"
                                        className="w-full h-full rounded-full object-cover"
                                    />
                                </div>

                                <button
                                    type="button"
                                    aria-label="Change profile photo"
                                    className="absolute bottom-1 right-1 w-9 h-9 rounded-full bg-[#FF6B35] text-white flex items-center justify-center border-4 border-white dark:border-[#343434] hover:bg-[#E85D2A] transition-colors"
                                >
                                    <Camera size={16} />
                                </button>

                            </div>

                            <h2 className="text-xl font-bold text-[#29211D] dark:text-[#FFF4E8] mt-5">
                                {user.name}
                            </h2>

                            <p className="text-[#66564D] dark:text-[#C7C0B8] text-sm mt-1">
                                {user.email}
                            </p>

                            <span className="mt-4 inline-flex items-center gap-2 bg-[#F7C59F]/30 dark:bg-[#FF6B35]/15 text-[#E85D2A] dark:text-[#FF9A72] px-4 py-2 rounded-full text-xs font-semibold">
                                <ShieldCheck size={15} />
                                Premium Member
                            </span>

                        </div>

                        <div className="border-t border-[#E9D9CC] dark:border-[#414141] my-7" />

                        {/* Profile Details */}
                        <div className="space-y-5">

                            <div className="flex items-center gap-3 text-[#66564D] dark:text-[#C7C0B8]">
                                <Mail size={18} className="text-[#FF6B35] shrink-0" />
                                <span className="text-sm truncate">{user.email}</span>
                            </div>

                            <div className="flex items-center gap-3 text-[#66564D] dark:text-[#C7C0B8]">
                                <Phone size={18} className="text-[#FF6B35] shrink-0" />
                                <span className="text-sm">{user.phone}</span>
                            </div>

                            <div className="flex items-center gap-3 text-[#66564D] dark:text-[#C7C0B8]">
                                <MapPin size={18} className="text-[#FF6B35] shrink-0" />
                                <span className="text-sm">{user.location}</span>
                            </div>

                        </div>

                    </div>

                    {/* Right Content */}
                    <div className="lg:col-span-2 space-y-7">

                        {/* Personal Information */}
                        <div className="bg-white dark:bg-[#343434] rounded-2xl border border-[#E9D9CC] dark:border-[#414141] shadow-sm p-6 md:p-8">

                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

                                <div>
                                    <h2 className="text-xl font-bold text-[#29211D] dark:text-[#FFF4E8]">
                                        Personal Information
                                    </h2>

                                    <p className="text-sm text-[#66564D] dark:text-[#C7C0B8] mt-1">
                                        Update your personal details here.
                                    </p>
                                </div>

                                {!isEditing && (
                                    <button
                                        onClick={() => setIsEditing(true)}
                                        className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#E9D9CC] dark:border-[#55504B] text-[#343434] dark:text-[#FFF4E8] text-sm font-semibold hover:bg-[#FFF4E8] dark:hover:bg-[#414141] transition-colors"
                                    >
                                        <Pencil size={16} className="text-[#FF6B35]" />
                                        Edit Profile
                                    </button>
                                )}

                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                                {/* Full Name */}
                                <div>
                                    <label className="text-sm font-semibold text-[#343434] dark:text-[#FFF4E8]">
                                        Full Name
                                    </label>

                                    <div className="relative mt-2">
                                        <UserRound size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FF6B35]" />

                                        <input
                                            type="text"
                                            name="name"
                                            value={user.name}
                                            onChange={handleChange}
                                            disabled={!isEditing}
                                            className="w-full pl-11 pr-4 py-3 bg-[#FFF4E8] dark:bg-[#191919] border border-[#E9D9CC] dark:border-[#414141] rounded-xl text-sm text-[#29211D] dark:text-[#FFF4E8] outline-none focus:border-[#FF6B35] disabled:opacity-80 transition-colors"
                                        />
                                    </div>
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="text-sm font-semibold text-[#343434] dark:text-[#FFF4E8]">
                                        Email Address
                                    </label>

                                    <div className="relative mt-2">
                                        <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FF6B35]" />

                                        <input
                                            type="email"
                                            name="email"
                                            value={user.email}
                                            onChange={handleChange}
                                            disabled={!isEditing}
                                            className="w-full pl-11 pr-4 py-3 bg-[#FFF4E8] dark:bg-[#191919] border border-[#E9D9CC] dark:border-[#414141] rounded-xl text-sm text-[#29211D] dark:text-[#FFF4E8] outline-none focus:border-[#FF6B35] disabled:opacity-80 transition-colors"
                                        />
                                    </div>
                                </div>

                                {/* Phone */}
                                <div>
                                    <label className="text-sm font-semibold text-[#343434] dark:text-[#FFF4E8]">
                                        Phone Number
                                    </label>

                                    <div className="relative mt-2">
                                        <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FF6B35]" />

                                        <input
                                            type="tel"
                                            name="phone"
                                            value={user.phone}
                                            onChange={handleChange}
                                            disabled={!isEditing}
                                            className="w-full pl-11 pr-4 py-3 bg-[#FFF4E8] dark:bg-[#191919] border border-[#E9D9CC] dark:border-[#414141] rounded-xl text-sm text-[#29211D] dark:text-[#FFF4E8] outline-none focus:border-[#FF6B35] disabled:opacity-80 transition-colors"
                                        />
                                    </div>
                                </div>

                                {/* Location */}
                                <div>
                                    <label className="text-sm font-semibold text-[#343434] dark:text-[#FFF4E8]">
                                        Location
                                    </label>

                                    <div className="relative mt-2">
                                        <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FF6B35]" />

                                        <input
                                            type="text"
                                            name="location"
                                            value={user.location}
                                            onChange={handleChange}
                                            disabled={!isEditing}
                                            className="w-full pl-11 pr-4 py-3 bg-[#FFF4E8] dark:bg-[#191919] border border-[#E9D9CC] dark:border-[#414141] rounded-xl text-sm text-[#29211D] dark:text-[#FFF4E8] outline-none focus:border-[#FF6B35] disabled:opacity-80 transition-colors"
                                        />
                                    </div>
                                </div>

                            </div>

                            {/* Edit Actions */}
                            {isEditing && (
                                <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-[#E9D9CC] dark:border-[#414141]">

                                    <button
                                        onClick={() => setIsEditing(false)}
                                        className="flex items-center gap-2 px-5 py-3 rounded-xl border border-[#E9D9CC] dark:border-[#55504B] text-[#66564D] dark:text-[#C7C0B8] text-sm font-semibold hover:bg-[#FFF4E8] dark:hover:bg-[#414141] transition"
                                    >
                                        <X size={17} />
                                        Cancel
                                    </button>

                                    <button
                                        onClick={handleSave}
                                        className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FF6B35] text-white text-sm font-semibold hover:bg-[#E85D2A] transition-colors shadow-md shadow-[#FF6B35]/20"
                                    >
                                        <Save size={17} />
                                        Save Changes
                                    </button>

                                </div>
                            )}

                        </div>

                        {/* Account Security */}
                        <div className="bg-white dark:bg-[#343434] rounded-2xl border border-[#E9D9CC] dark:border-[#414141] shadow-sm p-6 md:p-8">

                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-11 h-11 bg-[#F7C59F]/30 dark:bg-[#FF6B35]/15 rounded-xl flex items-center justify-center">
                                    <LockKeyhole size={21} className="text-[#FF6B35]" />
                                </div>

                                <div>
                                    <h2 className="text-lg font-bold text-[#29211D] dark:text-[#FFF4E8]">
                                        Account Security
                                    </h2>

                                    <p className="text-sm text-[#66564D] dark:text-[#C7C0B8]">
                                        Keep your account protected.
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#FFF4E8] dark:bg-[#191919] border border-[#E9D9CC] dark:border-[#414141]">

                                <div>
                                    <p className="font-semibold text-[#29211D] dark:text-[#FFF4E8] text-sm">
                                        Password
                                    </p>

                                    <p className="text-xs text-[#66564D] dark:text-[#C7C0B8] mt-1">
                                        Manage your account password.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    className="text-[#FF6B35] text-sm font-semibold hover:text-[#E85D2A] transition"
                                >
                                    Change Password
                                </button>

                            </div>

                        </div>

                        {/* Booking Shortcut */}
                        <div className="bg-[#191919] border border-[#414141] rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-5 relative overflow-hidden">

                            {/* Decorative Glow */}
                            <div className="absolute -right-10 -top-16 w-40 h-40 bg-[#FF6B35]/20 rounded-full blur-3xl" />

                            <div className="flex items-center gap-4 relative z-10">

                                <div className="w-12 h-12 rounded-xl bg-[#343434] flex items-center justify-center">
                                    <CarFront size={25} className="text-[#FF6B35]" />
                                </div>

                                <div>
                                    <h3 className="font-bold text-[#FFF4E8]">
                                        Ready for your next trip?
                                    </h3>

                                    <p className="text-sm text-[#C7C0B8] mt-1">
                                        Find your perfect ride today.
                                    </p>
                                </div>

                            </div>

                            <Link
                                to="/cars"
                                className="shrink-0 relative z-10 bg-[#FF6B35] text-white px-5 py-3 rounded-xl text-sm font-semibold hover:bg-[#E85D2A] transition-colors"
                            >
                                Explore Cars
                            </Link>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Profile;
