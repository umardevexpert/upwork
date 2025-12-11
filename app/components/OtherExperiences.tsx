"use client";

import React from "react";

// ==========================================
// OTHER EXPERIENCES SECTION STYLES - EDIT STYLING HERE
// ==========================================
const STYLES = {
    // Section Container
    SECTION_CONTAINER: "mt-0 md:border md:border-gray-200 bg-white px-2 py-2 rounded-lg mt-5 pt-8 pb-8 pl-0 pr-0 bg-white md:border-t md:border-[#e4ebe4]",
    INNER_CONTAINER: "max-w-[1104px] mx-auto",

    // Heading Container
    HEADING_WRAPPER: "",
    SECTION_HEADER: "text-[28px] tracking-[0.48px] font-[500] text-[#181818] mb-6 pb-4 border-b border-[#e4ebe4] px-[15px] md:px-9",

    // Experiences List Container
    EXPERIENCES_WRAPPER: "",

    // Experience Card
    EXPERIENCE_CARD_WRAPPER: "mb-6 pb-6 border-b border-[#e4ebe4] last:border-b-0 px-[15px] md:px-9",
    EXPERIENCE_TITLE: "text-[24px] font-[500] tracking-[0.48px] text-[#181818] mb-3",
    EXPERIENCE_DESCRIPTION: "text-[16px] font-[500] tracking-[0.48px] text-[#676767] leading-relaxed",
    BULLET_ITEM: "flex items-start gap-2 mb-1",
    BULLET_ICON: "text-[#ff6b00] mt-1 flex-shrink-0",
    MORE_LINK: "text-[14px] text-[#14a800] font-[400] cursor-pointer hover:underline inline-block mt-1",
};

// ==========================================
// OTHER EXPERIENCES DATA - ADD/EDIT EXPERIENCES HERE
// ==========================================
interface Experience {
    id: number;
    title: string;
    description: string;
    fullDescription: string;
    isBulletList?: boolean;
}

const EXPERIENCES_DATA: Experience[] = [
    {
        id: 1,
        title: "⭐ Full Stack Developer",
        description: "Custom Chromium & Brave Browser Development | OS Engineering (Linux, ChromiumOS, AOSP) | Tauri, Electron, CEF, QT, C++, C#, Rust, Go | Mobile Apps (Flutter, React Native, Swift, Kotlin, Java) | Modern Web Development (Next.js, React, Vue, Angular, Node.js, Django, Laravel, ASP.NET, Golang) | Desktop & Web Apps (C#, .NET, Python, JavaFX, Tkinter) | Automation & Web Scraping | Browser Extensions, API Development.",
        fullDescription: "Custom Chromium & Brave Browser Development | OS Engineering (Linux, ChromiumOS, AOSP) | Tauri, Electron, CEF, QT, C++, C#, Rust, Go | Mobile Apps (Flutter, React Native, Swift, Kotlin, Java) | Modern Web Development (Next.js, React, Vue, Angular, Node.js, Django, Laravel, ASP.NET, Golang) | Desktop & Web Apps (C#, .NET, Python, JavaFX, Tkinter) | Automation & Web Scraping | Browser Extensions, API Development.",
    },
    {
        id: 2,
        title: "⭐ Chromium & Brave Browser Development",
        description: "Custom Browser Development | OS Engineering (Linux, ChromiumOS, AOSP) | Tauri, Electron, CEF, QT, C++, C#, Rust, Go | Automation & Web Scraping | Browser Extensions, API Integration.",
        fullDescription: "Custom Browser Development | OS Engineering (Linux, ChromiumOS, AOSP) | Tauri, Electron, CEF, QT, C++, C#, Rust, Go | Automation & Web Scraping | Browser Extensions, API Integration.",
    },
    {
        id: 3,
        title: "⭐ Desktop & Web Apps Developer",
        description: "Desktop & Web Apps (C#, .NET, Python, Electron, JavaFX, Tkinter) | Automation & Web Scraping | Browser Extensions | API Development",
        fullDescription: "Desktop & Web Apps (C#, .NET, Python, Electron, JavaFX, Tkinter) | Automation & Web Scraping | Browser Extensions | API Development",
    },
];

// ==========================================
// OTHER EXPERIENCES COMPONENT
// ==========================================
const OtherExperiences = () => {
    const renderDescription = (exp: Experience) => {
        const text = exp.description;
        const lines = text.split('\n');

        if (exp.isBulletList) {
            return (
                <div>
                    {lines.map((line, index) => (
                        <div key={index} className={STYLES.BULLET_ITEM}>
                            <span className={STYLES.BULLET_ICON}>◆</span>
                            <span>{line}</span>
                        </div>
                    ))}
                </div>
            );
        } else {
            return (
                <div>
                    {lines.map((line, index) => (
                        <p key={index} className="mb-1">{line}</p>
                    ))}
                </div>
            );
        }
    };

    return (
        <div className={STYLES.SECTION_CONTAINER}>
            <div className={STYLES.INNER_CONTAINER}>
                {/* Heading Section */}
                <div className={STYLES.HEADING_WRAPPER}>
                    <h2 className={STYLES.SECTION_HEADER}>Other experiences</h2>
                </div>

                {/* Experiences List */}
                <div className={STYLES.EXPERIENCES_WRAPPER}>
                    {EXPERIENCES_DATA.map((exp) => (
                        <div key={exp.id} className={STYLES.EXPERIENCE_CARD_WRAPPER}>
                            <h3 className={STYLES.EXPERIENCE_TITLE}>{exp.title}</h3>
                            <div className={STYLES.EXPERIENCE_DESCRIPTION}>
                                {renderDescription(exp)}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default OtherExperiences;



