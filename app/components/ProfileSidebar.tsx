"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default function ProfileSidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-full md:w-[320px] lg:w-[350px] bg-white md:border-t-0 md:border-l md:border-b md:border-[#e4ebe4] md:border-r-0 rounded-[8px] rounded-t-none font-[500] text-[16px] tracking-[0.4px] leading-[24px] text-[#181818] pl-0 md:pl-4 pt-4">
      {/* === View Profile === */}
      <section className="hidden md:block py-5 relative">
        <div className="absolute bottom-0 left-0 right-0 border-b border-[#e4ebe4]"></div>
        <div className="mb-4 px-4 md:px-5">
          <h5
            className="m-0 tracking-[0.48px]"
            style={{
              fontWeight: 500,
              color: "rgb(24, 24, 24)",
              fontSize: "20px",
              lineHeight: "24px",
            }}
          >
            View profile
          </h5>
        </div>
        <ul className="space-y-2 px-4 md:px-5">
          <li className={`font-[400] text-[16px] leading-[24px] tracking-[0.48px] text-[#181818] cursor-pointer transition-colors duration-200 ${pathname === '/web-design' ? 'bg-[#E9E9E9] rounded-[6px]' : ''}`}>
            <Link href="/web-design" className={`block ${pathname === '/web-design' ? 'px-3 py-2' : 'pl-3'}`}>Web Design</Link>
          </li>
          <li className={`font-[400] text-[16px] leading-[24px] tracking-[0.48px] text-[#181818] cursor-pointer transition-colors duration-200 ${pathname === '/full-stack-development' ? 'bg-[#E9E9E9] rounded-[6px]' : ''}`}>
            <Link href="/full-stack-development" className={`block ${pathname === '/full-stack-development' ? 'px-3 py-2' : 'pl-3'}`}>Full Stack Development</Link>
          </li>
          <li className={`font-[500] text-[16px] leading-[24px] tracking-[0.48px] text-[#181818] rounded-[6px] cursor-pointer ${pathname === '/' ? 'bg-[#E9E9E9]' : ''}`}>
            <Link href="/" className="flex items-center justify-between px-3 py-2 w-full">
              All work
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-[#181818]">
                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </Link>
          </li>
        </ul>
      </section>

      {/* === Earnings & Jobs === */}
      <section className="hidden md:block py-5 relative">
        <div className="absolute bottom-0 left-0 right-0 border-b border-[#e4ebe4]"></div>
        <div className="flex justify-between px-4 md:px-5">
          <div>
            <div className="text-[20px] font-[500] tracking-[0.48px] text-[#181818]">$900k+</div>
            <div className="text-[14px] tracking-[0.48px] text-[#5e6d55]">Total earnings</div>
          </div>
          <div>
            <div className="text-[20px] font-[500] tracking-[0.48px] text-[#181818]">117</div>
            <div className="text-[14px] tracking-[0.48px] text-[#5e6d55]">Total jobs</div>
          </div>
          <div>
            <div className="text-[20px] font-[500] tracking-[0.48px] text-[#181818]">7,813</div>
            <div className="text-[14px] tracking-[0.48px] text-[#5e6d55]">Total hours</div>
            </div>
        </div>
      </section>

      {/* === Availability === */}
      <section className="py-5 relative">
        <div className="absolute bottom-0 left-0 right-0 border-b border-[#e4ebe4]"></div>
        <div className="px-4 md:px-5">
        <h5
          className="mb-3 tracking-[0.48px]"
          style={{
            fontWeight: 500,
            color: "rgb(24, 24, 24)",
            fontSize: "20px",
            lineHeight: "24px",
          }}
        >
          Hours per week
        </h5>

        <div
          className="mb-1 tracking-[0.48px]"
          style={{
            fontWeight: 500,
            color: "rgb(24, 24, 24)",
            fontSize: "16px",
            lineHeight: "23px",
          }}
        >
          As Needed - Open to Offers
        </div>

        <p
          className="mb-3 tracking-[0.48px]"
          style={{
            fontWeight: 500,
            color: "rgb(24, 24, 24)",
            fontSize: "16px",
            lineHeight: "24px",
          }}
        >
          &lt; 24 hrs response time
        </p>

        {/* Upwork-style "Open to contract-to-hire" */}
        <div className="flex items-center gap-2 mt-1">
          <span className="text-[#676767] text-[16px]"></span>
          <span className="text-[#676767] text-[16px] tracking-[0.48px] font-[500]">
            Open to contract-to-hire
          </span>
          <span className="text-[#FFFFFF] bg-[#181818] text-[12px] tracking-[0.48px] font-[400] rounded-full px-3 py-[1px]">
            New
          </span>
        </div>
        </div>
      </section>

      {/* === Languages === */}
      <section className="py-5 relative">
        <div className="absolute bottom-0 left-0 right-0 border-b border-[#e4ebe4]"></div>
        <div className="px-4 md:px-5">
        <h5 className="text-[20px] font-[500] tracking-[0.48px] text-[#181818] mb-3">
          Languages
        </h5>
        <div>
          <span className="text-[16px] font-[500] tracking-[0.48px]">English:</span>{" "}
          <span className="text-[16px] font-[500] tracking-[0.48px] text-[#676767]">Native or Bilingual</span>
        </div>
        </div>
      </section>

      {/* === Verifications === */}
      <section className="py-5 relative">
        <div className="absolute bottom-0 left-0 right-0 border-b border-[#e4ebe4]"></div>
        <div className="px-4 md:px-5">
        <h5 className="text-[20px] font-[500] tracking-[0.48px] text-[#181818] mb-3">
          Verifications
        </h5>
        <div className="flex items-center space-x-2">
          <span className="font-[500] tracking-[0.48px]">ID:</span>
          <div className="flex items-center text-[#000000] gap-1.5">
            <span className="tracking-[0.48px]">Verified</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className="w-4 h-4"
            >
              <path
                fill="var(--icon-color, #086ADD)"
                fillRule="evenodd"
                vectorEffect="non-scaling-stroke"
                stroke="var(--icon-color,#086ADD)"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeMiterlimit="10"
                strokeWidth="1.5"
                d="M20.4 13.1c.8 1 .3 2.5-.9 2.9-.8.2-1.3 1-1.3 1.8 0 1.3-1.2 2.2-2.5 1.8-.8-.3-1.7 0-2.1.7-.7 1.1-2.3 1.1-3 0-.5-.7-1.3-1-2.1-.7-1.4.4-2.6-.6-2.6-1.8 0-.8-.5-1.6-1.3-1.8-1.2-.4-1.7-1.8-.9-2.9.5-.7.5-1.6 0-2.2-.9-1-.4-2.5.9-2.9.8-.2 1.3-1 1.3-1.8C5.9 5 7.1 4 8.3 4.5c.8.3 1.7 0 2.1-.7.7-1.1 2.3-1.1 3 0 .5.7 1.3 1 2.1.7 1.4-.5 2.6.5 2.6 1.7 0 .8.5 1.6 1.3 1.8 1.2.4 1.7 1.8.9 2.9-.4.6-.4 1.6.1 2.2z"
                clipRule="evenodd"
              ></path>
              <path
                d="M9 12.75L11.25 15 15 9.75"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          </div>
        </div>
      </section>

      {/* === Education === */}
      <section className="py-5">
        <div className="px-4 md:px-5">
        <h5 className="text-[20px] font-[500] tracking-[0.48px] text-[#181818] mb-3">
          Education
        </h5>
        <div>
          <div className="text-[20px] font-[500] tracking-[0.48px]">University of Lahore</div>
          <div className="text-[#676767] text-[16px] tracking-[0.48px]">
            Master of Information Technology (MIT), Computer Engineering
          </div>
          <div className="text-[#676767] text-[16px] tracking-[0.48px]">2017 – 2021</div>
        </div>

        <div className="mt-6">
          <div className="text-[20px] font-[500] tracking-[0.48px]">Senior Web Developer</div>
        </div>

        <div className="mt-6">
          <div className="text-[20px] font-[500] tracking-[0.48px]">Chromium Expert (Browsers Development)</div>
        </div>
        </div>
      </section>
    </aside>
  );
}
