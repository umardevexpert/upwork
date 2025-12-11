"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";

/* ---------------------- Notification Icon Component ---------------------- */
function NotificationIcon({
  color = "#001e00",
  size = 24,
}: {
  color?: string;
  size?: number;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      role="img"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <path
        vectorEffect="non-scaling-stroke"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit="10"
        strokeWidth="1.5"
        d="M19.273 17.564l-1.359-2.209c-.08-.082-.08-.245-.08-.327v-4.99c0-2.946-2.397-5.4-5.274-5.4h-.72c-2.877 0-5.274 2.372-5.274 5.4v5.072c0 .163 0 .245-.08.327l-1.359 2.045c-.32.41 0 1.064.56 1.064h13.027c.559.082.879-.491.559-.982z"
        clipRule="evenodd"
      ></path>
      <path
        vectorEffect="non-scaling-stroke"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit="10"
        strokeWidth="1.5"
        d="M12.16 4.636V3M9.842 18.628c0 1.308 1.04 2.372 2.318 2.372 1.279 0 2.318-1.064 2.318-2.372"
      ></path>
    </svg>
  );
}

/* ---------------------- Upwork Search Bar Component ---------------------- */
function UpworkSearchBar() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setShowDropdown(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowDropdown(true);
  };

  const handleProfileClick = () => {
    router.push("/");
    setShowDropdown(false);
    setSearchQuery("");
  };

  return (
    <div ref={searchRef} className="relative w-full sm:min-w-[280px] md:min-w-[360px] z-[100]">
      <form onSubmit={handleSubmit} className="flex items-center bg-white border-[1px] border-[#181818] rounded-lg px-3 md:px-3.5 py-2">
        {/* 🔍 Search Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          role="img"
          className="w-[16px] h-[16px] text-[#6b7177] mr-2 flex-shrink-0"
        >
          <path
            vectorEffect="non-scaling-stroke"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit="10"
            strokeWidth="1.5"
            d="M10.688 18.377a7.688 7.688 0 100-15.377 7.688 7.688 0 000 15.377zm5.428-2.261L21 21"
          ></path>
        </svg>

        {/* Input Field */}
        <input
          type="search"
          placeholder="Search"
          aria-label="Search"
          value={searchQuery}
          onChange={handleInputChange}
          onFocus={() => setShowDropdown(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              setShowDropdown(true);
            }
          }}
          className="outline-none bg-transparent text-[14px] text-[#181818] flex-1 placeholder-[#6b7177]"
        />

        {/* Dropdown */}
        <div className="ml-2 border-l border-[#d9d9d9] pl-3 flex items-center gap-1 cursor-pointer select-none">
          <span className="text-[14px] text-[#181818]">Talent</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            role="img"
            className="w-3.5 h-3.5 text-[#6b7177]"
          >
            <path
              vectorEffect="non-scaling-stroke"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeMiterlimit="10"
              strokeWidth="1.5"
              d="M18 10l-6 5-6-5"
            ></path>
          </svg>
        </div>
      </form>

      {/* Profile Dropdown */}
      {showDropdown && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#e4ebe4] rounded-lg shadow-lg z-[100] max-h-[400px] overflow-y-auto w-full">
          <div
            onClick={handleProfileClick}
            className="flex items-center gap-2 md:gap-3 p-3 md:p-4 hover:bg-[#f5f5f5] cursor-pointer transition-colors"
          >
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden flex-shrink-0">
              <Image
                src="/assets/profile-pic.png"
                alt="Umar A."
                width={48}
                height={48}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 md:gap-2 flex-wrap mb-1">
                <h3 className="text-[14px] md:text-[16px] font-medium text-[#181818]">Umar A.</h3>
                <span className="text-[11px] md:text-[12px] text-[#676767]">•</span>
                <span className="text-[11px] md:text-[12px] text-[#676767]">Top Rated Plus</span>
              </div>
              <div className="flex items-center gap-1.5 md:gap-2 flex-wrap">
                <span className="text-[11px] md:text-[12px] text-[#108a00] font-medium">100% Job Success</span>
                <span className="text-[11px] md:text-[12px] text-[#676767]">•</span>
                <span className="text-[11px] md:text-[12px] text-[#676767]">$900k+ earned</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------------- Main Header Component ---------------------- */
export default function Header() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Show header when scrolling up, hide when scrolling down
      if (currentScrollY < lastScrollY || currentScrollY < 10) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);


  return (
    <header className={`w-full max-w-full bg-white fixed top-0 left-0 right-0 z-50 transition-transform duration-300 border-b border-[#e4ebe4] ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}>
      {/* Desktop Header */}
      <div className="hidden md:block max-w-7xl mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Left Section: Logo + Navigation */}
          <div className="flex items-center space-x-10">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <Image
                src="/assets/upwork-logo1.png"
                alt="Upwork Clone Logo"
                width={80}
                height={30}
              />
            </Link>

            {/* Navigation */}
            <nav className="flex space-x-6 font-medium text-[14px] leading-[20px] tracking-[0.4px] text-[#181818]">
              <a
                href="#"
                className="flex items-center gap-1 transition-colors duration-200 hover:text-[#818b97]"
              >
                Hire talent
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  role="img"
                  className="w-3.5 h-3.5"
                >
                  <path
                    vectorEffect="non-scaling-stroke"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeMiterlimit="10"
                    strokeWidth="1.5"
                    d="M18 10l-6 5-6-5"
                  ></path>
                </svg>
              </a>
              <a
                href="#"
                className="flex items-center gap-1 transition-colors duration-200 hover:text-[#818b97]"
              >
                Manage work
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  role="img"
                  className="w-3.5 h-3.5"
                >
                  <path
                    vectorEffect="non-scaling-stroke"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeMiterlimit="10"
                    strokeWidth="1.5"
                    d="M18 10l-6 5-6-5"
                  ></path>
                </svg>
              </a>
              <a
                href="#"
                className="flex items-center gap-1 transition-colors duration-200 hover:text-[#818b97]"
              >
                Reports
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  role="img"
                  className="w-3.5 h-3.5"
                >
                  <path
                    vectorEffect="non-scaling-stroke"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeMiterlimit="10"
                    strokeWidth="1.5"
                    d="M18 10l-6 5-6-5"
                  ></path>
                </svg>
              </a>
              <a
                href="#"
                className="transition-colors duration-200 hover:text-[#818b97]"
              >
                Messages
              </a>
            </nav>
          </div>

          {/* Right Section: Search + Help + Notification + Profile */}
          <div className="flex items-center space-x-5">
            <UpworkSearchBar />

            {/* Help/Question Mark Icon */}
            <button className="text-[#181818] hover:text-[#818b97] transition-colors" aria-label="Help">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                aria-hidden="true"
                viewBox="0 0 24 24"
                role="img"
                className="w-6 h-6"
                style={{ '--icon-color': '#181818' } as React.CSSProperties}
              >
                <path
                  vectorEffect="non-scaling-stroke"
                  stroke="var(--icon-color, #001e00)"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M6 9.34C6 6.26 8.51 4 11.88 4c3.08 0 5.59 1.97 5.34 4.76-.29 1.97-3.08 3.08-4.19 4.76-1.11 1.4-1.11 2.51-1.4 3.37m-.01 2.87V20"
                />
              </svg>
            </button>

            {/* Notification Icon */}
            <button className="text-[#181818] hover:text-[#818b97] transition-colors relative" aria-label="Notifications">
              <NotificationIcon color="#181818" size={24} />
            </button>

            {/* Profile Icon */}
            <button className="text-[#181818] hover:text-[#818b97] transition-colors" aria-label="Profile">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                aria-hidden="true"
                viewBox="0 0 24 24"
                role="img"
                className="w-6 h-6"
                style={{ '--icon-color': '#181818' } as React.CSSProperties}
              >
                <path
                  vectorEffect="non-scaling-stroke"
                  stroke="var(--icon-color, #001e00)"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeMiterlimit="10"
                  strokeWidth="1.5"
                  d="M12 21a9 9 0 100-18 9 9 0 000 18z"
                />
                <path
                  vectorEffect="non-scaling-stroke"
                  stroke="var(--icon-color, #001e00)"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeMiterlimit="10"
                  strokeWidth="1.5"
                  d="M12 11.73a2.97 2.97 0 100-5.94 2.97 2.97 0 000 5.94zm0 1.89c-2.88 0-5.31 2.34-5.31 5.31v.36C8.22 20.37 10.02 21 12 21c1.98 0 3.78-.63 5.31-1.71v-.36c0-2.88-2.43-5.31-5.31-5.31z"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden px-4 py-3 flex items-center justify-between">
        {/* Hamburger Menu Button */}
        <button
          className="p-2 -ml-2 text-[#181818]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            className="w-6 h-6"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        {/* Centered Logo */}
        <Link href="/" className="absolute left-1/2 transform -translate-x-1/2">
          <Image
            src="/assets/upwork-logo1.png"
            alt="Upwork Clone Logo"
            width={90}
            height={32}
          />
        </Link>

        {/* Search Icon */}
        <button className="p-2 -mr-2 text-[#181818]" aria-label="Search">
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
              strokeMiterlimit="10"
              strokeWidth="1.5"
              d="M10.688 18.377a7.688 7.688 0 100-15.377 7.688 7.688 0 000 15.377zm5.428-2.261L21 21"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 pt-2 space-y-3 border-t border-[#e4ebe4]">
          <a href="#" className="block text-[16px] font-medium text-[#181818] py-2 hover:text-[#14a800]">
            Find work
          </a>
          <a href="#" className="block text-[16px] font-medium text-[#181818] py-2 hover:text-[#14a800]">
            Deliver work
          </a>
          <a href="#" className="block text-[16px] font-medium text-[#181818] py-2 hover:text-[#14a800]">
            Manage finances
          </a>
          <a href="#" className="block text-[16px] font-medium text-[#181818] py-2 hover:text-[#14a800]">
            Messages
          </a>
          <div className="pt-3 border-t border-[#e4ebe4] flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden">
              <Image
                src="/assets/profile-pic.png"
                alt="Profile picture"
                width={40}
                height={40}
                className="object-cover w-full h-full"
              />
            </div>
            <span className="text-[16px] font-medium text-[#181818]">Profile</span>
          </div>
        </div>
      )}
    </header>
  );
}
