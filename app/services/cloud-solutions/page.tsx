"use client";

import Image from "next/image";

export default function CloudSolutionsPage() {
  const handleContraClick = () => {
    window.open('https://contra.com/chromium?referralExperimentNid=DEFAULT_REFERRAL_PROGRAM&referrerUsername=chromium', '_blank');
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Cloud Solutions",
    "provider": {
      "@type": "Person",
      "name": "Umar Abdullah",
      "jobTitle": "Full Stack Developer"
    },
    "areaServed": "Worldwide",
    "description": "Cloud solutions including AWS, Azure, GCP setup, migration, optimization, and cloud infrastructure services.",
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
            Cloud Solutions
          </h1>
          <p className="text-[18px] md:text-[22px] text-[#676767] leading-[28px] md:leading-[32px] tracking-[0.48px] max-w-3xl mx-auto">
            Cloud infrastructure setup, migration, and optimization services. Leverage AWS, Azure, and other cloud platforms for scalable solutions.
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
                Challenge: High Cloud Costs
              </h3>
              <p className="text-[16px] md:text-[18px] text-[#676767] leading-[26px] md:leading-[32px] tracking-[0.48px] mb-4">
                Cloud infrastructure costs are spiraling out of control due to inefficient resource allocation and lack of optimization.
              </p>
              <p className="text-[16px] md:text-[18px] text-[#181818] leading-[26px] md:leading-[32px] tracking-[0.48px] font-[500]">
                My Solution: Cost optimization through right-sizing resources, reserved instances, and efficient architecture design to reduce cloud spend significantly.
              </p>
            </div>

            <div className="bg-[#f8f9fa] rounded-lg p-6 md:p-8 border border-[#e4ebe4]">
              <h3 className="text-[20px] md:text-[24px] font-[500] text-[#181818] mb-4 tracking-[0.48px]">
                Challenge: Complex Migration Process
              </h3>
              <p className="text-[16px] md:text-[18px] text-[#676767] leading-[26px] md:leading-[32px] tracking-[0.48px] mb-4">
                Moving applications and data to the cloud is complex, risky, and can cause downtime or data loss if not done correctly.
              </p>
              <p className="text-[16px] md:text-[18px] text-[#181818] leading-[26px] md:leading-[32px] tracking-[0.48px] font-[500]">
                My Solution: Careful migration planning and execution with minimal downtime, ensuring data integrity and smooth transition to cloud infrastructure.
              </p>
            </div>

            <div className="bg-[#f8f9fa] rounded-lg p-6 md:p-8 border border-[#e4ebe4]">
              <h3 className="text-[20px] md:text-[24px] font-[500] text-[#181818] mb-4 tracking-[0.48px]">
                Challenge: Security & Compliance
              </h3>
              <p className="text-[16px] md:text-[18px] text-[#676767] leading-[26px] md:leading-[32px] tracking-[0.48px] mb-4">
                Cloud security is complex, and you need to ensure compliance with industry regulations and data protection standards.
              </p>
              <p className="text-[16px] md:text-[18px] text-[#181818] leading-[26px] md:leading-[32px] tracking-[0.48px] font-[500]">
                My Solution: Secure cloud architecture with proper access controls, encryption, monitoring, and compliance-ready configurations.
              </p>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-[24px] md:text-[36px] font-[500] text-[#181818] mb-8 text-center tracking-[0.48px]">
              What I Deliver
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-[#e4ebe4] rounded-lg p-6">
                <h3 className="text-[18px] font-[500] text-[#181818] mb-3 tracking-[0.48px]">Cloud Setup & Configuration</h3>
                <p className="text-[15px] text-[#676767] leading-[24px] tracking-[0.48px]">
                  AWS, Azure, and GCP infrastructure setup tailored to your needs.
                </p>
              </div>
              <div className="bg-white border border-[#e4ebe4] rounded-lg p-6">
                <h3 className="text-[18px] font-[500] text-[#181818] mb-3 tracking-[0.48px]">Migration Services</h3>
                <p className="text-[15px] text-[#676767] leading-[24px] tracking-[0.48px]">
                  Smooth migration from on-premise or other cloud providers with minimal downtime.
                </p>
              </div>
              <div className="bg-white border border-[#e4ebe4] rounded-lg p-6">
                <h3 className="text-[18px] font-[500] text-[#181818] mb-3 tracking-[0.48px]">Cost Optimization</h3>
                <p className="text-[15px] text-[#676767] leading-[24px] tracking-[0.48px]">
                  Reduce cloud costs through optimization and efficient resource management.
                </p>
              </div>
              <div className="bg-white border border-[#e4ebe4] rounded-lg p-6">
                <h3 className="text-[18px] font-[500] text-[#181818] mb-3 tracking-[0.48px]">Security & Monitoring</h3>
                <p className="text-[15px] text-[#676767] leading-[24px] tracking-[0.48px]">
                  Secure infrastructure with monitoring, logging, and alerting systems.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#f8f9fa] rounded-lg p-8 md:p-10 text-center border border-[#e4ebe4]">
            <h2 className="text-[24px] md:text-[32px] font-[500] text-[#181818] mb-4 tracking-[0.48px]">
              Ready to Optimize Your Cloud Infrastructure?
            </h2>
            <p className="text-[16px] md:text-[18px] text-[#676767] leading-[26px] md:leading-[32px] tracking-[0.48px] mb-8 max-w-2xl mx-auto">
              Let's set up, migrate, or optimize your cloud infrastructure for better performance and cost efficiency.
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
