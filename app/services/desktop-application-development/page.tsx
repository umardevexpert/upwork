"use client";

import Image from "next/image";

export default function DesktopApplicationDevelopmentPage() {
  const handleContraClick = () => {
    window.open('https://contra.com/chromium?referralExperimentNid=DEFAULT_REFERRAL_PROGRAM&referrerUsername=chromium', '_blank');
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Desktop Application Development",
    "provider": {
      "@type": "Person",
      "name": "Umar Abdullah",
      "jobTitle": "Full Stack Developer"
    },
    "areaServed": "Worldwide",
    "description": "Desktop application development services for Windows, macOS, and Linux using Electron, Tauri, and native frameworks.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-b from-[#f5f5f5] to-white py-12 md:py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-[32px] md:text-[48px] font-[500] text-[#181818] mb-6 tracking-[0.48px] leading-tight">
            Desktop Application Development
          </h1>
          <p className="text-[18px] md:text-[22px] text-[#676767] leading-[28px] md:leading-[32px] tracking-[0.48px] max-w-3xl mx-auto">
            Cross-platform desktop applications using Electron, Tauri, and native frameworks. Powerful apps for Windows, macOS, and Linux.
          </p>
        </div>
      </div>

      <div className="py-12 md:py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-[24px] md:text-[36px] font-[500] text-[#181818] mb-8 text-center tracking-[0.48px]">
            Common Challenges & Solutions
          </h2>
          
          <div className="space-y-8 mb-12">
            <div className="bg-[#f8f9fa] rounded-lg p-6 md:p-8 border border-[#e4ebe4]">
              <h3 className="text-[20px] md:text-[24px] font-[500] text-[#181818] mb-4 tracking-[0.48px]">
                Challenge: Platform-Specific Development
              </h3>
              <p className="text-[16px] md:text-[18px] text-[#676767] leading-[26px] md:leading-[32px] tracking-[0.48px] mb-4">
                Building separate apps for Windows, macOS, and Linux requires different technologies and increases development time and cost.
              </p>
              <p className="text-[16px] md:text-[18px] text-[#181818] leading-[26px] md:leading-[32px] tracking-[0.48px] font-[500]">
                My Solution: Cross-platform frameworks like Electron and Tauri allow one codebase to run on all major operating systems, saving time and money.
              </p>
            </div>

            <div className="bg-[#f8f9fa] rounded-lg p-6 md:p-8 border border-[#e4ebe4]">
              <h3 className="text-[20px] md:text-[24px] font-[500] text-[#181818] mb-4 tracking-[0.48px]">
                Challenge: Performance & Resource Usage
              </h3>
              <p className="text-[16px] md:text-[18px] text-[#676767] leading-[26px] md:leading-[32px] tracking-[0.48px] mb-4">
                Desktop apps that consume too much memory or CPU can slow down users' systems and create a poor experience.
              </p>
              <p className="text-[16px] md:text-[18px] text-[#181818] leading-[26px] md:leading-[32px] tracking-[0.48px] font-[500]">
                My Solution: Optimized applications with efficient resource management. Tauri for lightweight apps, Electron for feature-rich solutions.
              </p>
            </div>

            <div className="bg-[#f8f9fa] rounded-lg p-6 md:p-8 border border-[#e4ebe4]">
              <h3 className="text-[20px] md:text-[24px] font-[500] text-[#181818] mb-4 tracking-[0.48px]">
                Challenge: System Integration & Permissions
              </h3>
              <p className="text-[16px] md:text-[18px] text-[#676767] leading-[26px] md:leading-[32px] tracking-[0.48px] mb-4">
                Desktop apps often need system-level access, file system permissions, or integration with OS features.
              </p>
              <p className="text-[16px] md:text-[18px] text-[#181818] leading-[26px] md:leading-[32px] tracking-[0.48px] font-[500]">
                My Solution: Proper handling of system permissions, native integrations, and platform-specific features for seamless user experience.
              </p>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-[24px] md:text-[36px] font-[500] text-[#181818] mb-8 text-center tracking-[0.48px]">
              What I Deliver
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-[#e4ebe4] rounded-lg p-6">
                <h3 className="text-[18px] font-[500] text-[#181818] mb-3 tracking-[0.48px]">Cross-Platform Apps</h3>
                <p className="text-[15px] text-[#676767] leading-[24px] tracking-[0.48px]">
                  Single codebase applications that run on Windows, macOS, and Linux.
                </p>
              </div>
              <div className="bg-white border border-[#e4ebe4] rounded-lg p-6">
                <h3 className="text-[18px] font-[500] text-[#181818] mb-3 tracking-[0.48px]">Native Performance</h3>
                <p className="text-[15px] text-[#676767] leading-[24px] tracking-[0.48px]">
                  Optimized apps with native feel and efficient resource usage.
                </p>
              </div>
              <div className="bg-white border border-[#e4ebe4] rounded-lg p-6">
                <h3 className="text-[18px] font-[500] text-[#181818] mb-3 tracking-[0.48px]">Auto-Updates</h3>
                <p className="text-[15px] text-[#676767] leading-[24px] tracking-[0.48px]">
                  Built-in update mechanisms to keep your app current automatically.
                </p>
              </div>
              <div className="bg-white border border-[#e4ebe4] rounded-lg p-6">
                <h3 className="text-[18px] font-[500] text-[#181818] mb-3 tracking-[0.48px]">System Integration</h3>
                <p className="text-[15px] text-[#676767] leading-[24px] tracking-[0.48px]">
                  Deep OS integration with file system, notifications, and system services.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#f8f9fa] rounded-lg p-8 md:p-10 text-center border border-[#e4ebe4]">
            <h2 className="text-[24px] md:text-[32px] font-[500] text-[#181818] mb-4 tracking-[0.48px]">
              Let's Build Your Desktop Application
            </h2>
            <p className="text-[16px] md:text-[18px] text-[#676767] leading-[26px] md:leading-[32px] tracking-[0.48px] mb-8 max-w-2xl mx-auto">
              Ready to create a powerful desktop application? Let's discuss your requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={handleContraClick}
                className="inline-flex items-center justify-center gap-2 md:gap-3 px-6 md:px-8 py-3.5 md:py-4 text-[15px] md:text-[18px] font-medium text-white bg-black hover:bg-gray-900 rounded-lg transition-all shadow-sm hover:shadow-md whitespace-nowrap tracking-[0.48px] cursor-pointer"
              >
                <Image
                  alt="Contra"
                  src="/assets/contra.png"
                  width={24}
                  height={24}
                  className="w-6 h-6"
                  loading="lazy"
                />
                <span>Contact on Contra</span>
              </button>
              <a
                href="mailto:hello@upwork.website"
                className="inline-flex items-center justify-center px-6 md:px-8 py-3.5 md:py-4 text-[15px] md:text-[18px] font-medium text-[#181818] bg-white border-2 border-[#e4ebe4] hover:bg-gray-50 rounded-lg transition-all whitespace-nowrap tracking-[0.48px] cursor-pointer"
              >
                Email: hello@upwork.website
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
