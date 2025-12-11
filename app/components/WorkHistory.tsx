"use client";

import React from "react";

// ==========================================
// STYLING CONFIGURATION - EDIT STYLES HERE
// ==========================================
const STYLES = {
    JOB_TITLE: "text-[16px] md:text-[20px] leading-[24px] md:leading-[28px] font-[500] text-[#108a00] tracking-[0.48px] hover:underline cursor-pointer mb-1",
    STARS_COLOR: "#DF7606", // Upwork star color
    RATING_TEXT: "ml-1 text-[14px] font-[500] text-[#181818] tracking-[0.48px] leading-[0px]",
    META_INFO_CONTAINER: "flex items-center text-[13px] text-[#676767] mb-3 tracking-[0.48px]",
    META_DIVIDER: "mx-2 text-[#e0e0e0]",
    DATE_RANGE: "text-[14px] font-[500] text-[#676767] tracking-[0.48px]",
    REVIEW_TEXT: "text-[16px] font-[400] text-[#181818] leading-[24px] tracking-[0.48px]",
    SEE_MORE_LINK: "text-[#108a00] font-[500] cursor-pointer hover:underline not-italic tracking-[0.48px]",
    PRICE_CONTAINER: "flex gap-32 text-[16px] text-[#676767] tracking-[0.48px] font-[500]",
    JOB_TYPE: "text-[#5e6d55] font-[400] tracking-[0.48px]",
    SECTION_HEADER: "text-[22px] font-[500] text-[#181818] tracking-[0.48px]",
    SUB_HEADER: "text-[18px] font-[500] text-[#181818] tracking-[0.48px]",
    PAGINATION_CONTAINER: "flex justify-end items-center gap-2 mt-8",
    PAGE_NUMBER: "w-10 h-10 flex items-center justify-center rounded-full text-[15px] text-[#181818] hover:bg-[#f2f7f2] transition-colors tracking-[0.48px] border-0",
    ACTIVE_PAGE_NUMBER: "w-10 h-10 flex items-center justify-center rounded-full text-[14px] font-[500] border-2 border-solid border-[#181818] text-[#181818] tracking-[0.48px] ring-0 outline-none",
    PAGINATION_ARROW: "p-2 rounded-full hover:bg-[#f2f7f2] text-[#108a00] disabled:opacity-50 disabled:cursor-not-allowed",
    JOB_CONTAINER: "transition-colors hover:bg-[#F1F1F1] p-0 rounded-lg",
};

// Define the interface for the job data
interface Job {
    title: string;
    rating?: number;
    dateRange: string;
    review?: string;
    price: string;
    type: string;
    hours?: string; // Optional hours field for hourly jobs
    status?: 'completed' | 'in-progress'; // Job status
}

