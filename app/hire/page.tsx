"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function HirePage() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(10);
  const [redirectCancelled, setRedirectCancelled] = useState(false);

  useEffect(() => {
    if (redirectCancelled) return;

    // Countdown timer
    const countdownInterval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownInterval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Auto-redirect after 10 seconds
    const redirectTimer = setTimeout(() => {
      if (!redirectCancelled) {
        window.location.href = 'https://contra.com/chromium?referralExperimentNid=DEFAULT_REFERRAL_PROGRAM&referrerUsername=chromium';
      }
    }, 10000);

    return () => {
      clearInterval(countdownInterval);
      clearTimeout(redirectTimer);
    };
  }, [redirectCancelled]);

  const handleGoToContra = () => {
    window.open('https://contra.com/chromium?referralExperimentNid=DEFAULT_REFERRAL_PROGRAM&referrerUsername=chromium', '_blank');
  };

  const handleCancel = () => {
    router.back();
  };

  const handleStopRedirect = () => {
    setRedirectCancelled(true);
    setCountdown(0);
  };


  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-[#f5f5f5] to-white py-8 md:py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-[28px] md:text-[48px] font-[500] text-[#181818] mb-4 md:mb-6 tracking-[0.48px] leading-tight">
            Currently Not Available on Upwork
          </h1>
          <p className="text-[16px] md:text-[22px] text-[#676767] leading-[24px] md:leading-[32px] tracking-[0.48px] mb-6 md:mb-8 max-w-2xl mx-auto">
            I've made the decision to focus my freelance work through Contra. Here's why I made this change and what it means for potential clients.
          </p>

          {/* Countdown Timer */}
          {!redirectCancelled && countdown > 0 && (
            <div className="bg-[#f8f9fa] border border-[#e4ebe4] rounded-lg p-3 md:p-4 mb-6 md:mb-8 max-w-xs mx-auto">
              <p className="text-[12px] md:text-[14px] text-[#676767] mb-1 tracking-[0.48px]">
                Auto-redirecting to Contra in
              </p>
              <p className="text-[24px] md:text-[36px] font-[500] text-[#108a00] mb-2 tracking-[0.48px]">
                {countdown} {countdown === 1 ? 'second' : 'seconds'}
              </p>
              <button
                onClick={handleStopRedirect}
                className="text-[12px] md:text-[14px] text-[#108a00] hover:text-[#0d7a00] underline transition-colors tracking-[0.48px]"
              >
                Stop auto-redirect
              </button>
            </div>
          )}
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-6 md:mt-10">
            <button
              onClick={handleGoToContra}
              className="inline-flex items-center justify-center gap-2 md:gap-3 px-4 md:px-6 py-3 text-sm md:text-[15px] font-medium text-white bg-black hover:bg-gray-900 rounded-lg transition-all shadow-sm hover:shadow-md w-full sm:w-auto whitespace-nowrap tracking-[0.48px] cursor-pointer min-h-[44px]"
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
            <button
              onClick={handleCancel}
              className="inline-flex items-center justify-center gap-2 md:gap-3 px-4 md:px-6 py-3 text-sm md:text-[15px] font-medium text-white bg-[#108a00] hover:bg-[#0d7a00] border border-[#108a00] hover:border-[#0d7a00] rounded-lg transition-all shadow-sm hover:shadow-md w-full sm:w-auto whitespace-nowrap tracking-[0.48px] cursor-pointer min-h-[44px]"
            >
              Back to Upwork Profile
            </button>
          </div>
        </div>
      </div>

      {/* Reasons Section */}
      <div className="py-10 md:py-16 px-4 bg-[#f5f5f5]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-[24px] md:text-[36px] font-[500] text-[#181818] mb-8 md:mb-10 text-center tracking-[0.48px]">
            Why I Moved to{' '}
            <a 
              href="https://contra.com/chromium?referralExperimentNid=DEFAULT_REFERRAL_PROGRAM&referrerUsername=chromium"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#181818] hover:underline transition-colors"
            >
              Contra
            </a>
          </h2>
          
          <div className="bg-white rounded-lg border border-[#e4ebe4] p-6 md:p-10 shadow-sm">
            <div className="space-y-6">
              <p className="text-[15px] md:text-[18px] text-[#181818] leading-[26px] md:leading-[32px] tracking-[0.48px]">
                After years of building a successful freelance career on Upwork, maintaining a 100% Job Success rate and earning over $900k through 55 completed projects, I made the difficult but necessary decision to transition my work to Contra. This wasn't a decision made lightly—it came after experiencing significant challenges that ultimately made it impossible to continue on the platform.
              </p>
              
              <p className="text-[15px] md:text-[18px] text-[#181818] leading-[26px] md:leading-[32px] tracking-[0.48px]">
                The journey began with growing concerns about the platform's fee structure. Over time, I noticed that Upwork's charges—combining service fees, payment processing fees, and various other deductions—were consuming 20% or more of my earnings. As someone who values transparency and fair compensation, this became increasingly difficult to justify, especially when I could provide the same exceptional service to clients through a platform that respects freelancers' financial interests.
              </p>
              
              <p className="text-[15px] md:text-[18px] text-[#181818] leading-[26px] md:leading-[32px] tracking-[0.48px]">
                However, the turning point came when my profile was suspended without any prior warning, explanation, or opportunity to address concerns. Despite my impeccable track record, excellent client relationships, and consistent delivery of high-quality work, I found myself unable to access my account or communicate with existing clients. When I reached out for clarification, I received only generic responses that failed to address the specific situation. This lack of transparency and due process was deeply concerning—it demonstrated that my livelihood could be disrupted at any moment, without justification or recourse.
              </p>
              
              <p className="text-[15px] md:text-[18px] text-[#181818] leading-[26px] md:leading-[32px] tracking-[0.48px]">
                This experience highlighted a fundamental issue: I could no longer rely on Upwork as a stable platform for my professional work. The combination of excessive fees, inadequate customer support, limited payment flexibility, and the risk of arbitrary account actions created an environment that was neither sustainable nor professional. As a freelancer committed to delivering exceptional results and maintaining long-term client relationships, I needed a platform that shared these values.
              </p>
              
              <p className="text-[15px] md:text-[18px] text-[#181818] leading-[26px] md:leading-[32px] tracking-[0.48px]">
                That's why I moved to Contra. On Contra, I've found a platform that treats freelancers as professionals, not just numbers. I'm now recognized as a Top Rated Pro, working without excessive platform fees, with better support, clearer policies, and the flexibility to structure contracts that work for both me and my clients. Most importantly, I can focus on what I do best—delivering exceptional work—without worrying about arbitrary platform decisions that could disrupt my ability to serve clients.
              </p>
              
              <p className="text-[15px] md:text-[18px] text-[#181818] leading-[26px] md:leading-[32px] tracking-[0.48px] font-[500]">
                I share this story not to criticize, but to be transparent with potential clients about where I'm available and why. My commitment to quality work, professional communication, and client success remains unchanged—I've simply chosen a platform that better aligns with these values.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="py-10 md:py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-[24px] md:text-[36px] font-[500] text-[#181818] mb-4 md:mb-6 tracking-[0.48px]">
            Ready to Work Together?
          </h2>
          <p className="text-[15px] md:text-[18px] text-[#676767] leading-[22px] md:leading-[28px] tracking-[0.48px] mb-6 md:mb-8 max-w-2xl mx-auto">
            I'm now a Top Rated Pro on Contra with no platform taxes, better reliability, and superior support. Let's connect there and discuss how I can help with your project!
          </p>
          <button
            onClick={handleGoToContra}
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
        </div>
      </div>
    </div>
  );
}
