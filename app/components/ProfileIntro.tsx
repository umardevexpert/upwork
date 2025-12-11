"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import RightContainer from "./RightContainer";

export default function ProfileIntro() {
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const pathname = usePathname();
  return (
    <div className="w-full flex items-center justify-center">
      {/* Inner white container */}
      <div className="max-w-[1104px] w-full mx-auto md:border md:border-gray-200 bg-white px-5 md:px-8 py-6 md:py-8 rounded-t-lg mt-12">
        {/* Mobile Layout */}
        <div className="md:hidden">
          {/* Top Row: Avatar, Name, Share Button */}
          <div className="flex items-start justify-between mb-4">
            {/* Left: Avatar + Name */}
            <div className="flex items-start space-x-3">
              {/* Profile Picture */}
              <div className="relative">
                <div className="w-20 h-20 rounded-full overflow-hidden">
                  <Image
                    src="/assets/profile-pic.png"
                    alt="Umar Abdullah - Top Rated Plus Developer on Upwork"
                    width={80}
                    height={80}
                    className="object-cover w-full h-full"
                  />
                </div>
                {/* Online status indicator */}
                <div className="absolute top-1 left-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
              </div>

              {/* Name + Verified */}
              <div>
                <div className="flex items-center space-x-1">
                  <h2 className="text-[22px] font-[500] text-[#181818]">
                    Umar A.
                  </h2>
                  {/* Verified Badge */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="w-5 h-5"
                  >
                    <path
                      fill="#086ADD"
                      fillRule="evenodd"
                      vectorEffect="non-scaling-stroke"
                      stroke="#086ADD"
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

                {/* Location */}
                <p className="text-[#676767] text-[16px] font-[400] flex items-center mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true" viewBox="0 0 24 24" role="img" className="w-4 h-4 mr-1">
                    <path vectorEffect="non-scaling-stroke" stroke="#676767" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" d="M12 11.9a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"></path>
                    <path vectorEffect="non-scaling-stroke" stroke="#676767" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" d="M18.4 9.4C18.4 5.9 15.6 3 12 3 8.4 3 5.6 5.9 5.6 9.4c0 1.5.6 2.9 1.5 4.1 1.3 1.8 5 7.5 5 7.5s3.6-5.7 5-7.5c.7-1.2 1.3-2.5 1.3-4.1z"></path>
                  </svg>
                  Bhakkar, Pakistan
                </p>

                {/* Local Time */}
                <p className="text-[#676767] text-[16px] font-[400] mt-1">
                  4:25 am local time
                </p>
              </div>
            </div>

            {/* Share Button */}
            <button
              type="button"
              className="text-[#14a800] p-2"
              aria-label="Share"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="w-6 h-6"
              >
                <path
                  vectorEffect="non-scaling-stroke"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeMiterlimit={10}
                  strokeWidth="1.5"
                  d="M18 10c1.7 0 3 1.021 3 2.357v6.286C21 19.979 19.7 21 18 21H6c-1.7 0-3-1.021-3-2.357v-6.286C3 11.021 4.3 10 6 10m6 3V3m4 4l-4-4-4 4"
                />
              </svg>
            </button>
          </div>

          {/* Available Now Badge */}
          <div className="mb-4 flex justify-start ml-[88px]">
            <span className="inline-flex items-center text-[14px] text-[#5E22D0] bg-[#F8F5FF] px-3 py-1 rounded-full font-[500]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="w-4 h-4 mr-1"
              >
                <path
                  vectorEffect="non-scaling-stroke"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M12.99 3L6 13.06h5.28L10.17 21l6.99-10.06h-5.28L12.99 3z"
                />
              </svg>
              Available now
            </span>
          </div>

          {/* Badges Row */}
          <div className="flex items-center gap-4 mb-6">
            {/* 100% Job Success Badge */}
            <div className="flex items-center" style={{ gap: '1px' }}>
              <div className="relative flex items-center justify-center" style={{ width: "50px", height: "50px" }}>
                <svg viewBox="0 0 40 40" className="absolute inset-0" aria-hidden="true">
                  <circle cx="20" cy="20" r="15" className="stroke-gray-200" strokeWidth="1.5" fill="none" />
                  <circle cx="20" cy="20" r="15" className="stroke-blue-600" strokeWidth="1.5" fill="none" strokeDasharray="94.25 94.25" strokeLinecap="round" />
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="w-5 h-5 text-blue-600">
                  <path fill="currentColor" fillRule="evenodd" d="M18.37 19.002H5.63v-1.867h12.74v1.867zm.02-3.736H5.608L3 8.314l4.992 1.664L12 5l4.008 4.978L21 8.314l-2.61 6.952z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="text-[14px] font-[500] text-[#181818]">
                100% Job Success
              </div>
            </div>

            {/* Top Rated Plus Badge */}
            <div className="flex items-center" style={{ gap: '2px' }}>
              <div className="relative flex items-center justify-center">
                <Image
                  src="/assets/top-rated-plus-badge.png"
                  alt="Top Rated Plus Badge - Upwork Top Rated Plus Developer"
                  width={36}
                  height={36}
                  className="w-9 h-9"
                />
              </div>
              <div className="text-[14px] font-[500] text-[#181818]">
                Top Rated Plus
              </div>
            </div>
          </div>

          {/* Stats Row */}
          <div className="flex items-center justify-between pt-4 pb-6 relative">
            <div className="absolute top-0 border-t border-[#e4ebe4]" style={{ left: '50%', transform: 'translateX(-50%)', width: '100vw' }}></div>
            <div>
              <div className="text-[24px] font-[500] text-[#181818]">$900k+</div>
              <div className="text-[14px] font-[400] text-[#676767]">Total earnings</div>
            </div>
            <div>
              <div className="text-[24px] font-[500] text-[#181818]">117</div>
              <div className="text-[14px] font-[400] text-[#676767]">Total jobs</div>
            </div>
            <div>
              <div className="text-[24px] font-[500] text-[#181818]">7,813</div>
              <div className="text-[14px] font-[400] text-[#676767]">Total hours</div>
            </div>
          </div>

          {/* View Profile Section - Mobile Only */}
          <div className="pt-6 pb-6 relative">
            <div className="absolute top-0 border-t border-[#e4ebe4]" style={{ left: '50%', transform: 'translateX(-50%)', width: '100vw' }}></div>
            <div className="mb-4">
              <h3 className="text-[20px] font-[500] text-[#181818]">View profile</h3>
            </div>
            
            {/* Dropdown Button */}
            <button
              onClick={() => setIsProfileDropdownOpen(true)}
              className="w-full flex items-center justify-between px-3 py-2.5 border border-[#e4ebe4] rounded-[6px] bg-white hover:bg-gray-50 transition-colors"
            >
              <span className="font-[400] text-[16px] leading-[24px] tracking-[0.48px] text-[#181818]">
                All work
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-4 h-4 text-[#181818]"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </button>

            {/* Modal Overlay */}
            {isProfileDropdownOpen && (
              <>
                {/* Backdrop */}
                <div
                  className="fixed inset-0 z-40"
                  style={{ backgroundColor: 'rgba(0, 0, 0, 0.35)' }}
                  onClick={() => setIsProfileDropdownOpen(false)}
                />
                
                {/* Modal */}
                <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[16px] z-50 shadow-lg animate-slide-up">
                  {/* Modal Header */}
                  <div className="flex items-center justify-between px-4 py-4 border-b border-[#e4ebe4]">
              <h3 className="text-[20px] font-[500] text-[#181818]">View profile</h3>
                    <button
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-5 h-5 text-[#181818]"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

                  {/* Modal Options */}
                  <div className="py-2">
                    <Link
                      href="/web-design"
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className={`flex items-center px-4 py-3 hover:bg-gray-50 transition-colors ${pathname === '/web-design' ? 'bg-[#E9E9E9]' : ''}`}
                    >
                      <span className="font-[400] text-[16px] leading-[24px] tracking-[0.48px] text-[#181818] flex-1">
                        Front-End Development
                      </span>
                    </Link>
                    <Link
                      href="/full-stack-development"
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className={`flex items-center px-4 py-3 hover:bg-gray-50 transition-colors border-t border-[#e4ebe4] ${pathname === '/full-stack-development' ? 'bg-[#E9E9E9]' : ''}`}
                    >
                      <span className="font-[400] text-[16px] leading-[24px] tracking-[0.48px] text-[#181818] flex-1">
                        CMS Development
                      </span>
                    </Link>
                    <button
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className={`w-full flex items-center px-4 py-3 hover:bg-gray-50 transition-colors border-t border-[#e4ebe4] ${pathname === '/' ? 'bg-[#E9E9E9]' : ''}`}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-5 h-5 text-[#108a00] mr-3"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span className="font-[400] text-[16px] leading-[24px] tracking-[0.48px] text-[#181818] flex-1 text-left">
                  All work
                      </span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* RightContainer Content - Mobile Only */}
          <div className="relative -mx-4 px-0 pb-20">
            <div className="absolute top-0 border-t border-[#e4ebe4]" style={{ left: '50%', transform: 'translateX(-50%)', width: '100vw' }}></div>
            <RightContainer />
          </div>

          {/* Bottom Action Buttons - Mobile Only */}
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#e4ebe4] px-4 py-3 flex items-center justify-center z-30 md:hidden">
            {/* Hire Button - Centered */}
            <Link
              href="/hire"
              className="bg-[#108a00] text-white rounded-lg px-6 py-2.5 font-medium hover:bg-[#0d7a00] transition-colors text-[16px] cursor-pointer text-center max-w-[300px] w-full"
            >
              Hire
            </Link>
          </div>
        </div>

        {/* Desktop Layout - Keep Original */}
        <div className="hidden md:block">
          <div className="flex items-start justify-between">
            {/* Left Section */}
            <div className="flex items-start space-x-3">
              {/* Profile Picture */}
              <div className="relative">
                <div className="w-23 h-23 rounded-full overflow-hidden">
                <Image
                  src="/assets/profile-pic.png"
                  alt="Umar Abdullah - Top Rated Plus Developer on Upwork"
                  width={80}
                  height={80}
                  className="object-cover w-full h-full"
                />
                </div>
                {/* Online status indicator */}
                <div className="absolute top-1 left-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
              </div>

              {/* Profile Info */}
              <div>
                {/* Name + Verified Badge */}
                <div className="flex items-center space-x-2">
                  <h2 className="text-[34px] font-regular text-gray-900 font-[500]">
                    Umar A.
                  </h2>

                  {/* Verified Badge */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="w-6 h-6"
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

                {/* Location + Time */}
                <p className="text-[#676767] text-[16px] font-[500] flex items-center space-x-1 mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true" viewBox="0 0 24 24" role="img" className="w-6 h-6 mr-1">
                    <path vectorEffect="non-scaling-stroke" stroke="var(--icon-color, #676767)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" d="M12 11.9a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"></path>
                    <path vectorEffect="non-scaling-stroke" stroke="var(--icon-color, #676767)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" d="M18.4 9.4C18.4 5.9 15.6 3 12 3 8.4 3 5.6 5.9 5.6 9.4c0 1.5.6 2.9 1.5 4.1 1.3 1.8 5 7.5 5 7.5s3.6-5.7 5-7.5c.7-1.2 1.3-2.5 1.3-4.1z"></path>
                  </svg>
                  <span>Bhakkar, Pakistan – 4:25 am local time</span>
                </p>

                {/* Available Now Badge */}
                <div className="mt-3">
                  <span className="inline-flex items-center text-[12px] text-blue-700 bg-[rgb(248,245,255)] px-3 py-1 rounded-full font-medium tracking-[0.48px]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="w-4 h-4 mr-1"
                    >
                      <path
                        vectorEffect="non-scaling-stroke"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M12.99 3L6 13.06h5.28L10.17 21l6.99-10.06h-5.28L12.99 3z"
                      />
                    </svg>
                    Available now
                  </span>
                </div>

                {/* ✅ 100% Job Success Badge & Top Rated Plus Badge */}
                <div className="flex items-center gap-4 mt-2">
                  {/* 100% Job Success Badge */}
                  <div className="flex items-center" style={{ gap: '1px' }}>
                    {/* Circle container */}
                    <div
                      className="relative flex items-center justify-center"
                      style={{ width: "50px", height: "50px" }}
                    >
                      {/* Background ring */}
                      <svg
                        viewBox="0 0 40 40"
                        className="absolute inset-0"
                        aria-hidden="true"
                      >
                        <circle
                          cx="20"
                          cy="20"
                          r="15"
                          className="stroke-gray-200"
                          strokeWidth="1.5"
                          fill="none"
                        />
                        <circle
                          cx="20"
                          cy="20"
                          r="15"
                          className="stroke-blue-600"
                          strokeWidth="1.5"
                          fill="none"
                          strokeDasharray="119.38 119.38"
                          strokeLinecap="round"
                        />
                      </svg>

                      {/* Crown Icon */}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        className="w-5 h-5 text-blue-600"
                      >
                        <path
                          fill="currentColor"
                          fillRule="evenodd"
                          d="M18.37 19.002H5.63v-1.867h12.74v1.867zm.02-3.736H5.608L3 8.314l4.992 1.664L12 5l4.008 4.978L21 8.314l-2.61 6.952z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>

                    {/* Text */}
                    <div
                      className="text-[16px] leading-[19px] text-[#242424]"
                      style={{
                        fontWeight: 500,
                        fontStyle: "normal",
                      }}
                    >
                      100% Job Success
                    </div>
                  </div>

                  {/* Top Rated Plus Badge */}
                  <div className="flex items-center" style={{ gap: '2px' }}>
                    {/* Pink Hexagonal Star Icon */}
                    <div className="relative flex items-center justify-center">
                      <Image
                        src="/assets/top-rated-plus-badge.png"
                        alt="Top Rated Plus Badge - Upwork Top Rated Plus Developer"
                        width={33}
                        height={33}
                        className="w-[33px] h-[33px]"
                      />
                    </div>

                    {/* Text */}
                    <div
                      className="text-[16px] leading-[23px]"
                      style={{
                        fontWeight: 500,
                        fontStyle: "normal",
                        color: "rgb(24, 24, 24)",
                      }}
                    >
                      Top Rated Plus
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section */}
            <div className="flex flex-col items-end space-y-3 mt-3">
              {/* Hire Button */}
              <Link
                href="/hire"
                className="bg-[#108a00] text-white rounded-lg px-4 py-2 font-medium hover:bg-[#0d7a00] transition-colors text-[16px] cursor-pointer inline-block text-center"
              >
                Hire now
              </Link>

              {/* Share Button */}
              <button
                type="button"
                aria-expanded="false"
                className="flex items-center justify-center gap-1.5 text-[rgb(20,168,0)] hover:text-green-500 text-[16px] font-medium mt-15"
              >
                <span>Share</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                >
                  <path
                    vectorEffect="non-scaling-stroke"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeMiterlimit={10}
                    strokeWidth="1.5"
                    d="M18 10c1.7 0 3 1.021 3 2.357v6.286C21 19.979 19.7 21 18 21H6c-1.7 0-3-1.021-3-2.357v-6.286C3 11.021 4.3 10 6 10m6 3V3m4 4l-4-4-4 4"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
