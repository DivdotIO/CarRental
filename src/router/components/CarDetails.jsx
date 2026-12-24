
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import {
    ArrowLeft,
    ArrowRight,
    Fuel,
    Users,
    Settings2,
    CalendarDays,
    ShieldCheck,
    CheckCircle2,
    CarFront,
} from "lucide-react";

const CarDetails = () => {
    const { id } = useParams();

    const [car, setCar] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedImage, setSelectedImage] = useState("");

    // Fetch Car Details
    useEffect(() => {
        const fetchCarDetails = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await axios.get(
                    `http://localhost:8080/api/v1/cars/${id}`
                );

                const carData = response.data.data;

                setCar(carData);
                setSelectedImage(carData.carImages?.[0]?.imageUrl || "");
            } catch (error) {
                console.log(error);
                setError("Unable to fetch car details. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchCarDetails();
    }, [id]);

    // Loading State
    if (loading) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#FFF4E8] dark:bg-[#191919]">
                <div className="w-12 h-12 border-4 border-[#FF6B35] border-t-transparent rounded-full animate-spin" />
                <p className="text-[#66564D] dark:text-[#C7C0B8] mt-4 font-medium">
                    Preparing your ride...
                </p>
            </div>
        );
    }

    // Error State
    if (error || !car.carId) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center px-5 text-center bg-[#FFF4E8] dark:bg-[#191919]">
                <div className="w-20 h-20 rounded-2xl bg-[#F7C59F]/30 flex items-center justify-center">
                    <CarFront size={45} className="text-[#FF6B35]" />
                </div>

                <h2 className="text-2xl font-black text-[#29211D] dark:text-[#FFF4E8] mt-5">
                    Car Not Found
                </h2>

                <p className="text-[#66564D] dark:text-[#C7C0B8] mt-2">
                    {error || "The requested car could not be found."}
                </p>

                <Link
                    to="/cars"
                    className="mt-6 bg-[#FF6B35] text-[#191919] px-6 py-3 rounded-xl font-bold hover:bg-[#E85D2A] transition"
                >
                    Browse Cars
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FFF4E8] dark:bg-[#191919] px-5 md:px-10 lg:px-16 py-10 transition-colors duration-300">

            {/* Back Navigation */}
            <Link
                to="/cars"
                className="inline-flex items-center gap-2 text-[#66564D] dark:text-[#C7C0B8] hover:text-[#FF6B35] font-semibold text-sm transition mb-8"
            >
                <ArrowLeft size={18} />
                Back to Cars
            </Link>

            {/* Page Heading */}
            <div className="mb-8">
                <div className="flex items-center gap-2 mb-3">
                    <span className="w-8 h-[2px] bg-[#FF6B35]" />
                    <p className="text-[#E85D2A] font-bold text-sm uppercase tracking-[0.2em]">
                        {car.brand}
                    </p>
                </div>

                <h1 className="text-3xl md:text-5xl font-black text-[#29211D] dark:text-[#FFF4E8] tracking-tight">
                    {car.model}
                </h1>

                <p className="text-[#66564D] dark:text-[#C7C0B8] mt-3">
                    Explore every detail of your next driving experience.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Side - Images and Specifications */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Main Image */}
                    <div className="bg-white dark:bg-[#262626] rounded-3xl border border-[#E9D9CC] dark:border-[#414141] overflow-hidden shadow-sm">

                        <div className="h-64 md:h-[430px] bg-[#F7C59F]/30 dark:bg-[#343434] relative">
                            {selectedImage ? (
                                <img
                                    src={selectedImage}
                                    alt={`${car.brand} ${car.model}`}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <CarFront size={70} className="text-[#FF6B35]" />
                                </div>
                            )}

                            <div className="absolute top-5 left-5 bg-[#191919]/85 text-[#FFF4E8] px-4 py-2 rounded-full text-xs font-bold tracking-wider">
                                PREMIUM COLLECTION
                            </div>
                        </div>

                        {/* Image Gallery */}
                        {car.carImages?.length > 1 && (
                            <div className="p-4 flex gap-3 overflow-x-auto">
                                {car.carImages.map((image, index) => (
                                    <button
                                        key={image.imageId || index}
                                        onClick={() => setSelectedImage(image.imageUrl)}
                                        className={`w-24 h-20 shrink-0 rounded-xl overflow-hidden border-2 transition ${selectedImage === image.imageUrl
                                                ? "border-[#FF6B35] scale-95"
                                                : "border-transparent hover:border-[#F7C59F]"
                                            }`}
                                    >
                                        <img
                                            src={image.imageUrl}
                                            alt={`Car view ${index + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Car Overview */}
                    <div className="bg-white dark:bg-[#262626] rounded-3xl border border-[#E9D9CC] dark:border-[#414141] p-6 md:p-8 shadow-sm">

                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-11 h-11 rounded-xl bg-[#F7C59F]/30 dark:bg-[#453027] flex items-center justify-center">
                                <CarFront className="text-[#FF6B35]" size={23} />
                            </div>

                            <h2 className="text-xl font-bold text-[#29211D] dark:text-[#FFF4E8]">
                                Vehicle Overview
                            </h2>
                        </div>

                        <p className="text-[#66564D] dark:text-[#C7C0B8] text-sm leading-7">
                            {car.description ||
                                `Experience the comfort and performance of the ${car.brand} ${car.model}. A great choice for your next journey.`}
                        </p>
                    </div>

                    {/* Specifications */}
                    <div className="bg-white dark:bg-[#262626] rounded-3xl border border-[#E9D9CC] dark:border-[#414141] p-6 md:p-8 shadow-sm">

                        <div className="flex items-center justify-between mb-7">
                            <h2 className="text-xl font-bold text-[#29211D] dark:text-[#FFF4E8]">
                                Car Specifications
                            </h2>

                            <span className="text-xs text-[#E85D2A] font-bold tracking-wider">
                                TECHNICAL DETAILS
                            </span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">

                            {/* Brand */}
                            <div className="p-4 bg-[#FFF4E8] dark:bg-[#343434] rounded-2xl border border-[#E9D9CC] dark:border-transparent hover:border-[#FF6B35] transition">
                                <CarFront className="text-[#FF6B35]" size={23} />
                                <p className="text-xs text-[#99877B] mt-4">Brand</p>
                                <p className="font-bold text-[#29211D] dark:text-[#FFF4E8] mt-1">
                                    {car.brand}
                                </p>
                            </div>

                            {/* Model */}
                            <div className="p-4 bg-[#FFF4E8] dark:bg-[#343434] rounded-2xl border border-[#E9D9CC] dark:border-transparent hover:border-[#FF6B35] transition">
                                <CarFront className="text-[#FF6B35]" size={23} />
                                <p className="text-xs text-[#99877B] mt-4">Model</p>
                                <p className="font-bold text-[#29211D] dark:text-[#FFF4E8] mt-1">
                                    {car.model}
                                </p>
                            </div>

                            {/* Fuel */}
                            {car.fuelType && (
                                <div className="p-4 bg-[#FFF4E8] dark:bg-[#343434] rounded-2xl border border-[#E9D9CC] dark:border-transparent hover:border-[#FF6B35] transition">
                                    <Fuel className="text-[#FF6B35]" size={23} />
                                    <p className="text-xs text-[#99877B] mt-4">Fuel Type</p>
                                    <p className="font-bold text-[#29211D] dark:text-[#FFF4E8] mt-1">
                                        {car.fuelType}
                                    </p>
                                </div>
                            )}

                            {/* Seating */}
                            {car.seatingCapacity && (
                                <div className="p-4 bg-[#FFF4E8] dark:bg-[#343434] rounded-2xl border border-[#E9D9CC] dark:border-transparent hover:border-[#FF6B35] transition">
                                    <Users className="text-[#FF6B35]" size={23} />
                                    <p className="text-xs text-[#99877B] mt-4">Seating Capacity</p>
                                    <p className="font-bold text-[#29211D] dark:text-[#FFF4E8] mt-1">
                                        {car.seatingCapacity} Seats
                                    </p>
                                </div>
                            )}

                            {/* Transmission */}
                            {car.transmission && (
                                <div className="p-4 bg-[#FFF4E8] dark:bg-[#343434] rounded-2xl border border-[#E9D9CC] dark:border-transparent hover:border-[#FF6B35] transition">
                                    <Settings2 className="text-[#FF6B35]" size={23} />
                                    <p className="text-xs text-[#99877B] mt-4">Transmission</p>
                                    <p className="font-bold text-[#29211D] dark:text-[#FFF4E8] mt-1">
                                        {car.transmission}
                                    </p>
                                </div>
                            )}

                        </div>
                    </div>
                </div>

                {/* Right Side - Booking Card */}
                <div className="lg:col-span-1">

                    <div className="bg-white dark:bg-[#262626] rounded-3xl border border-[#E9D9CC] dark:border-[#414141] p-6 md:p-7 shadow-lg lg:sticky lg:top-28">

                        {/* Booking Card Heading */}
                        <div className="flex items-center gap-2 mb-6">
                            <span className="w-2 h-2 rounded-full bg-[#FF6B35]" />
                            <p className="text-xs font-bold tracking-[0.2em] text-[#66564D] dark:text-[#C7C0B8]">
                                BOOK YOUR RIDE
                            </p>
                        </div>

                        {/* Price */}
                        <p className="text-sm text-[#66564D] dark:text-[#C7C0B8]">
                            Rental Price
                        </p>

                        <div className="flex items-baseline gap-2 mt-2">
                            <h2 className="text-3xl md:text-4xl font-black text-[#FF6B35]">
                                ₹{Number(car.dailyRentalPrice).toLocaleString("en-IN")}
                            </h2>

                            <span className="text-[#99877B] text-sm">/ day</span>
                        </div>

                        <div className="h-px bg-[#E9D9CC] dark:bg-[#414141] my-7" />

                        {/* Booking Features */}
                        <div className="space-y-6">

                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 rounded-xl bg-[#F7C59F]/30 dark:bg-[#453027] flex items-center justify-center shrink-0">
                                    <CalendarDays className="text-[#FF6B35]" size={21} />
                                </div>

                                <div>
                                    <p className="text-sm font-bold text-[#29211D] dark:text-[#FFF4E8]">
                                        Flexible Booking
                                    </p>
                                    <p className="text-xs text-[#99877B] mt-1">
                                        Choose your preferred dates
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 rounded-xl bg-[#F7C59F]/30 dark:bg-[#453027] flex items-center justify-center shrink-0">
                                    <ShieldCheck className="text-[#FF6B35]" size={21} />
                                </div>

                                <div>
                                    <p className="text-sm font-bold text-[#29211D] dark:text-[#FFF4E8]">
                                        Secure Booking
                                    </p>
                                    <p className="text-xs text-[#99877B] mt-1">
                                        Safe and reliable experience
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 rounded-xl bg-[#F7C59F]/30 dark:bg-[#453027] flex items-center justify-center shrink-0">
                                    <CheckCircle2 className="text-[#FF6B35]" size={21} />
                                </div>

                                <div>
                                    <p className="text-sm font-bold text-[#29211D] dark:text-[#FFF4E8]">
                                        Premium Experience
                                    </p>
                                    <p className="text-xs text-[#99877B] mt-1">
                                        Enjoy your journey with comfort
                                    </p>
                                </div>
                            </div>

                        </div>

                        <div className="h-px bg-[#E9D9CC] dark:bg-[#414141] my-7" />

                        {/* Booking Button */}
                        <Link
                            to="/mybooking"
                            className="w-full min-h-[52px] bg-[#FF6B35] hover:bg-[#E85D2A] text-[#191919] rounded-xl flex items-center justify-center gap-2 font-bold transition-all duration-300 hover:shadow-lg hover:shadow-[#FF6B35]/20 hover:-translate-y-0.5"
                        >
                            My Bookings
                            <ArrowRight size={18} />
                        </Link>

                        <p className="text-center text-xs text-[#99877B] mt-5 leading-relaxed">
                            Final rental charges may depend on your booking duration.
                        </p>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default CarDetails;
