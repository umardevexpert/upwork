"use client";

import React from "react";

const ConsultationSection = () => {
    const categories = ["Ecommerce Development", "IT Support & Services", "Web Programming", "Website Builders & CMS", "WordPress"];
    const visibleCategories = categories.slice(0, 2);
    const remainingCount = categories.length - visibleCategories.length;

    return (
        <div className="mt-8">
            <h2 className="text-[20px] font-medium tracking-[0.4px] text-[#001e00] mb-3">Book a consultation</h2>
            <div className="border border-[#d5e0d5] rounded-lg p-4 md:p-5 hover:bg-[#f9f9f9] transition-colors cursor-pointer group shadow-sm bg-white">
                {/* Mobile Layout */}
                <div className="flex flex-col md:hidden">
                    {/* Illustration */}
                    <div className="flex justify-center mb-4">
                        <img
                            src="/consultation-illustration-v2.png"
                            alt="Consultation"
                            className="w-[200px] h-auto object-contain"
                        />
                    </div>

                    {/* Service Title */}
                    <h3 className="text-[20px] font-[500] tracking-[0.3px] text-[#181818] mb-3">
                        Development & IT Consultation
                    </h3>

                    {/* Pricing with Video Icon */}
                    <div className="flex items-center gap-2 mb-4 text-[#5e6d55]">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#5e6d55]">
                            <path d="M15 10L20 6V18L15 14V10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M4 6H12C13.1046 6 14 6.89543 14 8V16C14 17.1046 13.1046 18 12 18H4C2.89543 18 2 17.1046 2 16V8C2 6.89543 2.89543 6 4 6Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span className="text-[16px] font-[500] tracking-[0.48px] text-[#676767]">$30 per 30 min Zoom meeting</span>
                    </div>

                    {/* Category Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                        {visibleCategories.map((tag, index) => (
                            <span key={index} className="bg-[#F1F1F1] text-[#181818] px-3 py-1.5 rounded-full text-[14px] tracking-[0.48px] font-medium">
                                {tag}
                            </span>
                        ))}
                        {remainingCount > 0 && (
                            <span className="bg-[#F1F1F1] text-[#181818] px-3 py-1.5 rounded-full text-[14px] tracking-[0.48px] font-medium">
                                +{remainingCount}
                            </span>
                        )}
                    </div>

                    {/* Book Button */}
                    <a
                        href="https://calendly.com/umardevexpert"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-[calc(100%-8px)] mx-auto bg-white text-[#14A800] font-medium tracking-[0.48px] px-4 py-2 rounded-lg text-center hover:bg-[#f2f7f2] transition-colors border-2 border-[#14A800] text-[16px]"
                    >
                        Book a consultation
                    </a>
                </div>

                {/* Desktop Layout */}
                <div className="hidden md:flex flex-row gap-5 items-start">
                    <div className="shrink-0 mt-1 w-auto flex justify-start">
                        <img
                            src="/consultation-illustration-v2.png"
                            alt="Consultation"
                            className="w-[160px] h-auto object-contain"
                        />
                    </div>
                    <div className="flex-1">
                        <div className="flex flex-row justify-between items-start gap-0">
                            <h3 className="text-[20px] font-[500] tracking-[0.3px] text-[#181818]">
                                Development & IT Consultation
                            </h3>
                            <a
                                href="https://calendly.com/umardevexpert"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-[6px] border-2 border-[#14A800] text-[#108a00] font-medium tracking-[0.1px] px-3 py-1 text-[14px] hover:bg-[#f2f9f2] transition-colors whitespace-nowrap ml-4"
                            >
                                Book a consultation
                            </a>
                        </div>

                        <div className="flex items-center gap-2 mt-1 mb-4 text-[#5e6d55]">
                            <svg width="35" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#5e6d55]">
                                <path d="M15 10L20 6V18L15 14V10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M4 6H12C13.1046 6 14 6.89543 14 8V16C14 17.1046 13.1046 18 12 18H4C2.89543 18 2 17.1046 2 16V8C2 6.89543 2.89543 6 4 6Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span className="text-[16px] font-[500] tracking-[0.48px] text-[#676767]">$100 per 30 min Zoom meeting</span>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {categories.map((tag, index) => (
                                <span key={index} className="bg-[#F1F1F1] text-[#181818] px-3 py-1 rounded-full text-[14px] tracking-[0.48px] font-medium hover:bg-[#e4ebe4] transition-colors">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConsultationSection;