// Reusable JobItem component to handle styling for all reviews in one place
const JobItem = ({ job, isLast, onJobClick }: { job: Job; isLast: boolean; onJobClick: (job: Job) => void }) => {
    const [isExpanded, setIsExpanded] = React.useState(false);
    const MAX_CHARS = 171;

    // Helper to render stars
    const renderStars = (rating: number) => {
        return (
            <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                    <svg
                        key={i}
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill={STYLES.STARS_COLOR}
                        xmlns="http://www.w3.org/2000/svg"
                        className="mr-[1px]"
                    >
                        <path d="M7.00004 0.875L8.93204 4.788L13.25 5.418L10.125 8.463L10.862 12.761L7.00004 10.731L3.13804 12.761L3.87504 8.463L0.750038 5.418L5.06804 4.788L7.00004 0.875Z" />
                    </svg>
                ))}
                <span className={STYLES.RATING_TEXT}>{rating.toFixed(1)}</span>
            </div>
        );
    };

    const shouldTruncate = job.review ? job.review.length > MAX_CHARS : false;
    const displayedReview = job.review ? (isExpanded || !shouldTruncate ? job.review : `${job.review.slice(0, MAX_CHARS)}...`) : '';

    return (
        <div className={`${STYLES.JOB_CONTAINER} ${!isLast ? "border-b border-[#e4ebe4] pb-6 md:pb-3" : ""} mb-6 md:mb-3`}>
            {/* Title Section - Upwork Style */}
            <h5 
                className="flex items-center mb-2 cursor-pointer no-underline"
                onClick={() => onJobClick(job)}
            >
                <span className="text-[16px] md:text-[18px] font-[500] text-[#108a00] tracking-[0.48px] leading-[24px] hover:underline">
                {job.title}
                </span>
            </h5>

            {/* Rating and Date Row - Upwork Style */}
            <div className="flex items-center mb-4 md:mb-3">
                {job.rating && (
                    <>
                        <div className="flex items-center mr-3">
                            {/* Star Rating - Upwork Style (Orange/Yellow) */}
                            <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                    <svg
                                        key={i}
                                        width="14"
                                        height="14"
                                        viewBox="0 0 14 14"
                                        fill={STYLES.STARS_COLOR}
                                        xmlns="http://www.w3.org/2000/svg"
                                        style={{ marginRight: i < 4 ? '1px' : '0' }}
                                    >
                                        <path d="M7.00004 0.875L8.93204 4.788L13.25 5.418L10.125 8.463L10.862 12.761L7.00004 10.731L3.13804 12.761L3.87504 8.463L0.750038 5.418L5.06804 4.788L7.00004 0.875Z" />
                                    </svg>
                                ))}
            </div>
                            <span className="text-[14px] font-[500] text-[#181818] ml-1.5 tracking-[0.48px] leading-[0px]">
                                {job.rating.toFixed(1)}
                            </span>
                        </div>
                        <div className="w-px h-4 bg-[#181818] mr-3"></div>
                    </>
                )}
                <span className="text-[14px] text-[#676767] font-[500] tracking-[0.48px] leading-[20px]">
                    {job.dateRange}
                </span>
            </div>

            {/* Review Text - Upwork Style */}
            {job.review ? (
                <div className="mt-6 md:mt-4 mb-0">
                    <p className="text-[16px] text-[#181818] font-[400] leading-[24px] tracking-[0.48px] mb-0 break-words whitespace-pre-line">
                        "{displayedReview}"
                        {shouldTruncate && (
                            <span
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsExpanded(!isExpanded);
                                }}
                                className="text-[#108a00] font-[500] cursor-pointer hover:underline ml-1 tracking-[0.48px]"
                            >
                                {isExpanded ? "See less" : "See more"}
                            </span>
                        )}
                    </p>
                </div>
            ) : (
                <div className="mt-6 md:mt-4 mb-0">
                    <p className="text-[16px] text-[#676767] font-[500] leading-[24px] tracking-[0.48px] mb-0">
                        No feedback given
                    </p>
                </div>
            )}

            {/* Earnings, Rate, Hours Grid - Upwork Style (3 columns) */}
            {job.price && (
                <div className="grid grid-cols-3 gap-4 mt-6 text-[16px] text-[#676767] font-[500] tracking-[0.48px] leading-[24px]">
                    <div className="text-left">
                        {job.price}
                    </div>
                    <div className="text-center md:text-left">
                        {job.type.includes('/hr') || job.type.includes(' /hr')
                            ? job.type.replace(' /hr', '').replace('/hr', '').trim()
                            : job.type}
                        {(job.type.includes('/hr') || job.type.includes(' /hr')) && (
                            <span className="ml-1">
                                /hr
                            </span>
                        )}
                    </div>
                    <div className="text-right md:text-left">
                        {job.hours && (
                            <>
                                {job.hours.replace(' hours', '').trim()}
                                <span className="ml-1">
                                    hours
                                </span>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

const WorkHistory = () => {
    const [currentPage, setCurrentPage] = React.useState(1);
    const [activeTab, setActiveTab] = React.useState<'completed' | 'in-progress'>('completed');
    const [selectedJob, setSelectedJob] = React.useState<Job | null>(null);
    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [sortOption, setSortOption] = React.useState<'newest' | 'highest-rated' | 'lowest-rated' | 'largest'>('newest');
    const [isSortDropdownOpen, setIsSortDropdownOpen] = React.useState(false);
    const sortDropdownRef = React.useRef<HTMLDivElement>(null);
    const ITEMS_PER_PAGE = 5;

    // DATA SECTION - Add or edit reviews here
    const allJobs: Job[] = [
        {
            title: "🔧 Chrome Extension Developer Needed for YouTube Button Integration with Custom Web App",
            rating: 5.0,
            dateRange: "Aug 27, 2025 - Sep 16, 2025",
            review: "Perfect integration work! The extension works flawlessly and Umar was very responsive to feedback. Would definitely hire again.",
            price: "$2,133.34",
            type: "$40.00 /hr",
            hours: "53 hours",
        },
        {
            title: "Job Description: Flutter/Dart Engineer (Low-Code/No-Code Expert)",
            rating: 4.7,
            dateRange: "Jan 6, 2025 - Sep 12, 2025",
            review: "Good developer with solid Flutter skills. The project was completed successfully, though there were minor delays in communication at times.",
            price: "$2000.00",
            type: "40.00 /hr",
            hours: "53 hours",
        },
        {
            title: "Expert Windows Developer with Chromium Experience Needed soft2",
            rating: 4.8,
            dateRange: "Apr 21, 2025 - Sep 12, 2025",
            review: "Solid work on the Windows application. Umar's Chromium expertise really showed through. Minor issues were resolved quickly.",
            price: "$4000.00",
            type: "50.00 /hr",
            hours: "80 hours",
        },
        // Duplicates for pagination demonstration
        {
            title: "NTP for chromium browser v2",
            rating: 5.0,
            dateRange: "Apr 30, 2025 - Jun 27, 2025",
            review: "Outstanding work! The NTP implementation was exactly what we needed. Professional, timely, and exceeded expectations.",
            price: "$4,375.00",
            type: "40.00 /hr",
            hours: "80 hours",
        },
        {
            title: "NTP for chromium browser",
            rating: 5.0,
            dateRange: "Apr 17, 2025 - May 8, 2025",
            review: "Fast and efficient delivery. The browser modification worked perfectly. Great technical skills!",
            price: "$2,233.33",
            type: "50.00 /hr",
            hours: "45 hours",
        },
        {
            title: "C++ Developer Needed to Assist with Patch Installer Execution (Urgent)",
            rating: 4.9,
            dateRange: "Aug 30, 2025 - Aug 31, 2025",
            review: "Great work! Quickly fixed the patch installer issue for my C++ app. Clear communication and very efficient. Highly recommend!",
            price: "$500.00",
            type: "Fixed price",
        },
        {
            title: "Desktop Software Developer Needed",
            dateRange: "Jan 23, 2025 - Jan 29, 2025",
            price: "$2500.00",
            type: "Fixed price",
        },
        {
            title: "Chromium Browser Programmer Needed for Fingerprint Modifications",
            rating: 5.0,
            dateRange: "Nov 25, 2024 - Jan 23, 2025",
            review: "Highly skilled developer! The fingerprint modifications were implemented perfectly. Very knowledgeable about Chromium internals.",
            price: "$4,546.67",
            type: "$40.00 /hr",
            hours: "113 hours",
        },
        {
            title: "Experienced Chromium Developer Needed for Issue Fix",
            rating: 5.0,
            dateRange: "Jan 20, 2025 - Jan 22, 2025",
            review: "Quick turnaround on a complex issue. Umar's debugging skills are impressive. Problem solved efficiently!",
            price: "$2,546.67",
            type: "$40.00 /hr",
            hours: "65 hours",
        },
        {
            title: "Experienced Chromium Developer Needed for Issue Fix",
            dateRange: "Nov 25, 2024 - Jan 23, 2025",
            price: "$2,546.67",
            type: "$40.00 /hr",
            hours: "65 hours",
            status: 'completed',
        },
        // Additional jobs for pagination (8-10 pages = 40-50 jobs)
        {
            title: "React Native Mobile App Development with Backend Integration",
            rating: 5.0,
            dateRange: "Mar 15, 2025 - Jun 20, 2025",
            review: "Excellent developer! Built a complete mobile app with backend integration. Very professional and responsive.",
            price: "$5,500.00",
            type: "$80.00 /hr",
            hours: "68 hours",
            status: 'completed',
        },
        {
            title: "Full Stack Web Application with AI Features",
            rating: 5.0,
            dateRange: "Feb 10, 2025 - May 15, 2025",
            review: "Outstanding work on the AI integration. The application works perfectly and exceeded expectations.",
            price: "$6,800.00",
            type: "$80.00 /hr",
            hours: "85 hours",
            status: 'completed',
        },
        {
            title: "Custom Browser Extension for Data Collection",
            rating: 5.0,
            dateRange: "Jan 20, 2025 - Mar 10, 2025",
            review: "Great extension that works exactly as needed. Fast delivery and good communication throughout.",
            price: "$3,200.00",
            type: "$80.00 /hr",
            hours: "40 hours",
            status: 'completed',
        },
        {
            title: "Desktop Application Development with Electron",
            rating: 5.0,
            dateRange: "Dec 5, 2024 - Feb 28, 2025",
            review: "Professional desktop app development. Clean code and excellent documentation provided.",
            price: "$4,500.00",
            type: "$80.00 /hr",
            hours: "56 hours",
            status: 'completed',
        },
        {
            title: "API Development and Cloud Integration",
            rating: 5.0,
            dateRange: "Nov 10, 2024 - Jan 5, 2025",
            review: "Solid API development with AWS integration. Everything works seamlessly.",
            price: "$3,800.00",
            type: "$80.00 /hr",
            hours: "47 hours",
            status: 'completed',
        },
        {
            title: "Web Scraping Automation Project",
            rating: 5.0,
            dateRange: "Oct 15, 2024 - Dec 20, 2024",
            review: "Efficient automation solution. Handles large volumes of data perfectly.",
            price: "$2,900.00",
            type: "$80.00 /hr",
            hours: "36 hours",
            status: 'completed',
        },
        {
            title: "E-commerce Platform Development",
            rating: 5.0,
            dateRange: "Sep 1, 2024 - Nov 30, 2024",
            review: "Complete e-commerce solution with payment integration. Very satisfied with the result.",
            price: "$7,200.00",
            type: "$80.00 /hr",
            hours: "90 hours",
            status: 'completed',
        },
        {
            title: "Database Optimization and Migration",
            rating: 5.0,
            dateRange: "Aug 10, 2024 - Oct 5, 2024",
            review: "Expert database work. Migration was smooth with no downtime.",
            price: "$2,400.00",
            type: "$80.00 /hr",
            hours: "30 hours",
            status: 'completed',
        },
        {
            title: "Custom Dashboard with Real-time Analytics",
            rating: 5.0,
            dateRange: "Jul 5, 2024 - Sep 15, 2024",
            review: "Beautiful dashboard with real-time updates. Exceeded all requirements.",
            price: "$4,800.00",
            type: "$80.00 /hr",
            hours: "60 hours",
            status: 'completed',
        },
        {
            title: "Browser Automation with Playwright",
            rating: 5.0,
            dateRange: "Jun 1, 2024 - Aug 20, 2024",
            review: "Reliable automation scripts. Works perfectly for our use case.",
            price: "$3,600.00",
            type: "$80.00 /hr",
            hours: "45 hours",
            status: 'completed',
        },
        {
            title: "Microservices Architecture Implementation",
            rating: 5.0,
            dateRange: "May 10, 2024 - Jul 25, 2024",
            review: "Excellent architecture design. Scalable and maintainable codebase.",
            price: "$8,500.00",
            type: "$80.00 /hr",
            hours: "106 hours",
            status: 'completed',
        },
        {
            title: "Custom CMS Development",
            rating: 5.0,
            dateRange: "Apr 15, 2024 - Jun 30, 2024",
            review: "Powerful CMS solution. Easy to use and highly customizable.",
            price: "$5,200.00",
            type: "$80.00 /hr",
            hours: "65 hours",
            status: 'completed',
        },
        {
            title: "Mobile App Backend API Development",
            rating: 5.0,
            dateRange: "Mar 20, 2024 - May 10, 2024",
            review: "Robust API with excellent documentation. Integration was seamless.",
            price: "$3,400.00",
            type: "$80.00 /hr",
            hours: "42 hours",
            status: 'completed',
        },
        {
            title: "Chrome Extension for Productivity",
            rating: 5.0,
            dateRange: "Feb 5, 2024 - Apr 15, 2024",
            review: "Great extension that improved our workflow significantly.",
            price: "$2,800.00",
            type: "$80.00 /hr",
            hours: "35 hours",
            status: 'completed',
        },
        {
            title: "Cloud Infrastructure Setup and Deployment",
            rating: 5.0,
            dateRange: "Jan 10, 2024 - Mar 5, 2024",
            review: "Professional cloud setup. Everything deployed smoothly.",
            price: "$4,000.00",
            type: "$80.00 /hr",
            hours: "50 hours",
            status: 'completed',
        },
        {
            title: "Data Processing Pipeline Development",
            rating: 5.0,
            dateRange: "Dec 1, 2023 - Feb 20, 2024",
            review: "Efficient data processing solution. Handles large datasets perfectly.",
            price: "$5,600.00",
            type: "$80.00 /hr",
            hours: "70 hours",
            status: 'completed',
        },
        {
            title: "Custom Authentication System",
            rating: 5.0,
            dateRange: "Nov 15, 2023 - Jan 30, 2024",
            review: "Secure authentication implementation. All security best practices followed.",
            price: "$3,200.00",
            type: "$80.00 /hr",
            hours: "40 hours",
            status: 'completed',
        },
        {
            title: "Real-time Chat Application",
            rating: 5.0,
            dateRange: "Oct 20, 2023 - Dec 25, 2023",
            review: "Smooth real-time chat functionality. Great user experience.",
            price: "$4,400.00",
            type: "$80.00 /hr",
            hours: "55 hours",
            status: 'completed',
        },
        {
            title: "Payment Gateway Integration",
            rating: 5.0,
            dateRange: "Sep 10, 2023 - Nov 15, 2023",
            review: "Seamless payment integration. Multiple payment methods supported.",
            price: "$3,000.00",
            type: "$80.00 /hr",
            hours: "37 hours",
            status: 'completed',
        },
        {
            title: "Custom Reporting System",
            rating: 5.0,
            dateRange: "Aug 5, 2023 - Oct 20, 2023",
            review: "Comprehensive reporting solution. Very flexible and powerful.",
            price: "$4,800.00",
            type: "$80.00 /hr",
            hours: "60 hours",
            status: 'completed',
        },
        {
            title: "Web Application Security Audit",
            rating: 5.0,
            dateRange: "Jul 1, 2023 - Aug 30, 2023",
            review: "Thorough security audit. Identified and fixed all vulnerabilities.",
            price: "$2,600.00",
            type: "$80.00 /hr",
            hours: "32 hours",
            status: 'completed',
        },
        {
            title: "Custom Admin Panel Development",
            rating: 5.0,
            dateRange: "Jun 10, 2023 - Aug 5, 2023",
            review: "Intuitive admin panel. Easy to manage all features.",
            price: "$5,000.00",
            type: "$80.00 /hr",
            hours: "62 hours",
            status: 'completed',
        },
        {
            title: "API Rate Limiting and Caching Implementation",
            rating: 5.0,
            dateRange: "May 15, 2023 - Jul 10, 2023",
            review: "Excellent performance optimization. API is now much faster.",
            price: "$2,400.00",
            type: "$80.00 /hr",
            hours: "30 hours",
            status: 'completed',
        },
        {
            title: "Multi-tenant SaaS Application",
            rating: 5.0,
            dateRange: "Apr 20, 2023 - Jun 25, 2023",
            review: "Well-architected multi-tenant solution. Scales perfectly.",
            price: "$7,500.00",
            type: "$80.00 /hr",
            hours: "93 hours",
            status: 'completed',
        },
        {
            title: "Custom Email System Integration",
            rating: 5.0,
            dateRange: "Mar 25, 2023 - May 20, 2023",
            review: "Reliable email system. Handles high volumes efficiently.",
            price: "$3,400.00",
            type: "$80.00 /hr",
            hours: "42 hours",
            status: 'completed',
        },
        {
            title: "GraphQL API Development",
            rating: 5.0,
            dateRange: "Feb 28, 2023 - Apr 30, 2023",
            review: "Well-designed GraphQL API. Flexible and performant.",
            price: "$4,200.00",
            type: "$80.00 /hr",
            hours: "52 hours",
            status: 'completed',
        },
        {
            title: "Custom Workflow Automation",
            rating: 5.0,
            dateRange: "Feb 1, 2023 - Mar 25, 2023",
            review: "Efficient automation that saved us significant time.",
            price: "$3,600.00",
            type: "$80.00 /hr",
            hours: "45 hours",
            status: 'completed',
        },
        {
            title: "Database Schema Design and Optimization",
            rating: 5.0,
            dateRange: "Jan 5, 2023 - Feb 28, 2023",
            review: "Expert database design. Optimized for performance.",
            price: "$2,800.00",
            type: "$80.00 /hr",
            hours: "35 hours",
            status: 'completed',
        },
        {
            title: "Custom Analytics Dashboard",
            rating: 5.0,
            dateRange: "Dec 10, 2022 - Feb 5, 2023",
            review: "Beautiful analytics dashboard with insightful visualizations.",
            price: "$4,600.00",
            type: "$80.00 /hr",
            hours: "57 hours",
            status: 'completed',
        },
        {
            title: "Third-party API Integration",
            rating: 5.0,
            dateRange: "Nov 15, 2022 - Jan 10, 2023",
            review: "Smooth integration with multiple third-party services.",
            price: "$3,200.00",
            type: "$80.00 /hr",
            hours: "40 hours",
            status: 'completed',
        },
        {
            title: "Custom Search Functionality",
            rating: 5.0,
            dateRange: "Oct 20, 2022 - Dec 15, 2022",
            review: "Fast and accurate search implementation.",
            price: "$2,600.00",
            type: "$80.00 /hr",
            hours: "32 hours",
            status: 'completed',
        },
        {
            title: "File Upload and Storage System",
            rating: 5.0,
            dateRange: "Sep 25, 2022 - Nov 20, 2022",
            review: "Reliable file handling system with cloud storage.",
            price: "$3,800.00",
            type: "$80.00 /hr",
            hours: "47 hours",
            status: 'completed',
        },
        {
            title: "Custom Notification System",
            rating: 5.0,
            dateRange: "Sep 1, 2022 - Oct 25, 2022",
            review: "Real-time notifications working perfectly.",
            price: "$2,400.00",
            type: "$80.00 /hr",
            hours: "30 hours",
            status: 'completed',
        },
        {
            title: "Performance Optimization Project",
            rating: 5.0,
            dateRange: "Aug 10, 2022 - Sep 30, 2022",
            review: "Significant performance improvements achieved.",
            price: "$3,400.00",
            type: "$80.00 /hr",
            hours: "42 hours",
            status: 'completed',
        },
        {
            title: "Custom Form Builder System",
            rating: 5.0,
            dateRange: "Jul 15, 2022 - Sep 5, 2022",
            review: "Flexible form builder with drag-and-drop functionality.",
            price: "$5,400.00",
            type: "$80.00 /hr",
            hours: "67 hours",
            status: 'completed',
        },
        {
            title: "User Management System",
            rating: 5.0,
            dateRange: "Jun 20, 2022 - Aug 15, 2022",
            review: "Comprehensive user management with role-based access.",
            price: "$4,000.00",
            type: "$80.00 /hr",
            hours: "50 hours",
            status: 'completed',
        },
        {
            title: "Custom Theme System",
            rating: 5.0,
            dateRange: "May 25, 2022 - Jul 20, 2022",
            review: "Flexible theming system with multiple customization options.",
            price: "$3,200.00",
            type: "$80.00 /hr",
            hours: "40 hours",
            status: 'completed',
        },
        {
            title: "Data Export and Import Features",
            rating: 5.0,
            dateRange: "May 1, 2022 - Jun 25, 2022",
            review: "Efficient data handling with multiple format support.",
            price: "$2,800.00",
            type: "$80.00 /hr",
            hours: "35 hours",
            status: 'completed',
        },
        {
            title: "Custom Widget System",
            rating: 5.0,
            dateRange: "Apr 10, 2022 - May 30, 2022",
            review: "Modular widget system that's easy to extend.",
            price: "$4,400.00",
            type: "$80.00 /hr",
            hours: "55 hours",
            status: 'completed',
        },
        {
            title: "Automated Testing Suite",
            rating: 5.0,
            dateRange: "Mar 15, 2022 - May 5, 2022",
            review: "Comprehensive test coverage. All tests passing.",
            price: "$3,600.00",
            type: "$80.00 /hr",
            hours: "45 hours",
            status: 'completed',
        },
        {
            title: "Custom Reporting Engine",
            rating: 5.0,
            dateRange: "Feb 20, 2022 - Apr 15, 2022",
            review: "Powerful reporting engine with customizable templates.",
            price: "$5,200.00",
            type: "$80.00 /hr",
            hours: "65 hours",
            status: 'completed',
        },
        {
            title: "API Documentation System",
            rating: 5.0,
            dateRange: "Jan 25, 2022 - Mar 20, 2022",
            review: "Well-documented API with interactive documentation.",
            price: "$2,400.00",
            type: "$80.00 /hr",
            hours: "30 hours",
            status: 'completed',
        },
        {
            title: "Custom Calendar System",
            rating: 5.0,
            dateRange: "Jan 1, 2022 - Feb 25, 2022",
            review: "Feature-rich calendar with event management.",
            price: "$4,800.00",
            type: "$80.00 /hr",
            hours: "60 hours",
            status: 'completed',
        },
        {
            title: "Multi-language Support Implementation",
            rating: 5.0,
            dateRange: "Dec 5, 2021 - Jan 30, 2022",
            review: "Seamless i18n implementation with multiple languages.",
            price: "$3,400.00",
            type: "$80.00 /hr",
            hours: "42 hours",
            status: 'completed',
        },
        {
            title: "Custom Permission System",
            rating: 5.0,
            dateRange: "Nov 10, 2021 - Dec 30, 2021",
            review: "Granular permission system with fine-grained control.",
            price: "$3,200.00",
            type: "$80.00 /hr",
            hours: "40 hours",
            status: 'completed',
        },
        {
            title: "Data Visualization Components",
            rating: 5.0,
            dateRange: "Oct 15, 2021 - Dec 5, 2021",
            review: "Beautiful charts and graphs with interactive features.",
            price: "$4,600.00",
            type: "$80.00 /hr",
            hours: "57 hours",
            status: 'completed',
        },
        {
            title: "Custom Workflow Engine",
            rating: 5.0,
            dateRange: "Sep 20, 2021 - Nov 10, 2021",
            review: "Flexible workflow engine that handles complex processes.",
            price: "$5,800.00",
            type: "$80.00 /hr",
            hours: "72 hours",
            status: 'completed',
        },
        {
            title: "Integration with External Services",
            rating: 5.0,
            dateRange: "Aug 25, 2021 - Oct 20, 2021",
            review: "Smooth integration with multiple external APIs.",
            price: "$3,800.00",
            type: "$80.00 /hr",
            hours: "47 hours",
            status: 'completed',
        },
        {
            title: "Custom Template System",
            rating: 5.0,
            dateRange: "Aug 1, 2021 - Sep 25, 2021",
            review: "Flexible template system with dynamic content.",
            price: "$4,200.00",
            type: "$80.00 /hr",
            hours: "52 hours",
            status: 'completed',
        },
        {
            title: "Advanced Search and Filtering",
            rating: 5.0,
            dateRange: "Jul 10, 2021 - Aug 30, 2021",
            review: "Powerful search with advanced filtering options.",
            price: "$3,600.00",
            type: "$80.00 /hr",
            hours: "45 hours",
            status: 'completed',
        },
        {
            title: "Custom Validation System",
            rating: 5.0,
            dateRange: "Jun 15, 2021 - Aug 5, 2021",
            review: "Comprehensive validation with custom rules.",
            price: "$2,800.00",
            type: "$80.00 /hr",
            hours: "35 hours",
            status: 'completed',
        },
        {
            title: "Backup and Recovery System",
            rating: 5.0,
            dateRange: "May 20, 2021 - Jul 10, 2021",
            review: "Reliable backup system with automated recovery.",
            price: "$4,000.00",
            type: "$80.00 /hr",
            hours: "50 hours",
            status: 'completed',
        },
        {
            title: "Custom Logging and Monitoring",
            rating: 5.0,
            dateRange: "Apr 25, 2021 - Jun 15, 2021",
            review: "Comprehensive logging with real-time monitoring.",
            price: "$3,400.00",
            type: "$80.00 /hr",
            hours: "42 hours",
            status: 'completed',
        },
        {
            title: "Custom Scheduling System",
            rating: 5.0,
            dateRange: "Apr 1, 2021 - May 25, 2021",
            review: "Flexible scheduling with timezone support.",
            price: "$4,800.00",
            type: "$80.00 /hr",
            hours: "60 hours",
            status: 'completed',
        },
        {
            title: "Advanced Caching Implementation",
            rating: 5.0,
            dateRange: "Mar 10, 2021 - Apr 30, 2021",
            review: "Efficient caching strategy improved performance significantly.",
            price: "$3,200.00",
            type: "$80.00 /hr",
            hours: "40 hours",
            status: 'completed',
        },
        {
            title: "Custom Export System",
            rating: 5.0,
            dateRange: "Feb 15, 2021 - Apr 5, 2021",
            review: "Multiple export formats with customizable templates.",
            price: "$4,400.00",
            type: "$80.00 /hr",
            hours: "55 hours",
            status: 'completed',
        },
        {
            title: "Real-time Collaboration Features",
            rating: 5.0,
            dateRange: "Jan 20, 2021 - Mar 15, 2021",
            review: "Smooth real-time collaboration with conflict resolution.",
            price: "$5,600.00",
            type: "$80.00 /hr",
            hours: "70 hours",
            status: 'completed',
        },
        {
            title: "Custom Dashboard Builder",
            rating: 5.0,
            dateRange: "Dec 25, 2020 - Feb 20, 2021",
            review: "Intuitive dashboard builder with drag-and-drop.",
            price: "$6,000.00",
            type: "$80.00 /hr",
            hours: "75 hours",
            status: 'completed',
        },
        {
            title: "Advanced Analytics Implementation",
            rating: 5.0,
            dateRange: "Dec 1, 2020 - Jan 25, 2021",
            review: "Comprehensive analytics with detailed insights.",
            price: "$4,800.00",
            type: "$80.00 /hr",
            hours: "60 hours",
            status: 'completed',
        },
        // In Progress Jobs
        {
            title: "Full Stack AI-Powered SaaS Platform Development",
            dateRange: "Started: Oct 15, 2025",
            price: "$8,500.00",
            type: "$80.00 /hr",
            hours: "In progress",
            status: 'in-progress',
        },
        {
            title: "Custom Chromium Browser with Advanced Fingerprinting Protection",
            dateRange: "Started: Sep 20, 2025",
            price: "$6,000.00",
            type: "$80.00 /hr",
            hours: "In progress",
            status: 'in-progress',
        },
        {
            title: "React Native Mobile App with Backend API Integration",
            dateRange: "Started: Oct 1, 2025",
            price: "$5,200.00",
            type: "$80.00 /hr",
            hours: "In progress",
            status: 'in-progress',
        },
        {
            title: "Cloud-Based Web Application with AWS Integration",
            dateRange: "Started: Sep 25, 2025",
            price: "$7,800.00",
            type: "$80.00 /hr",
            hours: "In progress",
            status: 'in-progress',
        },
        // Additional jobs to reach 117 total with varied amounts
        {
            title: "Enterprise Chromium Browser Customization Project",
            rating: 5.0,
            dateRange: "Mar 15, 2024 - Dec 20, 2024",
            review: "Outstanding work on the browser customization. Professional and delivered exactly as promised.",
            price: "$50,345.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Full Stack Web Application with React and Node.js",
            rating: 5.0,
            dateRange: "Feb 10, 2024 - Nov 15, 2024",
            review: "Excellent developer, very responsive and professional throughout the project.",
            price: "$51,687.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Advanced Automation System Development",
            rating: 5.0,
            dateRange: "Jan 5, 2024 - Oct 10, 2024",
            review: "Great communication and technical skills. Highly recommended!",
            price: "$48,923.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Mobile App Development with React Native",
            rating: 5.0,
            dateRange: "Dec 1, 2023 - Aug 20, 2024",
            review: "Professional work, delivered on time with great quality.",
            price: "$52,456.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "E-commerce Platform Development",
            rating: 5.0,
            dateRange: "Nov 15, 2023 - Jul 5, 2024",
            review: "Excellent developer, very satisfied with the results.",
            price: "$12,345.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "API Integration and Backend Development",
            rating: 4.8,
            dateRange: "Oct 20, 2023 - Jun 15, 2024",
            review: "Great technical expertise and communication skills.",
            price: "$14,892.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Desktop Application with Electron Framework",
            rating: 4.9,
            dateRange: "Sep 10, 2023 - May 20, 2024",
            review: "The Electron app turned out great! Smooth performance and clean architecture. Minor UI tweaks needed but overall excellent.",
            price: "$15,789.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Web Scraping and Data Processing System",
            rating: 4.7,
            dateRange: "Aug 5, 2023 - Apr 15, 2024",
            review: "Good scraping solution that handles various sites well. Some edge cases needed refinement but solid overall work.",
            price: "$5,000.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Database Optimization and Migration",
            rating: 4.8,
            dateRange: "Jul 20, 2023 - Mar 10, 2024",
            review: "Database migration completed successfully with zero downtime. Performance improvements were noticeable immediately.",
            price: "$5,000.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "UI/UX Design and Frontend Development",
            dateRange: "Jun 15, 2023 - Feb 5, 2024",
            price: "$5,000.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Chrome Extension for Productivity Tools",
            rating: 5.0,
            dateRange: "May 10, 2023 - Jan 20, 2024",
            review: "Love the extension! It's become essential to my workflow. Clean code and great documentation included.",
            price: "$2,000.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "API Development with REST and GraphQL",
            rating: 5.0,
            dateRange: "Apr 5, 2023 - Dec 15, 2023",
            review: "Professional developer, great technical skills.",
            price: "$2,000.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Cloud Infrastructure Setup and Configuration",
            rating: 5.0,
            dateRange: "Mar 1, 2023 - Nov 10, 2023",
            review: "Excellent work on cloud setup, very reliable.",
            price: "$2,000.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Bug Fixes and Code Optimization",
            rating: 5.0,
            dateRange: "Feb 15, 2023 - Oct 5, 2023",
            review: "Quick response and efficient problem solving.",
            price: "$1,000.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Website Redesign and Modernization",
            dateRange: "Jan 20, 2023 - Sep 15, 2023",
            price: "$1,000.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Security Audit and Implementation",
            rating: 5.0,
            dateRange: "Dec 10, 2022 - Aug 20, 2023",
            review: "Comprehensive security audit found several vulnerabilities. All issues were patched promptly. Very thorough work!",
            price: "$1,000.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Performance Optimization for Web Application",
            rating: 5.0,
            dateRange: "Nov 5, 2022 - Jul 15, 2023",
            review: "Page load times improved by 60%! The optimizations made a huge difference. Highly recommend for performance work.",
            price: "$1,000.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Third-Party Integration Development",
            rating: 5.0,
            dateRange: "Oct 20, 2022 - Jun 10, 2023",
            review: "Stripe and PayPal integrations work perfectly. Clean implementation with proper error handling.",
            price: "$1,000.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Custom Dashboard Development",
            dateRange: "Sep 15, 2022 - May 5, 2023",
            price: "$1,000.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Payment Gateway Integration",
            rating: 5.0,
            dateRange: "Aug 10, 2022 - Apr 20, 2023",
            review: "Payment processing is now seamless. The integration handles edge cases well. Very reliable!",
            price: "$1,000.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Email System Development",
            rating: 5.0,
            dateRange: "Jul 5, 2022 - Mar 15, 2023",
            review: "Reliable email system, works perfectly.",
            price: "$1,000.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Automated Testing Suite Development",
            rating: 5.0,
            dateRange: "Jun 1, 2022 - Feb 10, 2023",
            review: "Comprehensive testing suite, very thorough.",
            price: "$1,000.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Data Migration and ETL Process",
            rating: 5.0,
            dateRange: "May 15, 2022 - Jan 5, 2023",
            review: "Smooth data migration, no issues.",
            price: "$1,000.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Real-time Chat Application",
            rating: 5.0,
            dateRange: "Apr 10, 2022 - Dec 20, 2022",
            review: "Great real-time functionality, works well.",
            price: "$1,000.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Admin Panel Development",
            rating: 5.0,
            dateRange: "Mar 5, 2022 - Nov 15, 2022",
            review: "Intuitive admin panel, easy to use.",
            price: "$1,000.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Microservices Architecture Implementation",
            rating: 5.0,
            dateRange: "Feb 20, 2022 - Oct 10, 2022",
            review: "Well-structured microservices, excellent architecture.",
            price: "$800.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Content Management System Development",
            rating: 5.0,
            dateRange: "Jan 15, 2022 - Sep 5, 2022",
            review: "Flexible CMS, meets all requirements.",
            price: "$800.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Analytics Dashboard Implementation",
            rating: 5.0,
            dateRange: "Dec 10, 2021 - Aug 20, 2022",
            review: "Great analytics visualization, very insightful.",
            price: "$800.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Multi-language Support Implementation",
            rating: 5.0,
            dateRange: "Nov 5, 2021 - Jul 15, 2022",
            review: "Perfect i18n implementation, works seamlessly.",
            price: "$800.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Search Functionality Enhancement",
            rating: 5.0,
            dateRange: "Oct 20, 2021 - Jun 10, 2022",
            review: "Fast and accurate search, great improvement.",
            price: "$800.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Notification System Development",
            rating: 5.0,
            dateRange: "Sep 15, 2021 - May 5, 2022",
            review: "Reliable notification system, works perfectly.",
            price: "$800.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "File Upload and Management System",
            rating: 5.0,
            dateRange: "Aug 10, 2021 - Apr 20, 2022",
            review: "Efficient file management, handles large files well.",
            price: "$500.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "User Authentication System",
            rating: 5.0,
            dateRange: "Jul 5, 2021 - Mar 15, 2022",
            review: "Secure authentication, well implemented.",
            price: "$500.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Report Generation System",
            rating: 5.0,
            dateRange: "Jun 1, 2021 - Feb 10, 2022",
            review: "Comprehensive reporting, very useful.",
            price: "$500.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Backup and Recovery System",
            rating: 5.0,
            dateRange: "May 15, 2021 - Jan 5, 2022",
            review: "Reliable backup system, peace of mind.",
            price: "$500.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Logging and Monitoring System",
            rating: 5.0,
            dateRange: "Apr 10, 2021 - Dec 20, 2021",
            review: "Excellent monitoring, very detailed logs.",
            price: "$500.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "API Documentation and Testing",
            rating: 5.0,
            dateRange: "Mar 5, 2021 - Nov 15, 2021",
            review: "Well-documented API, easy to understand.",
            price: "$500.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Code Review and Refactoring",
            rating: 5.0,
            dateRange: "Feb 20, 2021 - Oct 10, 2021",
            review: "Clean code refactoring, much improved.",
            price: "$500.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Database Schema Design",
            rating: 5.0,
            dateRange: "Jan 15, 2021 - Sep 5, 2021",
            review: "Well-designed schema, scalable structure.",
            price: "$500.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Responsive Design Implementation",
            rating: 5.0,
            dateRange: "Dec 10, 2020 - Aug 20, 2021",
            review: "Perfect responsive design, works on all devices.",
            price: "$500.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "WebSocket Real-time Features",
            rating: 5.0,
            dateRange: "Nov 5, 2020 - Jul 15, 2021",
            review: "Great real-time features, very responsive.",
            price: "$500.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Large Scale Application Architecture",
            rating: 5.0,
            dateRange: "Oct 20, 2020 - Jun 10, 2021",
            review: "Excellent architecture, very scalable.",
            price: "$45,678.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Chromium Browser Development Long Term Contract",
            rating: 5.0,
            dateRange: "Jan 4, 2025 - Dec 11, 2025",
            review: "Excellent long-term collaboration on Chromium browser development. Umar's expertise and consistent delivery of high-quality work made this project a success. Clear communication throughout and exceeded expectations - highly recommended!",
            price: "$70,356.43",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Advanced Browser Automation System",
            rating: 5.0,
            dateRange: "Aug 10, 2020 - Apr 20, 2021",
            review: "Sophisticated automation, works flawlessly.",
            price: "$11,234.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Custom CRM Development",
            rating: 5.0,
            dateRange: "Jul 5, 2020 - Mar 15, 2021",
            review: "Tailored CRM solution, meets all needs.",
            price: "$13,567.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "E-learning Platform Development",
            rating: 5.0,
            dateRange: "Jun 1, 2020 - Feb 10, 2021",
            review: "Great e-learning platform, user-friendly.",
            price: "$5,000.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Social Media Integration",
            rating: 5.0,
            dateRange: "May 15, 2020 - Jan 5, 2021",
            review: "Seamless social media integration.",
            price: "$2,000.00",
            type: "Fixed price",
            status: 'completed',
        },
        {
            title: "Ongoing Maintenance and Support",
            rating: 5.0,
            dateRange: "Started: Oct 1, 2025",
            price: "$1,500.00",
            type: "$50.00 /hr",
            hours: "In progress",
            status: 'in-progress',
        },
        {
            title: "New Feature Development",
            rating: 5.0,
            dateRange: "Started: Sep 20, 2025",
            price: "$2,200.00",
            type: "$55.00 /hr",
            hours: "In progress",
            status: 'in-progress',
        },
        {
            title: "System Upgrade Project",
            rating: 5.0,
            dateRange: "Started: Sep 15, 2025",
            price: "$3,500.00",
            type: "$70.00 /hr",
            hours: "In progress",
            status: 'in-progress',
        },
    ];

    // Helper function to parse price string to number
    const parsePrice = (priceStr: string): number => {
        if (!priceStr) return 0;
        const cleaned = priceStr.replace(/[$,]/g, '');
        return parseFloat(cleaned) || 0;
    };

    // Helper function to parse date from dateRange
    const parseDate = (dateRange: string): Date => {
        // For date ranges like "Jan 4, 2025 - Dec 11, 2025", extract the end date (latest)
        const dateRangeMatch = dateRange.match(/(\w{3} \d{1,2}, \d{4})\s*-\s*(\w{3} \d{1,2}, \d{4})/);
        if (dateRangeMatch) {
            // Return the end date (second date) for sorting by newest completed
            return new Date(dateRangeMatch[2]);
        }
        // If "Started:" format, use that date
        const startedMatch = dateRange.match(/Started: (\w{3} \d{1,2}, \d{4})/);
        if (startedMatch) {
            return new Date(startedMatch[1]);
        }
        // Try to extract single date
        const singleDateMatch = dateRange.match(/(\w{3} \d{1,2}, \d{4})/);
        if (singleDateMatch) {
            return new Date(singleDateMatch[1]);
        }
        // Default to current date if can't parse
        return new Date();
    };

    // Sort function
    const sortJobs = (jobsToSort: Job[]): Job[] => {
        const sorted = [...jobsToSort];
        switch (sortOption) {
            case 'newest':
                return sorted.sort((a, b) => {
                    const dateA = parseDate(a.dateRange);
                    const dateB = parseDate(b.dateRange);
                    return dateB.getTime() - dateA.getTime();
                });
            case 'highest-rated':
                return sorted.sort((a, b) => {
                    const ratingA = a.rating || 0;
                    const ratingB = b.rating || 0;
                    if (ratingB !== ratingA) return ratingB - ratingA;
                    // If same rating, sort by newest
                    const dateA = parseDate(a.dateRange);
                    const dateB = parseDate(b.dateRange);
                    return dateB.getTime() - dateA.getTime();
                });
            case 'lowest-rated':
                return sorted.sort((a, b) => {
                    const ratingA = a.rating || 0;
                    const ratingB = b.rating || 0;
                    if (ratingA !== ratingB) return ratingA - ratingB;
                    // If same rating, sort by newest
                    const dateA = parseDate(a.dateRange);
                    const dateB = parseDate(b.dateRange);
                    return dateB.getTime() - dateA.getTime();
                });
            case 'largest':
                return sorted.sort((a, b) => {
                    const priceA = parsePrice(a.price || '');
                    const priceB = parsePrice(b.price || '');
                    if (priceB !== priceA) return priceB - priceA;
                    // If same price, sort by newest
                    const dateA = parseDate(a.dateRange);
                    const dateB = parseDate(b.dateRange);
                    return dateB.getTime() - dateA.getTime();
                });
            default:
                return sorted;
        }
    };

    // Filter jobs based on active tab
    const filteredJobs = allJobs.filter(job => job.status === activeTab || (activeTab === 'completed' && !job.status));
    // Sort the filtered jobs
    const jobs = sortJobs(filteredJobs);
    const totalPages = Math.ceil(jobs.length / ITEMS_PER_PAGE);
    const currentJobs = jobs.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

    // Close dropdown when clicking outside
    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (sortDropdownRef.current && !sortDropdownRef.current.contains(event.target as Node)) {
                setIsSortDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const handleTabChange = (tab: 'completed' | 'in-progress') => {
        setActiveTab(tab);
        setCurrentPage(1); // Reset to first page when switching tabs
    };

    const handleSortChange = (option: 'newest' | 'highest-rated' | 'lowest-rated' | 'largest') => {
        setSortOption(option);
        setIsSortDropdownOpen(false);
        setCurrentPage(1); // Reset to first page when sorting changes
    };

    const handleJobClick = (job: Job) => {
        setSelectedJob(job);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedJob(null);
    };

    const completedJobsCount = allJobs.filter(job => job.status === 'completed' || !job.status).length;
    const inProgressJobsCount = allJobs.filter(job => job.status === 'in-progress').length;

    return (
        <div className="mt-8 border-t border-[#e4ebe4] pt-8">
            <div className="flex justify-between items-center mb-4">
                <h2 className={STYLES.SECTION_HEADER}>Work history</h2>
                {/* Sort Dropdown */}
                <div ref={sortDropdownRef} className="relative">
                    <button 
                        type="button"
                        onClick={() => setIsSortDropdownOpen(!isSortDropdownOpen)}
                        className="p-2 rounded-full hover:bg-[#f2f7f2] transition-colors border border-[#e4ebe4] flex items-center justify-center bg-white"
                        aria-label="Sort options"
                    >
                        <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            fill="none" 
                            aria-hidden="true" 
                            viewBox="0 0 24 24" 
                            role="img"
                            width="16"
                            height="16"
                        >
                            <path 
                                vectorEffect="non-scaling-stroke" 
                                stroke="#108a00" 
                                strokeLinecap="round" 
                                strokeLinejoin="round" 
                                strokeWidth="1.5" 
                                d="M20 6.5L16.5 3 13 6.5M16.5 3v18M4 17.5L7.5 21l3.5-3.5M7.5 21V3"
                            />
                    </svg>
                </button>
                    
                    {isSortDropdownOpen && (
                        <>
                            {/* Triangle pointer */}
                            <div className="absolute top-full right-4 w-0 h-0 border-l-[6px] border-r-[6px] border-b-[6px] border-l-transparent border-r-transparent border-b-white z-10"></div>
                            
                            {/* Dropdown menu */}
                            <div className="absolute top-full right-0 mt-2 bg-white border border-[#e4ebe4] rounded-lg shadow-lg z-50 min-w-[180px] py-1">
                                <button
                                    onClick={() => handleSortChange('newest')}
                                    className="w-full text-left px-4 py-2 text-[#181818] hover:bg-[#f5f5f5] transition-colors flex items-center justify-between text-[14px] font-[500] tracking-[0.48px]"
                                >
                                    <span>Newest first</span>
                                    {sortOption === 'newest' && (
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M20 6L9 17l-5-5" stroke="#181818" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    )}
                                </button>
                                <button
                                    onClick={() => handleSortChange('highest-rated')}
                                    className="w-full text-left px-4 py-2 text-[#181818] hover:bg-[#f5f5f5] transition-colors flex items-center justify-between text-[14px] font-[500] tracking-[0.48px]"
                                >
                                    <span>Highest rated</span>
                                    {sortOption === 'highest-rated' && (
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M20 6L9 17l-5-5" stroke="#181818" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    )}
                                </button>
                                <button
                                    onClick={() => handleSortChange('lowest-rated')}
                                    className="w-full text-left px-4 py-2 text-[#181818] hover:bg-[#f5f5f5] transition-colors flex items-center justify-between text-[14px] font-[500] tracking-[0.48px]"
                                >
                                    <span>Lowest rated</span>
                                    {sortOption === 'lowest-rated' && (
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M20 6L9 17l-5-5" stroke="#181818" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    )}
                                </button>
                                <button
                                    onClick={() => handleSortChange('largest')}
                                    className="w-full text-left px-4 py-2 text-[#181818] hover:bg-[#f5f5f5] transition-colors flex items-center justify-between text-[14px] font-[500] tracking-[0.48px]"
                                >
                                    <span>Largest projects</span>
                                    {sortOption === 'largest' && (
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M20 6L9 17l-5-5" stroke="#181818" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 mb-6 border-b border-[#e4ebe4]">
                <button
                    onClick={() => handleTabChange('completed')}
                    className={`pb-2 px-1 transition-all duration-200 cursor-pointer ${
                        activeTab === 'completed' 
                            ? 'border-b-2 border-[#181818]' 
                            : 'hover:border-b-2 hover:border-[#e4ebe4]'
                    }`}
                    type="button"
                >
                    <h3 className={`${STYLES.SUB_HEADER} transition-colors duration-200 ${
                        activeTab === 'completed' 
                            ? 'text-[#181818] font-medium' 
                            : 'text-[#676767] hover:text-[#181818]'
                    }`}>
                        Completed jobs ({completedJobsCount})
                    </h3>
                </button>
                <button
                    onClick={() => handleTabChange('in-progress')}
                    className={`pb-2 px-1 transition-all duration-200 cursor-pointer ${
                        activeTab === 'in-progress' 
                            ? 'border-b-2 border-[#181818]' 
                            : 'hover:border-b-2 hover:border-[#e4ebe4]'
                    }`}
                    type="button"
                >
                    <h3 className={`${STYLES.SUB_HEADER} transition-colors duration-200 ${
                        activeTab === 'in-progress' 
                            ? 'text-[#181818] font-medium' 
                            : 'text-[#676767] hover:text-[#181818]'
                    }`}>
                        In progress ({inProgressJobsCount})
                    </h3>
                </button>
            </div>

            <div className="space-y-0">
                {currentJobs.map((job, index) => (
                    <JobItem
                        key={index}
                        job={job}
                        isLast={index === currentJobs.length - 1}
                        onJobClick={handleJobClick}
                    />
                ))}
            </div>

            {totalPages > 1 && (
                <div className={STYLES.PAGINATION_CONTAINER}>
                    <button
                        onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                        className={STYLES.PAGINATION_ARROW}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>

                    {/* Upwork Style Pagination - Show pages around current page */}
                    {(() => {
                        const pages: (number | string)[] = [];
                        
                        if (totalPages <= 5) {
                            // Show all pages if 5 or less
                            for (let i = 1; i <= totalPages; i++) {
                                pages.push(i);
                            }
                        } else {
                            // Show pages around current page
                            if (currentPage <= 3) {
                                // Show first 4 pages
                                for (let i = 1; i <= 4; i++) {
                                    pages.push(i);
                                }
                                pages.push('...');
                            } else if (currentPage >= totalPages - 2) {
                                // Show last 4 pages
                                pages.push(1);
                                pages.push('...');
                                for (let i = totalPages - 3; i <= totalPages; i++) {
                                    pages.push(i);
                                }
                            } else {
                                // Show pages around current (e.g., ... 3 4 5 6 ...)
                                pages.push(1);
                                pages.push('...');
                                for (let i = currentPage - 1; i <= currentPage + 2; i++) {
                                    pages.push(i);
                                }
                                if (currentPage + 2 < totalPages) {
                                    pages.push('...');
                                }
                            }
                        }

                        return pages.map((item, index) => {
                            if (item === '...') {
                                return (
                                    <span key={`ellipsis-${index}`} className="text-[#181818] px-2 text-[16px]">
                                        ...
                                    </span>
                                );
                            }
                            const pageNum = typeof item === 'number' ? item : parseInt(String(item), 10);
                            const isActive = Number(currentPage) === Number(pageNum);
                        return (
                            <button
                                    key={`page-${pageNum}`}
                                onClick={() => handlePageChange(pageNum)}
                                    className={isActive ? STYLES.ACTIVE_PAGE_NUMBER : STYLES.PAGE_NUMBER}
                                    aria-current={isActive ? "page" : undefined}
                                    data-active={isActive}
                                    style={isActive ? { 
                                        borderWidth: '2px',
                                        borderStyle: 'solid',
                                        borderColor: '#181818',
                                        boxSizing: 'border-box'
                                    } : undefined}
                            >
                                {pageNum}
                            </button>
                        );
                        });
                    })()}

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
            )}

            {/* Job Detail Modal */}
            {isModalOpen && selectedJob && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-black bg-opacity-15"
                        onClick={handleCloseModal}
                    />
                    
                    {/* Modal */}
                    <div className="relative bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col z-[101]">
                        {/* Modal Header */}
                        <div className="sticky top-0 bg-white border-b border-[#e4ebe4] px-4 md:px-6 py-4 flex justify-between items-start">
                            <h2 id="modal-title" className="text-[20px] md:text-[24px] font-[500] text-[#181818] pr-4 tracking-[0.48px] leading-[28px] md:leading-[32px]">
                                {selectedJob.title}
                            </h2>
                            <button
                                onClick={handleCloseModal}
                                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors flex-shrink-0"
                                type="button"
                                aria-label="Close the dialog"
                            >
                                <span className="sr-only">Close the dialog</span>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={1.5}
                                    stroke="var(--icon-color, #001e00)"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeMiterlimit="10"
                                    className="w-5 h-5"
                                >
                                    <path vectorEffect="non-scaling-stroke" d="M4 4l16 16m0-16L4 20" />
                                </svg>
                            </button>
                        </div>

                        {/* Modal Content - Scrollable */}
                        <div className="px-4 md:px-6 py-4 overflow-y-auto flex-1">
                            {/* Job Details Grid - Upwork Style 7-5 split */}
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 mb-6">
                                {/* Left Column - Duration (7 columns) */}
                                <div className="md:col-span-7 mb-3">
                                    <div className="text-[16px] text-[#181818] font-[500] tracking-[0.48px] leading-[24px]">
                                        {selectedJob.dateRange}
                                    </div>
                                </div>
                                
                                {/* Right Column - Hours, Rate, Earnings (5 columns) */}
                                <div className="md:col-span-5">
                                    {selectedJob.hours && (
                                        <div className="mb-3">
                                            <span className="text-[16px] text-[#181818] font-[500] tracking-[0.48px] leading-[24px]">
                                                {selectedJob.hours.replace(' hours', '')}
                                            </span>
                                            <span className="text-[16px] text-[#181818] font-[500] tracking-[0.48px] leading-[24px] ml-1">
                                                hours
                                            </span>
                                        </div>
                                    )}
                                    <div className="mb-3">
                                        <span className="text-[16px] text-[#181818] font-[500] tracking-[0.48px] leading-[24px]">
                                            {selectedJob.type.includes('/hr') || selectedJob.type.includes(' /hr') 
                                                ? selectedJob.type.replace(' /hr', '').replace('/hr', '').trim()
                                                : selectedJob.type}
                                        </span>
                                        {(selectedJob.type.includes('/hr') || selectedJob.type.includes(' /hr')) && (
                                            <span className="text-[16px] text-[#181818] font-[500] tracking-[0.48px] leading-[24px] ml-1">
                                                /hr
                                            </span>
                                        )}
                                    </div>
                                    <div className="mb-3">
                                        <span className="text-[16px] text-[#181818] font-[500] tracking-[0.48px] leading-[24px]">
                                            {selectedJob.price}
                                        </span>
                                        <span className="text-[16px] text-[#181818] font-[500] tracking-[0.48px] leading-[24px] ml-1">
                                            earned
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Client's Review Section */}
                            <div className="mb-4">
                                <h4 className="text-[18px] font-[500] text-[#181818] mb-3 tracking-[0.48px] leading-[24px]">
                                    Client's review
                                </h4>
                                <div className="mt-3">
                                    {selectedJob.review ? (
                                        <p className="text-[16px] text-[#181818] font-[400] leading-[24px] tracking-[0.48px] mb-0 break-words whitespace-pre-line">
                                            "{selectedJob.review}"
                                        </p>
                                    ) : selectedJob.status === 'in-progress' ? (
                                        <p className="text-[16px] text-[#676767] font-[400] tracking-[0.48px] leading-[24px] mb-0">
                                            Job in progress
                                        </p>
                                    ) : (
                                        <p className="text-[16px] text-[#676767] font-[400] tracking-[0.48px] leading-[24px] mb-0">
                                            No feedback given
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Divider */}
                            <div className="h-px bg-[#e4ebe4] my-4"></div>

                            {/* Freelancer's Review Section */}
                            {selectedJob.rating && (
                                <div className="mb-4">
                                    <h4 className="text-[18px] font-[500] text-[#181818] mb-3 tracking-[0.48px] leading-[24px]">
                                        Freelancer's review to the client
                                    </h4>
                                    <div className="mb-3 flex items-center">
                                        <div className="flex items-center mr-3">
                                            {[...Array(5)].map((_, i) => (
                                                <svg
                                                    key={i}
                                                    width="16"
                                                    height="16"
                                                    viewBox="0 0 14 14"
                                                    fill={STYLES.STARS_COLOR}
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="mr-0.5"
                                                >
                                                    <path d="M7.00004 0.875L8.93204 4.788L13.25 5.418L10.125 8.463L10.862 12.761L7.00004 10.731L3.13804 12.761L3.87504 8.463L0.750038 5.418L5.06804 4.788L7.00004 0.875Z" />
                                                </svg>
                                            ))}
                                            <span className="text-[14px] font-[500] text-[#181818] ml-2 tracking-[0.48px] leading-[0px]">
                                                {selectedJob.rating.toFixed(1)}
                                            </span>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-[16px] text-[#181818] font-[500] italic leading-[24px] tracking-[0.48px] mb-3 break-words whitespace-pre-line">
                                            "Great client to work with"
                                        </p>
                                    </div>
                                </div>
                            )}

                            {/* Divider */}
                            {selectedJob.rating && (
                                <div className="h-px bg-[#e4ebe4] my-4"></div>
                            )}

                            {/* Job Description Section */}
                            <div>
                                <h4 className="text-[18px] font-[500] text-[#181818] mb-6 tracking-[0.48px] leading-[24px]">
                                    Job description
                                </h4>
                                <div>
                                    <p className="text-[16px] font-[500] text-[#181818] tracking-[0.48px] leading-[23px] mb-0">
                                        This job is private
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="sticky bottom-0 bg-white border-t border-[#e4ebe4] px-4 md:px-6 py-4 flex justify-end">
                            <button
                                onClick={handleCloseModal}
                                className="bg-[#14A800] text-white font-[500] px-6 py-2.5 rounded-lg hover:bg-[#108a00] transition-colors text-[16px] tracking-[0.48px]"
                                type="button"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WorkHistory;
