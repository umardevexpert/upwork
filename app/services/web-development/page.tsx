"use client";

import Image from "next/image";

export default function WebDevelopmentPage() {
  const handleContraClick = () => {
    window.open('https://contra.com/chromium?referralExperimentNid=DEFAULT_REFERRAL_PROGRAM&referrerUsername=chromium', '_blank');
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Web Development",
    "provider": {
      "@type": "Person",
      "name": "Umar Abdullah",
      "jobTitle": "Full Stack Developer"
    },
    "areaServed": "Worldwide",
    "description": "Professional web development services including responsive websites, web applications, e-commerce solutions, and modern web platforms.",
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
            Web Development
          </h1>
          <p className="text-[18px] md:text-[22px] text-[#676767] leading-[28px] md:leading-[32px] tracking-[0.48px] max-w-3xl mx-auto">
            Modern, responsive web applications built with cutting-edge technologies. From simple websites to complex web platforms.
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
                Challenge: Outdated or Slow Websites
              </h3>
              <p className="text-[16px] md:text-[18px] text-[#676767] leading-[26px] md:leading-[32px] tracking-[0.48px] mb-4">
                Your current website is slow, not mobile-friendly, or uses outdated technology that hurts user experience and conversions.
              </p>
              <p className="text-[16px] md:text-[18px] text-[#181818] leading-[26px] md:leading-[32px] tracking-[0.48px] font-[500]">
                My Solution: Modern, fast-loading websites built with Next.js, React, and optimized performance. Fully responsive and SEO-friendly.
              </p>
            </div>

            <div className="bg-[#f8f9fa] rounded-lg p-6 md:p-8 border border-[#e4ebe4]">
              <h3 className="text-[20px] md:text-[24px] font-[500] text-[#181818] mb-4 tracking-[0.48px]">
                Challenge: Complex Feature Requirements
              </h3>
              <p className="text-[16px] md:text-[18px] text-[#676767] leading-[26px] md:leading-[32px] tracking-[0.48px] mb-4">
                You need advanced features like user authentication, payment processing, real-time updates, or complex data visualizations.
              </p>
              <p className="text-[16px] md:text-[18px] text-[#181818] leading-[26px] md:leading-[32px] tracking-[0.48px] font-[500]">
                My Solution: Full-stack development with robust backend APIs, secure authentication, and scalable architecture to handle your growing needs.
              </p>
            </div>

            <div className="bg-[#f8f9fa] rounded-lg p-6 md:p-8 border border-[#e4ebe4]">
              <h3 className="text-[20px] md:text-[24px] font-[500] text-[#181818] mb-4 tracking-[0.48px]">
                Challenge: Maintenance & Updates
              </h3>
              <p className="text-[16px] md:text-[18px] text-[#676767] leading-[26px] md:leading-[32px] tracking-[0.48px] mb-4">
                Keeping your website updated, secure, and running smoothly requires ongoing technical expertise.
              </p>
              <p className="text-[16px] md:text-[18px] text-[#181818] leading-[26px] md:leading-[32px] tracking-[0.48px] font-[500]">
                My Solution: Clean, maintainable code with documentation. Ongoing support and updates to keep your site secure and up-to-date.
              </p>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-[24px] md:text-[36px] font-[500] text-[#181818] mb-8 text-center tracking-[0.48px]">
              What I Deliver
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-[#e4ebe4] rounded-lg p-6">
                <h3 className="text-[18px] font-[500] text-[#181818] mb-3 tracking-[0.48px]">Responsive Design</h3>
                <p className="text-[15px] text-[#676767] leading-[24px] tracking-[0.48px]">
                  Beautiful, mobile-first designs that work perfectly on all devices and screen sizes.
                </p>
              </div>
              <div className="bg-white border border-[#e4ebe4] rounded-lg p-6">
                <h3 className="text-[18px] font-[500] text-[#181818] mb-3 tracking-[0.48px]">Performance Optimization</h3>
                <p className="text-[15px] text-[#676767] leading-[24px] tracking-[0.48px]">
                  Fast-loading pages with optimized assets, code splitting, and caching strategies.
                </p>
              </div>
              <div className="bg-white border border-[#e4ebe4] rounded-lg p-6">
                <h3 className="text-[18px] font-[500] text-[#181818] mb-3 tracking-[0.48px]">SEO & Analytics</h3>
                <p className="text-[15px] text-[#676767] leading-[24px] tracking-[0.48px]">
                  SEO-optimized structure and integration with analytics tools for tracking performance.
                </p>
              </div>
              <div className="bg-white border border-[#e4ebe4] rounded-lg p-6">
                <h3 className="text-[18px] font-[500] text-[#181818] mb-3 tracking-[0.48px]">Modern Tech Stack</h3>
                <p className="text-[15px] text-[#676767] leading-[24px] tracking-[0.48px]">
                  Built with Next.js, React, TypeScript, and modern tools for scalability and maintainability.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#f8f9fa] rounded-lg p-8 md:p-10 text-center border border-[#e4ebe4]">
            <h2 className="text-[24px] md:text-[32px] font-[500] text-[#181818] mb-4 tracking-[0.48px]">
              Let's Build Your Web Solution
            </h2>
            <p className="text-[16px] md:text-[18px] text-[#676767] leading-[26px] md:leading-[32px] tracking-[0.48px] mb-8 max-w-2xl mx-auto">
              Ready to create a modern, high-performing website? Let's discuss your project.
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
