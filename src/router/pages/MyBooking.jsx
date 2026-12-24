
import React, { useState } from "react";
import {
    CarFront,
    CalendarDays,
    MapPin,
    ArrowRight,
    X,
    CheckCircle2,
    CircleX,
} from "lucide-react";
import { Link } from "react-router-dom";

const MyBooking = () => {

    // Sample Booking Data
    const [bookings, setBookings] = useState([
        {
            id: "DE-2026-001",
            carName: "BMW 3 Series",
            brand: "BMW",
            image:
                "https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=900",
            pickupDate: "25 Dec 2026",
            returnDate: "28 Dec 2026",
            pickupLocation: "Bhopal Airport",
            price: 12000,
            status: "Upcoming",
        },
        {
            id: "DE-2026-002",
            carName: "Mercedes-Benz C-Class",
            brand: "Mercedes",
            image:
                "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=900",
            pickupDate: "10 Nov 2026",
            returnDate: "13 Nov 2026",
            pickupLocation: "Bhopal Railway Station",
            price: 15000,
            status: "Completed",
        },
        {
            id: "DE-2026-003",
            carName: "Audi A4",
            brand: "Audi",
            image:
                "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?q=80&w=900",
            pickupDate: "05 Oct 2026",
            returnDate: "07 Oct 2026",
            pickupLocation: "Bhopal",
            price: 9000,
            status: "Cancelled",
        },
    ]);

    const [activeTab, setActiveTab] = useState("All");
    const [selectedBooking, setSelectedBooking] = useState(null);

    // Filter Bookings
    const filteredBookings =
        activeTab === "All"
            ? bookings
            : bookings.filter((booking) => booking.status === activeTab);

    // Cancel Booking
    const handleCancel = (id) => {
        setBookings((prev) =>
            prev.map((booking) =>
                booking.id === id
                    ? { ...booking, status: "Cancelled" }
                    : booking
            )
        );

        setSelectedBooking(null);
    };

    // Booking Status Styling
    const getStatusStyle = (status) => {
        switch (status) {
            case "Upcoming":
                return "bg-[#F7C59F]/30 text-[#E85D2A] dark:bg-[#FF6B35]/15 dark:text-[#FF9A72]";

            case "Completed":
                return "bg-[#343434]/10 text-[#343434] dark:bg-[#FFF4E8]/10 dark:text-[#FFF4E8]";

            case "Cancelled":
                return "bg-[#E85D2A]/10 text-[#E85D2A] dark:bg-[#E85D2A]/15 dark:text-[#FF9A72]";

            default:
                return "bg-[#F7C59F]/30 text-[#66564D] dark:bg-[#343434] dark:text-[#C7C0B8]";
        }
    };

    return (
        <div className="min-h-screen bg-[#FFF4E8] dark:bg-[#191919] px-5 lg:px-10 py-12 transition-colors duration-300">

            <div className="max-w-7xl mx-auto">

                {/* Page Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-10">

                    <div>
                        <p className="text-[#FF6B35] text-sm font-semibold uppercase tracking-wider">
                            Your Dashboard
                        </p>

                        <h1 className="text-3xl md:text-4xl font-bold text-[#29211D] dark:text-[#FFF4E8] mt-2">
                            My <span className="text-[#FF6B35]">Bookings</span>
                        </h1>

                        <p className="text-[#66564D] dark:text-[#C7C0B8] mt-2">
                            Track and manage all your car rental bookings.
                        </p>
                    </div>

                    <Link
                        to="/cars"
                        className="flex items-center justify-center gap-2 bg-[#FF6B35] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#E85D2A] transition-all shadow-md shadow-[#FF6B35]/20"
                    >
                        <CarFront size={19} />
                        Book a Car
                    </Link>

                </div>

                {/* Booking Statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">

                    {/* Total Bookings */}
                    <div className="bg-white dark:bg-[#343434] border border-[#E9D9CC] dark:border-[#414141] rounded-2xl p-5 shadow-sm transition-colors duration-300">
                        <div className="flex items-center justify-between">
                            <p className="text-[#66564D] dark:text-[#C7C0B8] text-sm font-medium">
                                Total Bookings
                            </p>

                            <CarFront className="text-[#FF6B35]" size={23} />
                        </div>

                        <h2 className="text-3xl font-bold text-[#29211D] dark:text-[#FFF4E8] mt-3">
                            {bookings.length}
                        </h2>

                        <p className="text-xs text-[#A8998D] mt-2">
                            All your rental activities
                        </p>
                    </div>

                    {/* Upcoming */}
                    <div className="bg-white dark:bg-[#343434] border border-[#E9D9CC] dark:border-[#414141] rounded-2xl p-5 shadow-sm transition-colors duration-300">
                        <div className="flex items-center justify-between">
                            <p className="text-[#66564D] dark:text-[#C7C0B8] text-sm font-medium">
                                Upcoming
                            </p>

                            <CalendarDays className="text-[#FF6B35]" size={23} />
                        </div>

                        <h2 className="text-3xl font-bold text-[#29211D] dark:text-[#FFF4E8] mt-3">
                            {bookings.filter((b) => b.status === "Upcoming").length}
                        </h2>

                        <p className="text-xs text-[#A8998D] mt-2">
                            Your upcoming journeys
                        </p>
                    </div>

                    {/* Completed */}
                    <div className="bg-white dark:bg-[#343434] border border-[#E9D9CC] dark:border-[#414141] rounded-2xl p-5 shadow-sm transition-colors duration-300">
                        <div className="flex items-center justify-between">
                            <p className="text-[#66564D] dark:text-[#C7C0B8] text-sm font-medium">
                                Completed
                            </p>

                            <CheckCircle2 className="text-[#FF6B35]" size={23} />
                        </div>

                        <h2 className="text-3xl font-bold text-[#29211D] dark:text-[#FFF4E8] mt-3">
                            {bookings.filter((b) => b.status === "Completed").length}
                        </h2>

                        <p className="text-xs text-[#A8998D] mt-2">
                            Successfully completed trips
                        </p>
                    </div>

                </div>

                {/* Booking Filters */}
                <div className="flex items-center gap-3 overflow-x-auto pb-2 mb-6">

                    {["All", "Upcoming", "Completed", "Cancelled"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                                activeTab === tab
                                    ? "bg-[#FF6B35] text-white shadow-md shadow-[#FF6B35]/20"
                                    : "bg-white dark:bg-[#343434] text-[#66564D] dark:text-[#C7C0B8] border border-[#E9D9CC] dark:border-[#414141] hover:border-[#FF6B35]"
                            }`}
                        >
                            {tab}
                        </button>
                    ))}

                </div>

                {/* Booking Cards */}
                <div className="space-y-5">

                    {filteredBookings.length > 0 ? (

                        filteredBookings.map((booking) => (

                            <div
                                key={booking.id}
                                className="bg-white dark:bg-[#343434] border border-[#E9D9CC] dark:border-[#414141] rounded-2xl p-5 md:p-6 shadow-sm hover:shadow-lg transition-all duration-300"
                            >

                                <div className="flex flex-col md:flex-row gap-6">

                                    {/* Car Image */}
                                    <div className="w-full md:w-64 h-48 rounded-xl overflow-hidden bg-[#F7C59F]/30 dark:bg-[#292929] shrink-0">
                                        <img
                                            src={booking.image}
                                            alt={booking.carName}
                                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                        />
                                    </div>

                                    {/* Booking Information */}
                                    <div className="flex-1">

                                        <div className="flex flex-wrap items-center justify-between gap-3">

                                            <div>
                                                <p className="text-xs text-[#A8998D] font-medium tracking-wider">
                                                    BOOKING ID: {booking.id}
                                                </p>

                                                <h2 className="text-xl font-bold text-[#29211D] dark:text-[#FFF4E8] mt-2">
                                                    {booking.carName}
                                                </h2>

                                                <p className="text-sm text-[#66564D] dark:text-[#C7C0B8] mt-1">
                                                    {booking.brand}
                                                </p>
                                            </div>

                                            <span
                                                className={`px-4 py-2 rounded-full text-xs font-bold ${getStatusStyle(
                                                    booking.status
                                                )}`}
                                            >
                                                {booking.status}
                                            </span>

                                        </div>

                                        {/* Booking Details */}
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6">

                                            <div className="flex items-start gap-3">
                                                <CalendarDays
                                                    size={19}
                                                    className="text-[#FF6B35] mt-1"
                                                />

                                                <div>
                                                    <p className="text-xs text-[#A8998D]">
                                                        Rental Period
                                                    </p>

                                                    <p className="text-sm font-semibold text-[#29211D] dark:text-[#FFF4E8] mt-1">
                                                        {booking.pickupDate}
                                                    </p>

                                                    <p className="text-xs text-[#66564D] dark:text-[#C7C0B8] mt-1">
                                                        To {booking.returnDate}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-start gap-3">
                                                <MapPin
                                                    size={19}
                                                    className="text-[#FF6B35] mt-1"
                                                />

                                                <div>
                                                    <p className="text-xs text-[#A8998D]">
                                                        Pickup Location
                                                    </p>

                                                    <p className="text-sm font-semibold text-[#29211D] dark:text-[#FFF4E8] mt-1">
                                                        {booking.pickupLocation}
                                                    </p>
                                                </div>
                                            </div>

                                        </div>

                                        {/* Bottom Actions */}
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E9D9CC] dark:border-[#414141] mt-6 pt-5">

                                            <div>
                                                <p className="text-xs text-[#A8998D]">
                                                    Total Rental Amount
                                                </p>

                                                <p className="text-xl font-bold text-[#FF6B35] mt-1">
                                                    ₹{booking.price.toLocaleString("en-IN")}
                                                </p>
                                            </div>

                                            <div className="flex items-center gap-3">

                                                <button
                                                    onClick={() => setSelectedBooking(booking)}
                                                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E9D9CC] dark:border-[#55504B] text-[#343434] dark:text-[#FFF4E8] text-sm font-semibold hover:bg-[#FFF4E8] dark:hover:bg-[#414141] transition-colors"
                                                >
                                                    View Details
                                                    <ArrowRight size={16} className="text-[#FF6B35]" />
                                                </button>

                                                {booking.status === "Upcoming" && (
                                                    <button
                                                        onClick={() => setSelectedBooking(booking)}
                                                        className="px-4 py-2.5 rounded-xl bg-[#E85D2A]/10 text-[#E85D2A] dark:text-[#FF9A72] text-sm font-semibold hover:bg-[#E85D2A]/20 transition-colors"
                                                    >
                                                        Cancel
                                                    </button>
                                                )}

                                            </div>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        ))

                    ) : (

                        /* Empty State */
                        <div className="bg-white dark:bg-[#343434] border border-[#E9D9CC] dark:border-[#414141] rounded-2xl py-16 px-5 text-center transition-colors duration-300">

                            <CarFront size={45} className="mx-auto text-[#F7C59F]" />

                            <h3 className="text-xl font-bold text-[#29211D] dark:text-[#FFF4E8] mt-5">
                                No {activeTab === "All" ? "" : activeTab.toLowerCase()} bookings found
                            </h3>

                            <p className="text-[#66564D] dark:text-[#C7C0B8] text-sm mt-2">
                                Your bookings will appear here once you book a car.
                            </p>

                            <Link
                                to="/cars"
                                className="inline-flex items-center gap-2 mt-6 bg-[#FF6B35] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#E85D2A] transition"
                            >
                                Explore Cars
                                <ArrowRight size={17} />
                            </Link>

                        </div>

                    )}

                </div>

            </div>

            {/* Booking Details / Cancel Modal */}
            {selectedBooking && (

                <div className="fixed inset-0 z-[100] bg-[#191919]/70 backdrop-blur-sm flex items-center justify-center p-5">

                    <div className="bg-white dark:bg-[#343434] rounded-2xl w-full max-w-md p-6 shadow-2xl border border-[#E9D9CC] dark:border-[#414141] transition-colors duration-300">

                        <div className="flex items-center justify-between mb-5">

                            <div>
                                <p className="text-xs text-[#FF6B35] font-semibold uppercase tracking-wider">
                                    DriveEase
                                </p>

                                <h2 className="text-xl font-bold text-[#29211D] dark:text-[#FFF4E8] mt-1">
                                    Booking Details
                                </h2>
                            </div>

                            <button
                                onClick={() => setSelectedBooking(null)}
                                className="w-9 h-9 flex items-center justify-center rounded-lg text-[#66564D] dark:text-[#C7C0B8] hover:bg-[#F7C59F]/30 dark:hover:bg-[#414141] transition"
                                aria-label="Close details"
                            >
                                <X size={20} />
                            </button>

                        </div>

                        <img
                            src={selectedBooking.image}
                            alt={selectedBooking.carName}
                            className="w-full h-44 object-cover rounded-xl"
                        />

                        <h3 className="text-lg font-bold text-[#29211D] dark:text-[#FFF4E8] mt-4">
                            {selectedBooking.carName}
                        </h3>

                        <p className="text-sm text-[#66564D] dark:text-[#C7C0B8] mt-1">
                            Booking ID: {selectedBooking.id}
                        </p>

                        <div className="bg-[#FFF4E8] dark:bg-[#191919] rounded-xl p-4 mt-5 space-y-3 transition-colors duration-300">

                            <div className="flex justify-between text-sm">
                                <span className="text-[#66564D] dark:text-[#C7C0B8]">
                                    Pickup
                                </span>

                                <span className="font-semibold text-[#29211D] dark:text-[#FFF4E8]">
                                    {selectedBooking.pickupDate}
                                </span>
                            </div>

                            <div className="flex justify-between text-sm">
                                <span className="text-[#66564D] dark:text-[#C7C0B8]">
                                    Return
                                </span>

                                <span className="font-semibold text-[#29211D] dark:text-[#FFF4E8]">
                                    {selectedBooking.returnDate}
                                </span>
                            </div>

                            <div className="flex justify-between text-sm">
                                <span className="text-[#66564D] dark:text-[#C7C0C0]">
                                    Total Amount
                                </span>

                                <span className="font-bold text-[#FF6B35]">
                                    ₹{selectedBooking.price.toLocaleString("en-IN")}
                                </span>
                            </div>

                            <div className="flex justify-between text-sm">
                                <span className="text-[#66564D] dark:text-[#C7C0B8]">
                                    Status
                                </span>

                                <span className={`font-semibold ${selectedBooking.status === "Upcoming"
                                    ? "text-[#E85D2A] dark:text-[#FF9A72]"
                                    : selectedBooking.status === "Completed"
                                        ? "text-[#66564D] dark:text-[#FFF4E8]"
                                        : "text-[#E85D2A] dark:text-[#FF9A72]"
                                    }`}>
                                    {selectedBooking.status}
                                </span>
                            </div>

                        </div>

                        {selectedBooking.status === "Upcoming" && (
                            <button
                                onClick={() => handleCancel(selectedBooking.id)}
                                className="w-full mt-5 bg-[#E85D2A]/10 text-[#E85D2A] dark:text-[#FF9A72] py-3 rounded-xl font-semibold hover:bg-[#E85D2A]/20 transition-colors"
                            >
                                Confirm Cancellation
                            </button>
                        )}

                        <button
                            onClick={() => setSelectedBooking(null)}
                            className="w-full mt-3 border border-[#E9D9CC] dark:border-[#55504B] text-[#343434] dark:text-[#FFF4E8] py-3 rounded-xl font-semibold hover:bg-[#FFF4E8] dark:hover:bg-[#414141] transition"
                        >
                            Close
                        </button>

                    </div>

                </div>

            )}

        </div>
    );
};

export default MyBooking;
