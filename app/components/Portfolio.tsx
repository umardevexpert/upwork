"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

// ==========================================
// PORTFOLIO GRID STYLES
// ==========================================
const STYLES = {
    SECTION_HEADER: "text-[24px] font-medium tracking-[0.48px] text-[#001e00] mb-6",
    GRID_CONTAINER: "grid grid-cols-1 md:grid-cols-3 gap-4",
    ITEM_CONTAINER: "group cursor-pointer",
    IMAGE_WRAPPER: "relative w-full aspect-[4/3] rounded-lg overflow-hidden mb-3 border border-[#e4ebe4]",
    ITEM_TITLE: "text-[16px] font-medium tracking-[0.48px] text-[#14a800] group-hover:underline leading-tight",
    PAGINATION_CONTAINER: "flex justify-end items-center gap-2 mt-8",
    PAGE_NUMBER: "w-10 h-10 flex items-center justify-center rounded-full text-[15px] tracking-[0.48px] text-[#181818] hover:bg-[#f2f7f2] transition-colors",
    ACTIVE_PAGE_NUMBER: "w-10 h-10 flex items-center justify-center rounded-full text-[14px] tracking-[0.48px] font-medium border-2 border-[#181818] text-[#181818]",
    PAGINATION_ARROW: "p-2 rounded-full hover:bg-[#f2f7f2] text-[#108a00] disabled:opacity-50 disabled:cursor-not-allowed",
};

// ==========================================
// MODAL POPUP STYLES - EDIT POPUP STYLING HERE
// ==========================================
const MODAL_STYLES = {
    // Overlay & Container
    OVERLAY: "fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-0 md:p-4",
    CONTENT: "bg-white rounded-2xl w-full max-w-[1100px] max-h-[95vh] relative flex flex-col shadow-xl overflow-hidden",

    // Header Section
    HEADER: "flex justify-between items-start p-6 border-b border-[#e4ebe4] bg-white z-20",
    TITLE: "text-[26px] md:text-[34px] font-[500] tracking-[0.48px] text-[#181818] leading-tight max-w-[80%]",
    CLOSE_BTN: "p-2 hover:bg-[#f2f7f2] rounded-full transition-colors",
    COPY_LINK: "flex items-center gap-2 text-[#108a00] font-medium tracking-[0.48px] hover:underline cursor-pointer text-[15px] mr-6",

    // Body Section
    SCROLL_AREA: "overflow-y-auto flex-grow",
    BODY: "p-8 flex flex-col md:grid md:grid-cols-[300px_1fr] gap-12",
    LEFT_COL: "space-y-8",
    LABEL: "text-[16px] font-[400] tracking-[0.48px] text-[#676767] mb-1",
    TEXT: "text-[16px] font-[400] tracking-[0.48px] text-[#181818] leading-relaxed",
    IMAGE_CONTAINER: "relative w-full aspect-video rounded-lg overflow-hidden border border-[#e4ebe4] bg-black",
    SKILL_TAG: "inline-block bg-[#E9E9E9] text-[#181818] px-3 py-1 rounded-full text-[14px] tracking-[0.48px] font-[400] mr-2 mb-2",

    // Navigation Arrows (Main)
    NAV_BTN_PREV: "absolute -left-16 top-1/2 -translate-y-1/2 w-16 h-16 flex items-center justify-center text-white transition-transform hover:scale-110 z-50 cursor-pointer",
    NAV_BTN_NEXT: "absolute -right-16 top-1/2 -translate-y-1/2 w-16 h-16 flex items-center justify-center text-white transition-transform hover:scale-110 z-50 cursor-pointer",

    // More By Section
    MORE_BY_HEADER: "text-[16px] font-medium tracking-[0.48px] text-[#181818] mb-4 mt-8",
    MORE_BY_GRID: "grid grid-cols-3 gap-3 relative",
    MORE_BY_ITEM: "group cursor-pointer",
    MORE_BY_IMAGE: "relative w-full aspect-[4/3] rounded-lg overflow-hidden mb-2 border border-[#e4ebe4]",
    MORE_BY_TITLE: "text-[16px] font-[500] tracking-[0.48px] text-[#14a800] group-hover:underline leading-tight",
    MORE_BY_ARROW_LEFT: "absolute left-2 top-[40%] -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-white/90 rounded-full shadow-md hover:bg-white text-[#108a00] z-10 transition-transform hover:scale-105",
    MORE_BY_ARROW_RIGHT: "absolute right-2 top-[35%] -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-white/90 rounded-full shadow-md hover:bg-white text-[#108a00] z-10 transition-transform hover:scale-105",

    // Footer Section
    FOOTER: "p-8 border-t border-[#e4ebe4]",
};

