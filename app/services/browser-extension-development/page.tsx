"use client";

import Image from "next/image";

export default function BrowserExtensionDevelopmentPage() {
  const handleContraClick = () => {
    window.open('https://contra.com/chromium?referralExperimentNid=DEFAULT_REFERRAL_PROGRAM&referrerUsername=chromium', '_blank');
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Browser Extension Development",
    "provider": {
      "@type": "Person",
      "name": "Umar Abdullah",
      "jobTitle": "Full Stack Developer"
    },
    "areaServed": "Worldwide",
    "description": "Browser extension development services for Chrome, Firefox, and Edge including custom extensions and store deployment.",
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
            Browser Extension Development
          </h1>
          <p className="text-[18px] md:text-[22px] text-[#676767] leading-[28px] md:leading-[32px] tracking-[0.48px] max-w-3xl mx-auto">
            Chrome, Firefox, and Edge extensions to enhance browser functionality. Build powerful tools that improve productivity and user experience.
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
                Challenge: Limited Browser Functionality
              </h3>
              <p className="text-[16px] md:text-[18px] text-[#676767] leading-[26px] md:leading-[32px] tracking-[0.48px] mb-4">
                Standard browsers lack features you need for productivity, workflow automation, or integration with your tools.
              </p>
              <p className="text-[16px] md:text-[18px] text-[#181818] leading-[26px] md:leading-[32px] tracking-[0.48px] font-[500]">
                My Solution: Custom browser extensions that add the exact functionality you need, integrated seamlessly with your workflow.
              </p>
            </div>

            <div className="bg-[#f8f9fa] rounded-lg p-6 md:p-8 border border-[#e4ebe4]">
              <h3 className="text-[20px] md:text-[24px] font-[500] text-[#181818] mb-4 tracking-[0.48px]">
                Challenge: Cross-Browser Compatibility
              </h3>
              <p className="text-[16px] md:text-[18px] text-[#676767] leading-[26px] md:leading-[32px] tracking-[0.48px] mb-4">
                Users work across different browsers, and you need your extension to work consistently on Chrome, Firefox, and Edge.
              </p>
              <p className="text-[16px] md:text-[18px] text-[#181818] leading-[26px] md:leading-[32px] tracking-[0.48px] font-[500]">
                My Solution: Cross-browser extensions built with compatibility in mind, ensuring consistent functionality across all major browsers.
              </p>
            </div>

            <div className="bg-[#f8f9fa] rounded-lg p-6 md:p-8 border border-[#e4ebe4]">
              <h3 className="text-[20px] md:text-[24px] font-[500] text-[#181818] mb-4 tracking-[0.48px]">
                Challenge: Store Approval & Updates
              </h3>
              <p className="text-[16px] md:text-[18px] text-[#676767] leading-[26px] md:leading-[32px] tracking-[0.48px] mb-4">
                Getting extensions approved in browser stores and keeping them updated can be complex and time-consuming.
              </p>
              <p className="text-[16px] md:text-[18px] text-[#181818] leading-[26px] md:leading-[32px] tracking-[0.48px] font-[500]">
                My Solution: Experience with store submissions, compliance, and efficient update processes to get your extension published and maintained.
              </p>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-[24px] md:text-[36px] font-[500] text-[#181818] mb-8 text-center tracking-[0.48px]">
              What I Deliver
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-[#e4ebe4] rounded-lg p-6">
                <h3 className="text-[18px] font-[500] text-[#181818] mb-3 tracking-[0.48px]">Cross-Browser Support</h3>
                <p className="text-[15px] text-[#676767] leading-[24px] tracking-[0.48px]">
                  Extensions that work on Chrome, Firefox, Edge, and other Chromium-based browsers.
                </p>
              </div>
              <div className="bg-white border border-[#e4ebe4] rounded-lg p-6">
                <h3 className="text-[18px] font-[500] text-[#181818] mb-3 tracking-[0.48px]">Rich Functionality</h3>
                <p className="text-[15px] text-[#676767] leading-[24px] tracking-[0.48px]">
                  Content scripts, background workers, and popup interfaces for powerful features.
                </p>
              </div>
              <div className="bg-white border border-[#e4ebe4] rounded-lg p-6">
                <h3 className="text-[18px] font-[500] text-[#181818] mb-3 tracking-[0.48px]">API Integration</h3>
                <p className="text-[15px] text-[#676767] leading-[24px] tracking-[0.48px]">
                  Connect extensions with your backend APIs and third-party services.
                </p>
              </div>
              <div className="bg-white border border-[#e4ebe4] rounded-lg p-6">
                <h3 className="text-[18px] font-[500] text-[#181818] mb-3 tracking-[0.48px]">Store Deployment</h3>
                <p className="text-[15px] text-[#676767] leading-[24px] tracking-[0.48px]">
                  Complete support for Chrome Web Store, Firefox Add-ons, and Edge Add-ons submissions.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#f8f9fa] rounded-lg p-8 md:p-10 text-center border border-[#e4ebe4]">
            <h2 className="text-[24px] md:text-[32px] font-[500] text-[#181818] mb-4 tracking-[0.48px]">
              Ready to Build Your Browser Extension?
            </h2>
            <p className="text-[16px] md:text-[18px] text-[#676767] leading-[26px] md:leading-[32px] tracking-[0.48px] mb-8 max-w-2xl mx-auto">
              Let's create a browser extension that enhances productivity and user experience.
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
