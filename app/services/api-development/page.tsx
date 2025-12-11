"use client";

import Image from "next/image";

export default function APIDevelopmentPage() {
  const handleContraClick = () => {
    window.open('https://contra.com/chromium?referralExperimentNid=DEFAULT_REFERRAL_PROGRAM&referrerUsername=chromium', '_blank');
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "API Development",
    "provider": {
      "@type": "Person",
      "name": "Umar Abdullah",
      "jobTitle": "Full Stack Developer"
    },
    "areaServed": "Worldwide",
    "description": "API development services including RESTful APIs, GraphQL APIs, API integration, and API documentation.",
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
            API Development
          </h1>
          <p className="text-[18px] md:text-[22px] text-[#676767] leading-[28px] md:leading-[32px] tracking-[0.48px] max-w-3xl mx-auto">
            RESTful and GraphQL APIs with robust architecture and comprehensive documentation. Build scalable backend services that power your applications.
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
                Challenge: Poor API Performance
              </h3>
              <p className="text-[16px] md:text-[18px] text-[#676767] leading-[26px] md:leading-[32px] tracking-[0.48px] mb-4">
                Slow API responses, timeouts, and bottlenecks hurt user experience and can cause system failures under load.
              </p>
              <p className="text-[16px] md:text-[18px] text-[#181818] leading-[26px] md:leading-[32px] tracking-[0.48px] font-[500]">
                My Solution: Optimized APIs with efficient database queries, caching strategies, and scalable architecture to handle high traffic loads.
              </p>
            </div>

            <div className="bg-[#f8f9fa] rounded-lg p-6 md:p-8 border border-[#e4ebe4]">
              <h3 className="text-[20px] md:text-[24px] font-[500] text-[#181818] mb-4 tracking-[0.48px]">
                Challenge: Security Vulnerabilities
              </h3>
              <p className="text-[16px] md:text-[18px] text-[#676767] leading-[26px] md:leading-[32px] tracking-[0.48px] mb-4">
                APIs without proper authentication, authorization, and security measures are vulnerable to attacks and data breaches.
              </p>
              <p className="text-[16px] md:text-[18px] text-[#181818] leading-[26px] md:leading-[32px] tracking-[0.48px] font-[500]">
                My Solution: Secure APIs with JWT authentication, rate limiting, input validation, and best security practices to protect your data.
              </p>
            </div>

            <div className="bg-[#f8f9fa] rounded-lg p-6 md:p-8 border border-[#e4ebe4]">
              <h3 className="text-[20px] md:text-[24px] font-[500] text-[#181818] mb-4 tracking-[0.48px]">
                Challenge: Lack of Documentation
              </h3>
              <p className="text-[16px] md:text-[18px] text-[#676767] leading-[26px] md:leading-[32px] tracking-[0.48px] mb-4">
                Poorly documented APIs make integration difficult for frontend developers and third-party services.
              </p>
              <p className="text-[16px] md:text-[18px] text-[#181818] leading-[26px] md:leading-[32px] tracking-[0.48px] font-[500]">
                My Solution: Comprehensive API documentation with examples, clear endpoints, and interactive testing tools for easy integration.
              </p>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-[24px] md:text-[36px] font-[500] text-[#181818] mb-8 text-center tracking-[0.48px]">
              What I Deliver
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-[#e4ebe4] rounded-lg p-6">
                <h3 className="text-[18px] font-[500] text-[#181818] mb-3 tracking-[0.48px]">REST & GraphQL APIs</h3>
                <p className="text-[15px] text-[#676767] leading-[24px] tracking-[0.48px]">
                  Well-structured RESTful APIs and flexible GraphQL endpoints for your specific needs.
                </p>
              </div>
              <div className="bg-white border border-[#e4ebe4] rounded-lg p-6">
                <h3 className="text-[18px] font-[500] text-[#181818] mb-3 tracking-[0.48px]">Authentication & Security</h3>
                <p className="text-[15px] text-[#676767] leading-[24px] tracking-[0.48px]">
                  Secure authentication, authorization, and data protection mechanisms.
                </p>
              </div>
              <div className="bg-white border border-[#e4ebe4] rounded-lg p-6">
                <h3 className="text-[18px] font-[500] text-[#181818] mb-3 tracking-[0.48px]">API Documentation</h3>
                <p className="text-[15px] text-[#676767] leading-[24px] tracking-[0.48px]">
                  Complete documentation with examples and testing tools for easy integration.
                </p>
              </div>
              <div className="bg-white border border-[#e4ebe4] rounded-lg p-6">
                <h3 className="text-[18px] font-[500] text-[#181818] mb-3 tracking-[0.48px]">Scalable Architecture</h3>
                <p className="text-[15px] text-[#676767] leading-[24px] tracking-[0.48px]">
                  Built to scale with your business, handling growth in users and data seamlessly.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#f8f9fa] rounded-lg p-8 md:p-10 text-center border border-[#e4ebe4]">
            <h2 className="text-[24px] md:text-[32px] font-[500] text-[#181818] mb-4 tracking-[0.48px]">
              Ready to Build Your API?
            </h2>
            <p className="text-[16px] md:text-[18px] text-[#676767] leading-[26px] md:leading-[32px] tracking-[0.48px] mb-8 max-w-2xl mx-auto">
              Let's create a robust, secure, and well-documented API for your application.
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
