"use client";

import React from "react";

// ==========================================
// SKILLS SECTION STYLES
// ==========================================
const STYLES = {
    SECTION_HEADER: "text-[24px] tracking-[0.36px] font-medium text-[#181818] mb-6",
    SKILLS_CONTAINER: "flex flex-wrap gap-2",
    SKILL_TAG: "inline-block bg-[#E9E9E9] tracking-[0.48px] text-[#181818] px-4 py-1 rounded-full text-[14px] font-[500] hover:bg-[#e4ebe4] transition-colors",
};

const Skills = () => {
    const skills = [
        "Chromium",
        "Chromium OS",
        "Web Browser",
        "React",
        "Web Design",
        "Web Development",
        "Google Chrome Extension",
        "Browser Extension",
        "Desktop Application",
        "Electron",
        "Flutter",
        "Mobile App Development",
        "SaaS Development",
        "Full-Stack Development",
        "AI Implementation",
        "C++",
    ];

    return (
        <div className="mt-8 pt-8 border-t border-[#e4ebe4]">
            <h2 className={STYLES.SECTION_HEADER}>Skills</h2>
            <div className={STYLES.SKILLS_CONTAINER}>
                {skills.map((skill, index) => (
                    <span key={index} className={STYLES.SKILL_TAG}>
                        {skill}
                    </span>
                ))}
            </div>
        </div>
    );
};

export default Skills;
