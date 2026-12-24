
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
    Search,
    CarFront,
    ArrowRight,
    SlidersHorizontal,
    Fuel,
    Users,
} from "lucide-react";

const Cars = () => {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        const fetchCars = async () => {
            try {
                const response = await axios.get(
                    "http://localhost:8080/api/v1/cars"
                );

                setCars(response.data.data.content);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchCars();
    }, []);

    // Search Cars
    const filteredCars = cars.filter((car) =>
        `${car.brand} ${car.model}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    // Loading State
    if (loading) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center bg-[#FFF4E8] dark:bg-[#191919] transition-colors duration-300">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-[#FF6B35] border-t-transparent rounded-full animate-spin mx-auto" />

                    <p className="text-[#66564D] dark:text-[#C7C0B8] mt-4 font-medium">
                        Finding your perfect ride...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FFF4E8] dark:bg-[#191919] px-5 md:px-10 lg:px-16 py-10 transition-colors duration-300">

            {/* Page Heading */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">

                <div>
                    <p className="text-[#FF6B35] font-semibold text-sm uppercase tracking-wider">
                        Find Your Perfect Ride
                    </p>

                    <h1 className="text-3xl md:text-4xl font-bold text-[#29211D] dark:text-[#FFF4E8] mt-2">
                        Explore Our <span className="text-[#FF6B35]">Cars</span>
                    </h1>

                    <p className="text-[#66564D] dark:text-[#C7C0B8] mt-2">
                        Choose from our collection of premium and affordable cars.
                    </p>
                </div>

                <div className="flex items-center gap-2 text-sm text-[#66564D] dark:text-[#C7C0B8]">
                    <CarFront size={20} className="text-[#FF6B35]" />

                    <span>
                        <strong className="text-[#29211D] dark:text-[#FFF4E8]">
                            {cars.length}
                        </strong>{" "}
                        Cars Available
                    </span>
                </div>

            </div>

            {/* Search Section */}
            <div className="bg-white dark:bg-[#343434] rounded-2xl border border-[#E9D9CC] dark:border-[#414141] shadow-sm p-4 mb-10 transition-colors duration-300">

                <div className="flex flex-col sm:flex-row gap-3">

                    <div className="relative flex-1">
                        <Search
                            size={20}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A8998D]"
                        />

                        <input
                            type="text"
                            placeholder="Search by car brand or model..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full h-12 pl-12 pr-4 bg-[#FFF4E8] dark:bg-[#191919] text-[#29211D] dark:text-[#FFF4E8] placeholder:text-[#A8998D] rounded-xl outline-none border border-transparent focus:border-[#FF6B35] transition-colors duration-300 text-sm"
                        />
                    </div>

                    <button className="h-12 px-5 flex items-center justify-center gap-2 rounded-xl border border-[#E9D9CC] dark:border-[#55504B] text-[#343434] dark:text-[#FFF4E8] font-medium text-sm hover:bg-[#FFF4E8] dark:hover:bg-[#414141] transition-colors duration-300">
                        <SlidersHorizontal size={18} className="text-[#FF6B35]" />
                        Filters
                    </button>

                </div>

            </div>

            {/* Cars Grid */}
            {filteredCars.length > 0 ? (

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

                    {filteredCars.map((car) => (

                        <div
                            key={car.carId}
                            className="bg-white dark:bg-[#343434] rounded-2xl overflow-hidden border border-[#E9D9CC] dark:border-[#414141] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
                        >

                            {/* Car Image */}
                            <div className="relative h-56 bg-[#F7C59F]/30 dark:bg-[#292929] overflow-hidden">

                                <img
                                    src={car.carImages?.[0]?.imageUrl}
                                    alt={`${car.brand} ${car.model}`}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />

                                <span className="absolute top-4 left-4 bg-[#FFF4E8]/95 dark:bg-[#191919]/95 backdrop-blur-sm text-[#29211D] dark:text-[#FFF4E8] text-xs font-semibold px-3 py-1.5 rounded-full transition-colors duration-300">
                                    {car.brand}
                                </span>

                            </div>

                            {/* Car Information */}
                            <div className="p-5">

                                <div className="mb-5">
                                    <p className="text-xs text-[#A8998D] font-medium uppercase tracking-wider">
                                        {car.brand}
                                    </p>

                                    <h2 className="text-xl font-bold text-[#29211D] dark:text-[#FFF4E8] mt-1">
                                        {car.model}
                                    </h2>
                                </div>

                                {/* Specifications */}
                                <div className="flex items-center gap-5 text-[#66564D] dark:text-[#C7C0B8] text-sm border-y border-[#E9D9CC] dark:border-[#414141] py-4">

                                    {car.fuelType && (
                                        <div className="flex items-center gap-2">
                                            <Fuel size={17} className="text-[#FF6B35]" />
                                            {car.fuelType}
                                        </div>
                                    )}

                                    {car.seatingCapacity && (
                                        <div className="flex items-center gap-2">
                                            <Users size={17} className="text-[#FF6B35]" />
                                            {car.seatingCapacity} Seats
                                        </div>
                                    )}

                                    {!car.fuelType && !car.seatingCapacity && (
                                        <div className="flex items-center gap-2">
                                            <CarFront size={17} className="text-[#FF6B35]" />
                                            Premium Ride
                                        </div>
                                    )}

                                </div>

                                {/* Price and Details */}
                                <div className="flex items-center justify-between mt-5 gap-3">

                                    <div>
                                        <p className="text-xs text-[#A8998D]">
                                            Starting from
                                        </p>

                                        <div className="flex items-baseline gap-1 mt-1">
                                            <span className="text-2xl font-bold text-[#FF6B35]">
                                                ₹{Number(car.dailyRentalPrice).toLocaleString("en-IN")}
                                            </span>

                                            <span className="text-sm text-[#A8998D]">
                                                / day
                                            </span>
                                        </div>
                                    </div>

                                    <Link
                                        to={String(car.carId)}
                                        className="flex items-center gap-2 bg-[#FF6B35] hover:bg-[#E85D2A] text-white px-4 py-3 rounded-xl text-sm font-semibold transition-all shadow-sm hover:shadow-md"
                                    >
                                        Details
                                        <ArrowRight size={16} />
                                    </Link>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            ) : (

                /* Empty State */
                <div className="bg-white dark:bg-[#343434] rounded-2xl border border-[#E9D9CC] dark:border-[#414141] p-12 text-center transition-colors duration-300">

                    <CarFront size={45} className="mx-auto text-[#F7C59F]" />

                    <h2 className="text-xl font-bold text-[#29211D] dark:text-[#FFF4E8] mt-4">
                        No Cars Found
                    </h2>

                    <p className="text-[#66564D] dark:text-[#C7C0B8] text-sm mt-2">
                        Try searching with a different brand or model.
                    </p>

                </div>

            )}

        </div>
    );
};

export default Cars;
