"use client";

import React, { useState } from "react";
import Image from "next/image";

// ==========================================
// TESTIMONIALS SECTION STYLES
// ==========================================
const STYLES = {
    SECTION_HEADER: "text-[28px] font-[500] text-[#181818] mb-0 lineHeight:'31px",
    SECTION_SUBTITLE: "text-[16px] font-[500] text-[#181818] mb-6 mt-0 lineHeight:'24px",
    TESTIMONIAL_CARD: "bg-white border border-[#e4ebe4] rounded-lg p-6 mb-4",
    TESTIMONIAL_TEXT: "text-[16px] font-[400] tracking-[0.48px] text-[#181818] leading-relaxed mb-4",
    CLIENT_INFO_CONTAINER: "flex items-start gap-3",
    AVATAR: "w-12 h-12 rounded-full bg-[#e4ebe4] flex items-center justify-center text-[#5e6d55] font-medium",
    CLIENT_NAME: "text-[16px] font-medium tracking-[0.48px] text-[#181818]",
    CLIENT_TITLE: "text-[14px] font-[400] tracking-[0.48px] text-[#5e6d55]",
    PROJECT_INFO: "text-[16px] font-[500] tracking-[0.48px] text-[#181818] flex items-center gap-2 mt-1",
    VERIFIED_BADGE: "flex items-center gap-1 text-[#676767]",
    PAGINATION_CONTAINER: "flex justify-center items-center gap-4 mt-6",
    PAGE_BUTTON: "w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#f2f7f2] transition-colors disabled:opacity-30 disabled:cursor-not-allowed",
    PAGE_INFO: "text-[14px] text-[#5e6d55]",
};

interface Testimonial {
    id: number;
    text: string;
    clientName: string;
    clientTitle: string;
    projectType: string;
    date: string;
    verified: boolean;
    avatar?: string; // Optional avatar image path
}

const Testimonials = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 1;

    const testimonials: Testimonial[] = [
        {
            id: 1,
            text: "Umar was a pleasure to work with. He handled my Chromium browser project and built custom solutions from scratch. He’s experienced in extensions, full-stack website, and app development, and knows how to deliver exactly what’s needed without constant instructions. Umar works well independently and within a team. Highly recommended for anyone looking for a Chromium and full-stack expert.",
            clientName: "Shafiq S.",
            clientTitle: "Founder of SAIQIC",
            projectType: "Chromium browser project",
            date: "Apr 2025",
            verified: true,
            avatar: "/assets/shafique.png",
        },
        {
            id: 2,
            text: "Working with Umar was a great experience.He delivered high quality work and understood the requirements quickly.Everything moved smoothly and efficiently from start to finish.Would definitely recommend him for browser or development projects.",
            clientName: "John D.",
            clientTitle: "CEO of TechStart",
            projectType: "Full Stack Web Development",
            date: "Mar 2025",
            verified: true,
            avatar: "/assets/john-d.jpg",
        },
    ];

    const totalPages = Math.ceil(testimonials.length / ITEMS_PER_PAGE);
    const currentTestimonial = testimonials[currentPage - 1];

    const handlePrevPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    };

    const handleNextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1);
        }
    };

    return (
        <div className="mt-0 md:border md:border-gray-200 bg-white px-2 py-2 rounded-lg mt-5 pt-8 pb-8 pl-0 pr-0 bg-white md:border-t md:border-[#e4ebe4]">
            <div className="max-w-[1104px] mx-auto px-[15px] md:px-9">
                <h2 className={STYLES.SECTION_HEADER}>Testimonials</h2>
                <p className={STYLES.SECTION_SUBTITLE}>Endorsements from past clients</p>

                {currentTestimonial && (
                    <div>
                        <p className={STYLES.TESTIMONIAL_TEXT}>"{currentTestimonial.text}"</p>

                        <div className={STYLES.CLIENT_INFO_CONTAINER}>
                            {currentTestimonial.avatar ? (
                                <Image
                                    src={currentTestimonial.avatar}
                                    alt={currentTestimonial.clientName}
                                    width={48}
                                    height={48}
                                    className="w-12 h-12 rounded-full object-cover"
                                />
                            ) : (
                                <div className={STYLES.AVATAR}>
                                    {currentTestimonial.clientName.charAt(0)}
                                </div>
                            )}
                            <div>
                                <div className={STYLES.CLIENT_NAME}>
                                    {currentTestimonial.clientName} | {currentTestimonial.clientTitle}
                                </div>
                                <div className={STYLES.PROJECT_INFO}>
                                    {currentTestimonial.projectType} {currentTestimonial.date}
                                    {currentTestimonial.verified && (
                                        <span className={STYLES.VERIFIED_BADGE}>
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#181818]">
                                                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                            <span className="text-[#676767]">Verified</span>
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {totalPages > 1 && (
                    <div className={STYLES.PAGINATION_CONTAINER}>
                        <button
                            onClick={handlePrevPage}
                            disabled={currentPage === 1}
                            className={STYLES.PAGE_BUTTON}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>

                        <span className={STYLES.PAGE_INFO}>
                            {currentPage} / {totalPages}
                        </span>

                        <button
                            onClick={handleNextPage}
                            disabled={currentPage === totalPages}
                            className={STYLES.PAGE_BUTTON}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Testimonials;
