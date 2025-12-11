"use client";

import React, { useState } from "react";
import Image from "next/image";

// ==========================================
// CERTIFICATIONS SECTION STYLES - EDIT STYLING HERE
// ==========================================
const STYLES = {
    // Section Container
    SECTION_CONTAINER: "mt-0 md:border md:border-gray-200 bg-white px-2 py-2 rounded-lg mt-5 pt-8 pb-8 pl-0 pr-0 bg-white md:border-t md:border-[#e4ebe4]",
    INNER_CONTAINER: "max-w-[1104px] mx-auto",

    // Heading Container - EDIT HEADING MARGIN/PADDING HERE
    HEADING_WRAPPER: "",
    SECTION_HEADER: "text-[28px] font-[500] text-[#181818] mb-6 pb-4 border-b border-[#e4ebe4] px-[15px] md:px-9",

    // Certificates List Container - EDIT CERTIFICATES MARGIN/PADDING HERE
    CERTIFICATES_WRAPPER: "",

    // Certificate Card
    CERT_CARD_WRAPPER: "mb-4 pb-4 pl-[15px] md:pl-6 pt-6 border-b border-[#e4ebe4] last:border-b-0",
    CERT_CARD_CONTENT: "flex flex-col md:flex-row gap-4 md:gap-15 px-[15px] md:px-9 items-start",
    CERT_BADGE: "w-16 h-16 md:w-20 md:h-20 flex-shrink-0 overflow-hidden bg-[#e4ebe4]",
    CERT_CONTENT: "flex-1 -mt-5",

    // Certificate Details
    CERT_TITLE: "text-[24px] font-[500] tracking-[0.48px] text-[#181818] mb-2",
    SKILL_TAGS_CONTAINER: "flex flex-wrap gap-2 mb-2 text-[14px] tracking-[0.48px] font-[400] text-[#181818]",
    SKILL_TAG: "inline-block bg-[#E9E9E9] text-[#181818] px-3 py-1 rounded-full text-[14px] font-[500]",
    CERT_INFO: "text-[16px] font-[500] tracking-[0.48px] text-[#181818] mb-1",
    SHOW_DESC_LINK: "text-[14px] text-[#14a800] tracking-[0.48px] font-[400] cursor-pointer",
    CERT_DESCRIPTION: "text-[16px] tracking-[0.48px] text-[#676767] leading-[24px] mt-4 mb-2",
};

// =======================================
// CERTIFICATE DATA - ADD/EDIT CERTIFICATES HERE
// =======================================
interface Certification {
    id: number;
    title: string;
    badge: string;
    skills: string[];
    provider: string;
    issued: string;
    description: string;
}

const CERTIFICATIONS_DATA: Certification[] = [
    {
        id: 1,
        title: "Upwork Skill Certification - React Front-End Development",
        badge: "/assets/certificationsupwork-react.png",
        skills: ["React", "Front-End Development"],
        provider: "Upwork",
        issued: "November 2024",
        description: "Certified talent demonstrate proficiency in React Front-End Development. They show expertise in developing complex React applications, ensuring efficient state management, and contributing significantly to the success of modern web projects. They also show the ability to design, implement, and maintain robust React-based solutions that adhere to industry best practices. To prove their skills, talent must achieve a passing score on a manually reviewed technical test.",
    },
    {
        id: 2,
        title: "Web Development Fundamentals",
        badge: "/assets/Web Development Fundamentals.png",
        skills: ["Web Development", "Ada", "Software Development"],
        provider: "IBM",
        issued: "October 2024",
        description: "This credential earner demonstrates knowledge of web development concepts, processes to develop, deploy, and test websites, and the tools and programming languages that web developers use. The individual has a conceptual understanding of how to develop an interactive website using HTML, CSS, and JavaScript in a simulated integrated development environment (IDE). The earner is aware of the job outlook in web development and is familiar with the skills required for success in various roles.",
    },
    {
        id: 3,
        title: "Full Stack AI Developer",
        badge: "/assets/Full Stack AI Developer.png",
        skills: ["Full Stack AI Development", "Ada", "AI/ML", "Software Development"],
        provider: "IBM",
        issued: "July 2023",
        description: "I worked in a training program in IBM, working on Aritfical Intelligence projects and tasks. I have enhanced the skills in python and front end react/Vue. I also worked on AI chatbot, integrations, Open AI and RAG systems. Now, I can build any full stack development project and integrate AI or build an AI website from scratch.",
    },
];

// ==========================================
// CERTIFICATIONS COMPONENT
// ==========================================
const Certifications = () => {
    const [expandedCerts, setExpandedCerts] = useState<number[]>([]);

    const toggleDescription = (certId: number) => {
        setExpandedCerts(prev =>
            prev.includes(certId)
                ? prev.filter(id => id !== certId)
                : [...prev, certId]
        );
    };

    return (
        <div className={STYLES.SECTION_CONTAINER}>
            <div className={STYLES.INNER_CONTAINER}>
                {/* Heading Section - Separate Container */}
                <div className={STYLES.HEADING_WRAPPER}>
                    <h2 className={STYLES.SECTION_HEADER}>Certifications</h2>
                </div>

                {/* Certificates List - Separate Container */}
                <div className={STYLES.CERTIFICATES_WRAPPER}>
                    {CERTIFICATIONS_DATA.map((cert) => (
                        <div key={cert.id} className={STYLES.CERT_CARD_WRAPPER}>
                            <div className={STYLES.CERT_CARD_CONTENT}>
                                <div className={STYLES.CERT_BADGE}>
                                    <Image
                                        src={cert.badge}
                                        alt={cert.title}
                                        width={80}
                                        height={80}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className={STYLES.CERT_CONTENT}>
                                    <h3 className={STYLES.CERT_TITLE}>{cert.title}</h3>
                                    <div className={STYLES.SKILL_TAGS_CONTAINER}>
                                        {cert.skills.map((skill, index) => (
                                            <span key={index} className={STYLES.SKILL_TAG}>
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                    <p className={STYLES.CERT_INFO}>Provider: {cert.provider}</p>
                                    <p className={STYLES.CERT_INFO}>Issued: {cert.issued}</p>
                                    <button
                                        onClick={() => toggleDescription(cert.id)}
                                        className={STYLES.SHOW_DESC_LINK}
                                    >
                                        {expandedCerts.includes(cert.id) ? 'Hide description' : 'Show description'}
                                    </button>

                                    {expandedCerts.includes(cert.id) && (
                                        <p className={STYLES.CERT_DESCRIPTION}>
                                            {cert.description}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Certifications;
