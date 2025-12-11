"use client";

import React, { useState } from "react";

// ==========================================
// EMPLOYMENT HISTORY SECTION STYLES - EDIT STYLING HERE
// ==========================================
const STYLES = {
    // Section Container
    SECTION_CONTAINER: "mt-0 md:border md:border-gray-200 bg-white px-2 py-2 rounded-lg mt-5 pt-8 pb-8 pl-0 pr-0 bg-white md:border-t md:border-[#e4ebe4]",
    INNER_CONTAINER: "max-w-[1104px] mx-auto",

    // Heading Container
    HEADING_WRAPPER: "",
    SECTION_HEADER: "text-[28px] font-[500] text-[#181818] mb-6 pb-4 border-b border-[#e4ebe4] px-[15px] md:px-9",

    // Jobs List Container
    JOBS_WRAPPER: "",

    // Job Card
    JOB_CARD_WRAPPER: "mb-6 pb-6 border-b border-[#e4ebe4] last:border-b-0 px-[15px] md:px-9",
    JOB_TITLE: "text-[24px] font-[500] text-[#181818] mb-1",
    JOB_DURATION: "text-[16px] font-[500] text-[#676767] mb-3",
    JOB_DESCRIPTION: "text-[16px] font-[500] text-[#676767] leading-relaxed",
    MORE_LINK: "text-[14px] text-[#14a800] font-[400] cursor-pointer hover:underline inline-block mt-1",
};

// ==========================================
// EMPLOYMENT DATA - ADD/EDIT JOBS HERE
// ==========================================
interface Job {
    id: number;
    title: string;
    duration: string;
    description: string;
    fullDescription: string;
}

const EMPLOYMENT_DATA: Job[] = [
    {
        id: 1,
        title: "⭐ Custom Browser & OS-Level Software Engineer | Independent",
        duration: "March 2020 - Present",
        description: "Building secure, scalable, custom Chromium-based browsers, OS-level systems (Linux, ChromiumOS, AOSP), and advanced automation solutions. Expertise in Electron, Tauri, CEF, QT, and .NET for desktop apps; React, Next.js, Vue, Angular, Node.js, Django, ASP.NET...",
        fullDescription: "Building secure, scalable, custom Chromium-based browsers, OS-level systems (Linux, ChromiumOS, AOSP), and advanced automation solutions. Expertise in Electron, Tauri, CEF, QT, and .NET for desktop apps; React, Next.js, Vue, Angular, Node.js, Django, ASP.NET"
    },
    {
        id: 2,
        title: "⭐ Automation, Desktop & Full-Stack Application Developer | Independen",
        duration: "May 2017 - Present",
        description: "Developing custom automation tools, desktop apps, and full-stack systems with a focus on security, performance, and scalability. Skilled in Electron, Tauri, CEF, QT, .NET, and Python for desktop; React, Next.js, Node.js, Django, ASP.NET for web; Flutter, React Native, Swift, Kotlin...",
        fullDescription: "Developing custom automation tools, desktop apps, and full-stack systems with a focus on security, performance, and scalability. Skilled in Electron, Tauri, CEF, QT, .NET, and Python for desktop; React, Next.js, Node.js, Django, ASP.NET for web; Flutter, React Native, Swift, Kotlin",
    },
    {
        id: 3,
        title: "Software Developer (React, NextJs) | SmartSoftware Solution",
        duration: "January 2017 - January 2019",
        description: "- Writing well-structured code\n- Communication with the customer and remote teams...",
        fullDescription: "- Writing well-structured code\n- Communication with the customer and remote teams\n- Building web applications from scratch\n- Learning and implementing best practices\n- Working in an agile development environment\n- Contributing to team projects and code reviews",
    },
];

// ==========================================
// EMPLOYMENT HISTORY COMPONENT
// ==========================================
const EmploymentHistory = () => {
    const [expandedJobs, setExpandedJobs] = useState<number[]>([]);

    const toggleDescription = (jobId: number) => {
        setExpandedJobs(prev =>
            prev.includes(jobId)
                ? prev.filter(id => id !== jobId)
                : [...prev, jobId]
        );
    };

    return (
        <div className={STYLES.SECTION_CONTAINER}>
            <div className={STYLES.INNER_CONTAINER}>
                {/* Heading Section */}
                <div className={STYLES.HEADING_WRAPPER}>
                    <h2 className={STYLES.SECTION_HEADER}>Employment history</h2>
                </div>

                {/* Jobs List */}
                <div className={STYLES.JOBS_WRAPPER}>
                    {EMPLOYMENT_DATA.map((job) => (
                        <div key={job.id} className={STYLES.JOB_CARD_WRAPPER}>
                            <h3 className={STYLES.JOB_TITLE}>{job.title}</h3>
                            <p className={STYLES.JOB_DURATION}>{job.duration}</p>
                            <div className={STYLES.JOB_DESCRIPTION}>
                                {expandedJobs.includes(job.id)
                                    ? job.fullDescription.split('\n').map((line, index) => (
                                        <p key={index} className="mb-1">{line}</p>
                                    ))
                                    : job.description.split('\n').map((line, index) => (
                                        <p key={index} className="mb-1">{line}</p>
                                    ))
                                }
                            </div>
                            <button
                                onClick={() => toggleDescription(job.id)}
                                className={STYLES.MORE_LINK}
                            >
                                {expandedJobs.includes(job.id) ? 'less' : 'more'}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default EmploymentHistory;