interface PortfolioItem {
    title: string;
    image: string;
    role: string;
    description: string;
    skills: string[];
    link?: string;
    linkTitle?: string;
}

const Portfolio = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(null);
    const [moreByStartIndex, setMoreByStartIndex] = useState(0);
    const [itemsPerPage, setItemsPerPage] = useState(3);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setItemsPerPage(4);
            } else {
                setItemsPerPage(3);
            }
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const portfolioItems: PortfolioItem[] = [
        {
            title: "Beef and Dairy Insurance Website",
            image: "/portfolio/beef-ranch.png",
            role: "Wordpress Designer | Wordpress Development",
            description: "I designed and developed the Beef Ranch Insurance website, a robust platform for agricultural insurance services. Using WordPress, I created a visually engaging, responsive, and performance-optimized site that highlights the company's expertise and services. My role involved crafting a seamless user experience, integrating interactive elements, and ensuring mobile-first design principles.",
            skills: ["WordPress", "Web Design", "WordPress Website", "Elementor"],
            link: "https://thefencepostagency.com",
            linkTitle: "The Fence Post Agency | Agricultural Insurance Solutions"
        },
        {
            title: "Ecommerce Website for Sledwise – Gloves & Fashion Store",
            image: "/portfolio/sledwise.png",
            role: "Full Stack Developer | Ecommerce Specialist",
            description: "Built a high-performance ecommerce store for Sledwise using Next.js and Shopify integration. The project involved creating a custom theme, implementing secure payment gateways, and optimizing the checkout flow for higher conversion rates. The design focuses on showcasing the premium quality of gloves and fashion items with a modern, clean aesthetic.",
            skills: ["Next.js", "React", "Shopify", "Tailwind CSS", "Ecommerce"],
        },
        {
            title: "Entalogics A software agency website",
            image: "/portfolio/entalogics.png",
            role: "Wordpress Designer | Wordpress Development",
            description: "I designed and developed the Entalogics website, a modern and dynamic platform for a software agency specializing in web, mobile, and software development. Using WordPress, I created a visually engaging, responsive, and performance-optimized site that highlights the company's expertise and services. My role involved crafting a seamless user experience, integrating interactive elements, and ensuring mobile-first design principles. The final result is a professional and scalable website that effectively communicates Entalogics' brand identity and helps drive client engagement.",
            skills: ["WordPress", "Web Design", "WordPress Website", "WordPress Customization", "WordPress Development"],
        },
        // Duplicates for pagination demonstration
        {
            title: "Beef and Dairy Insurance Website",
            image: "/portfolio/beef-ranch.png",
            role: "Wordpress Designer | Wordpress Development",
            description: "I designed and developed the Beef Ranch Insurance website, a robust platform for agricultural insurance services. Using WordPress, I created a visually engaging, responsive, and performance-optimized site that highlights the company's expertise and services.",
            skills: ["WordPress", "Web Design"],
        },
        {
            title: "Ecommerce Website for Sledwise – Gloves & Fashion Store",
            image: "/portfolio/sledwise.png",
            role: "Full Stack Developer | Ecommerce Specialist",
            description: "Built a high-performance ecommerce store for Sledwise using Next.js and Shopify integration. The project involved creating a custom theme, implementing secure payment gateways, and optimizing the checkout flow.",
            skills: ["Next.js", "React", "Ecommerce"],
        },
        {
            title: "Entalogics A software agency website",
            image: "/portfolio/entalogics.png",
            role: "Wordpress Designer | Wordpress Development",
            description: "I designed and developed the Entalogics website, a modern and dynamic platform for a software agency specializing in web, mobile, and software development. Using WordPress, I created a visually engaging, responsive, and performance-optimized site.",
            skills: ["WordPress", "Web Design"],
        },
    ];

    const totalPages = Math.ceil(portfolioItems.length / itemsPerPage);
    const currentItems = portfolioItems.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const handleNextItem = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (selectedItemIndex !== null) {
            setSelectedItemIndex((prev) => (prev !== null && prev < portfolioItems.length - 1 ? prev + 1 : 0));
        }
    };

    const handlePrevItem = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (selectedItemIndex !== null) {
            setSelectedItemIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : portfolioItems.length - 1));
        }
    };

    // Lock body scroll when modal is open
    useEffect(() => {
        if (selectedItemIndex !== null) {
            // Save current scroll position
            const scrollY = window.scrollY;
            // Prevent body scroll
            document.body.style.overflow = "hidden";
            document.body.style.position = "fixed";
            document.body.style.top = `-${scrollY}px`;
            document.body.style.width = "100%";
            
            return () => {
                // Restore scroll position
                document.body.style.overflow = "";
                document.body.style.position = "";
                document.body.style.top = "";
                document.body.style.width = "";
                window.scrollTo(0, scrollY);
            };
        }
    }, [selectedItemIndex]);

    return (
        <div className="mt-8 border-t border-[#e4ebe4] pt-8">
            <h2 className={STYLES.SECTION_HEADER}>Portfolio</h2>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {currentItems.map((item, index) => {
                    const globalIndex = (currentPage - 1) * itemsPerPage + index;
                    return (
                        <div
                            key={index}
                            className={STYLES.ITEM_CONTAINER}
                            onClick={() => setSelectedItemIndex(globalIndex)}
                        >
                            <div className={STYLES.IMAGE_WRAPPER}>
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                            <h3 className={STYLES.ITEM_TITLE}>{item.title}</h3>
                        </div>
                    );
                })}
            </div>

            {totalPages > 1 && (
                <div className="mt-8">
                    {/* Mobile Pagination */}
                    <div className="flex md:hidden items-center justify-between w-full px-4">
                        <button
                            onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                            disabled={currentPage === 1}
                            className="px-6 py-2 bg-[#E4EBE4] text-[#9AAA97] rounded-[8px] font-medium disabled:opacity-50 text-[16px]"
                        >
                            Back
                        </button>
                        <span className="text-[#181818] font-medium text-[16px]">{currentPage}/{totalPages}</span>
                        <button
                            onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                            disabled={currentPage === totalPages}
                            className="px-6 py-2 border border-[#108a00] text-[#108a00] rounded-[8px] font-medium hover:bg-[#f2f7f2] disabled:opacity-50 text-[16px]"
                        >
                            Next
                        </button>
                    </div>

                    {/* Desktop Pagination */}
                    <div className="hidden md:flex justify-end items-center gap-2">
                        <button
                            onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                            disabled={currentPage === 1}
                            className={STYLES.PAGINATION_ARROW}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>

                        {[...Array(totalPages)].map((_, i) => {
                            const pageNum = i + 1;
                            return (
                                <button
                                    key={pageNum}
                                    onClick={() => handlePageChange(pageNum)}
                                    className={currentPage === pageNum ? STYLES.ACTIVE_PAGE_NUMBER : STYLES.PAGE_NUMBER}
                                >
                                    {pageNum}
                                </button>
                            );
                        })}

                        <button
                            onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                            disabled={currentPage === totalPages}
                            className={STYLES.PAGINATION_ARROW}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>
                </div>
            )}

            {/* PORTFOLIO MODAL */}
            {selectedItemIndex !== null && (
                <div 
                    className={MODAL_STYLES.OVERLAY} 
                    onClick={() => setSelectedItemIndex(null)}
                    onWheel={(e) => {
                        // Prevent scroll on overlay background
                        const target = e.target as HTMLElement;
                        const scrollArea = target.closest('[class*="overflow-y-auto"]');
                        if (!scrollArea || scrollArea === target) {
                            e.preventDefault();
                        }
                    }}
                    style={{ overscrollBehavior: 'contain' }}
                >

                    <div className="relative outline-none w-full md:w-auto" onClick={(e) => e.stopPropagation()}>
                        {/* Navigation Buttons (Desktop Only) */}
                        <button onClick={handlePrevItem} className={`${MODAL_STYLES.NAV_BTN_PREV} hidden md:flex`}>
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                        <button onClick={handleNextItem} className={`${MODAL_STYLES.NAV_BTN_NEXT} hidden md:flex`}>
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>

                        <div className={`${MODAL_STYLES.CONTENT} h-[100vh] md:h-auto md:max-h-[95vh] rounded-none md:rounded-2xl`}>

                            {/* Header */}
                            <div className={MODAL_STYLES.HEADER}>
                                <h2 className={MODAL_STYLES.TITLE}>{portfolioItems[selectedItemIndex].title}</h2>

                                <div className="flex items-center">
                                    <button className={`${MODAL_STYLES.COPY_LINK} hidden md:flex`}>
                                        Copy link
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </button>
                                    <button
                                        onClick={() => setSelectedItemIndex(null)}
                                        className={MODAL_STYLES.CLOSE_BTN}
                                    >
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            {/* Body and Footer Scroll Area */}
                            <div className={MODAL_STYLES.SCROLL_AREA}>
                                {/* Body */}
                                <div className={MODAL_STYLES.BODY}>
                                    {/* Left Column: Details */}
                                    <div className={MODAL_STYLES.LEFT_COL}>
                                        <div>
                                            <h4 className={MODAL_STYLES.LABEL}>My role.</h4>
                                            <p className={MODAL_STYLES.TEXT}>{portfolioItems[selectedItemIndex].role}</p>
                                        </div>
                                        <div>
                                            <h4 className={MODAL_STYLES.LABEL}>Project description.</h4>
                                            <p className={MODAL_STYLES.TEXT}>{portfolioItems[selectedItemIndex].description}</p>
                                        </div>
                                        <div>
                                            <h4 className={MODAL_STYLES.LABEL}>Skills and deliverables</h4>
                                            <div className="flex flex-wrap mt-2 mb-8">
                                                {portfolioItems[selectedItemIndex].skills.map((skill, idx) => (
                                                    <span key={idx} className={MODAL_STYLES.SKILL_TAG}>{skill}</span>
                                                ))}
                                            </div>

                                            {/* Mobile Image */}
                                            <div className={`${MODAL_STYLES.IMAGE_CONTAINER} md:hidden mb-8`}>
                                                <Image
                                                    src={portfolioItems[selectedItemIndex].image}
                                                    alt={portfolioItems[selectedItemIndex].title}
                                                    fill
                                                    className="object-contain"
                                                />
                                            </div>

                                            {portfolioItems[selectedItemIndex].link && (
                                                <div className="mb-8 p-4 bg-[#F9F9F9] rounded-lg">
                                                    <a href={portfolioItems[selectedItemIndex].link} target="_blank" rel="noopener noreferrer" className="block group">
                                                        <div className="flex items-start justify-between gap-2">
                                                            <h4 className="text-[16px] font-medium text-[#108a00] underline decoration-1 underline-offset-2 group-hover:decoration-2">
                                                                {portfolioItems[selectedItemIndex].linkTitle || portfolioItems[selectedItemIndex].link}
                                                            </h4>
                                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#676767] flex-shrink-0">
                                                                <path d="M18 13V19C18 19.5304 17.7893 20.0391 17.4142 20.4142C17.0391 20.7893 16.5304 21 16 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V8C3 7.46957 3.21071 6.96086 3.58579 6.58579C3.96086 6.21071 4.46957 6 5 6H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                                <path d="M15 3H21V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                                <path d="M10 14L21 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                            </svg>
                                                        </div>
                                                        <p className="text-[14px] text-[#676767] mt-1 truncate">
                                                            {portfolioItems[selectedItemIndex].link.replace(/^https?:\/\//, '')}
                                                        </p>
                                                    </a>
                                                </div>
                                            )}

                                            {/* Mobile Actions Section */}
                                            <div className="md:hidden">
                                                <p className="text-[12px] font-[500] tracking-[0.48px] text-[#676767] leading-[17px] mb-6">Published on Nov 24, 2025</p>
                                                <div className="flex justify-between items-center mb-8 border-b border-[#e4ebe4] pb-8">
                                                    <button className="text-[14px] tracking-[0.48px] text-[#676767] font-medium hover:underline">Report an issue</button>
                                                    <button className="flex items-center gap-2 text-[#108a00] font-medium tracking-[0.48px] hover:underline cursor-pointer text-[15px]">
                                                        Copy link
                                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right Column: Image and More By */}
                                    <div>
                                        <div className={`${MODAL_STYLES.IMAGE_CONTAINER} hidden md:block`}>
                                            <Image
                                                src={portfolioItems[selectedItemIndex].image}
                                                alt={portfolioItems[selectedItemIndex].title}
                                                fill
                                                className="object-contain"
                                            />
                                        </div>

                                        {/* More by Danial A. */}
                                        <div className="mt-8 md:mt-0">
                                            <h3 className={MODAL_STYLES.MORE_BY_HEADER}>More by <span className="text-[#108a00]">Danial A.</span></h3>
                                            <div className={MODAL_STYLES.MORE_BY_GRID}>
                                                {moreByStartIndex > 0 && (
                                                    <button
                                                        className={`${MODAL_STYLES.MORE_BY_ARROW_LEFT} hidden md:flex`}
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setMoreByStartIndex(prev => Math.max(0, prev - 1));
                                                        }}
                                                    >
                                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                    </button>
                                                )}

                                                {portfolioItems.slice(moreByStartIndex, moreByStartIndex + 3).map((item, index) => (
                                                    <div
                                                        key={index}
                                                        className={MODAL_STYLES.MORE_BY_ITEM}
                                                        onClick={() => setSelectedItemIndex(moreByStartIndex + index)}
                                                    >
                                                        <div className={MODAL_STYLES.MORE_BY_IMAGE}>
                                                            <Image
                                                                src={item.image}
                                                                alt={item.title}
                                                                fill
                                                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                                                            />
                                                        </div>
                                                        <h3 className={MODAL_STYLES.MORE_BY_TITLE}>{item.title}</h3>
                                                    </div>
                                                ))}

                                                {moreByStartIndex + 3 < portfolioItems.length && (
                                                    <button
                                                        className={`${MODAL_STYLES.MORE_BY_ARROW_RIGHT} hidden md:flex`}
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setMoreByStartIndex(prev => Math.min(portfolioItems.length - 3, prev + 1));
                                                        }}
                                                    >
                                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Footer */}
                                <div className={`${MODAL_STYLES.FOOTER} hidden md:flex justify-between items-center`}>
                                    <button className="text-[14px] tracking-[0.48px] text-[#676767] font-medium hover:underline">Report an issue</button>

                                    <p className="text-[12px] font-[500] tracking-[0.48px] text-[#676767] leading-[17px]">Published on Apr 27, 2025</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Portfolio;
