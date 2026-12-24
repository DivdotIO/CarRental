
import React from "react";
import {
    CalendarCheck,
    CheckCircle,
    Tag,
    X,
    CheckCheck,
} from "lucide-react";

const Notification = ({ onClose }) => {

    const notifications = [
        {
            id: 1,
            title: "Booking Confirmed",
            message: "Your car booking has been confirmed successfully.",
            time: "2 minutes ago",
            icon: CalendarCheck,
            color: "text-[#FF6B35]",
            bg: "bg-[#F7C59F]/30 dark:bg-[#FF6B35]/15",
            unread: true,
        },
        {
            id: 2,
            title: "Payment Successful",
            message: "Your payment has been received successfully.",
            time: "1 hour ago",
            icon: CheckCircle,
            color: "text-[#E85D2A]",
            bg: "bg-[#E85D2A]/10 dark:bg-[#E85D2A]/15",
            unread: true,
        },
        {
            id: 3,
            title: "Special Offer",
            message: "Get 10% off on your next car booking.",
            time: "Yesterday",
            icon: Tag,
            color: "text-[#FF6B35]",
            bg: "bg-[#F7C59F]/30 dark:bg-[#FF6B35]/15",
            unread: true,
        },
    ];

    return (
        <div className="absolute right-0 top-14 w-[350px] max-w-[calc(100vw-32px)] bg-white dark:bg-[#343434] rounded-2xl border border-[#E9D9CC] dark:border-[#414141] shadow-2xl z-[100] overflow-hidden transition-colors duration-300">

            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E9D9CC] dark:border-[#414141]">

                <div>
                    <div className="flex items-center gap-2">
                        <h2 className="text-lg font-bold text-[#29211D] dark:text-[#FFF4E8]">
                            Notifications
                        </h2>

                        <span className="text-[10px] font-bold bg-[#FF6B35] text-white px-2 py-0.5 rounded-full">
                            3 NEW
                        </span>
                    </div>

                    <p className="text-xs text-[#A8998D] mt-1">
                        You have 3 unread notifications
                    </p>
                </div>

                <button
                    onClick={onClose}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[#66564D] dark:text-[#C7C0B8] hover:bg-[#F7C59F]/30 dark:hover:bg-[#414141] transition"
                    aria-label="Close notifications"
                >
                    <X size={18} />
                </button>

            </div>

            {/* Notification List */}
            <div className="max-h-[350px] overflow-y-auto">

                {notifications.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={item.id}
                            className="flex items-start gap-3 px-5 py-4 border-b border-[#E9D9CC]/70 dark:border-[#414141] hover:bg-[#FFF4E8] dark:hover:bg-[#292929] transition cursor-pointer"
                        >

                            {/* Icon */}
                            <div className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center ${item.bg}`}>
                                <Icon size={20} className={item.color} />
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">

                                <div className="flex items-center justify-between gap-2">
                                    <h3 className="text-sm font-semibold text-[#29211D] dark:text-[#FFF4E8]">
                                        {item.title}
                                    </h3>

                                    {item.unread && (
                                        <span className="w-2 h-2 rounded-full bg-[#FF6B35] shrink-0" />
                                    )}
                                </div>

                                <p className="text-xs text-[#66564D] dark:text-[#C7C0B8] mt-1 leading-relaxed">
                                    {item.message}
                                </p>

                                <p className="text-[11px] text-[#A8998D] mt-2">
                                    {item.time}
                                </p>

                            </div>

                        </div>
                    );
                })}

            </div>

            {/* Footer */}
            <button
                onClick={onClose}
                className="w-full py-3 flex items-center justify-center gap-2 text-sm font-semibold text-[#FF6B35] hover:bg-[#F7C59F]/20 dark:hover:bg-[#292929] transition"
            >
                <CheckCheck size={17} />
                Close Notifications
            </button>

        </div>
    );
};

export default Notification;
