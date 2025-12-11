"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import ConsultationSection from "./ConsultationSection";
import WorkHistory from "./WorkHistory";
import Portfolio from "./Portfolio";
import Skills from "./Skills";

const RightContainer = () => {
  const [showMore, setShowMore] = useState(false);
  const pathname = usePathname();

  // Content based on route
  const getContent = () => {
    if (pathname === '/web-design') {
      return {
        title: "Expert Web Designer | UI/UX Design | Responsive Websites",
        description: "Specialized in creating beautiful, modern, and user-friendly web designs. Expert in UI/UX design, responsive layouts, and converting designs into pixel-perfect websites.",
        hourlyRate: "$70.00/hr"
      };
    } else if (pathname === '/full-stack-development') {
      return {
        title: "Full Stack Developer | Backend & Frontend | Database Solutions",
        description: "Expert in full-stack development with expertise in both frontend and backend technologies. Specialized in building scalable web applications, RESTful APIs, and database management.",
        hourlyRate: "$75.00/hr"
      };
    } else {
      return {
        title: "Chromium Expert | Extensions | Full Stack Websites<br /> & Apps Development",
        description: "Expert in Custom Websites, Web Applications, Backend Systems, Databases, Cloud Solutions, and AI/ML Integrations.",
        hourlyRate: "$80.00/hr"
      };
    }
  };

  const content = getContent();

  return (
    <div className="bg-white w-full p-[20px] md:p-9 ml-0 rounded-lg rounded-t-none md:border md:border-[#e4ebe4] md:border-t-0 md:border-l-0 text-[#181818] font-light">
      <div className="flex justify-between items-start mb-15">
        <h2 className="text-[24px] tracking-[0.36px] font-medium leading-[26px] text-[#181818]">
          {pathname === '/' ? (
            <>
              Chromium Expert | Extensions | Full Stack Websites<br /> & Apps Development
            </>
          ) : pathname === '/web-design' ? (
            <>
              Expert Web Designer | UI/UX Design | Responsive Websites
            </>
          ) : (
            <>
              Full Stack Developer | Backend & Frontend | Database Solutions
            </>
          )}
        </h2>
        <span className="text-[20px] font-[500] tracking-[0.4px] leading-[26px] text-[#181818]">
          {content.hourlyRate}
        </span>
      </div>

      <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818] mb-4">
        {content.description}
      </p>

      <div className="space-y-1 text-[16px] font-[400] text-[#181818]">
        {pathname === '/web-design' ? (
          <>
            <div className="mb-1">
              <span className="text-[#181818] tracking-[0.48px]">🎨 UI/UX Design – Figma, Adobe XD, Sketch, Photoshop</span>
            </div>
            <div className="mb-1">
              <span className="text-[#181818] tracking-[0.48px]">🌐 Responsive Web Design – HTML5, CSS3, JavaScript</span>
            </div>
            <div className="mb-1">
              <span className="text-[#181818] tracking-[0.48px]">⚡ Frontend Frameworks – React, Vue.js, Angular</span>
            </div>
            <div className="mb-1">
              <span className="text-[#181818] tracking-[0.48px]">📱 Mobile-First Design – Responsive layouts, Progressive Web Apps</span>
            </div>
            <div className="mb-1">
              <span className="text-[#181818] tracking-[0.48px]">🎯 Conversion-Focused Design – Landing pages, E-commerce sites</span>
            </div>
          </>
        ) : pathname === '/full-stack-development' ? (
          <>
            <div className="mb-1">
              <span className="text-[#181818] tracking-[0.48px]">⚛️ Frontend Development – React, Next.js, Vue.js, Angular</span>
            </div>
            <div className="mb-1">
              <span className="text-[#181818] tracking-[0.48px]">🔧 Backend Development – Node.js, Django, Express, Laravel</span>
            </div>
            <div className="mb-1">
              <span className="text-[#181818] tracking-[0.48px]">🗄️ Database Management – PostgreSQL, MySQL, MongoDB, Redis</span>
            </div>
            <div className="mb-1">
              <span className="text-[#181818] tracking-[0.48px]">☁️ Cloud Services – AWS, Azure, Google Cloud Platform</span>
            </div>
            <div className="mb-1">
              <span className="text-[#181818] tracking-[0.48px]">🔌 API Development – RESTful APIs, GraphQL, Microservices</span>
            </div>
          </>
        ) : (
          <>
            <div className="mb-1">
              <span className="text-[#181818] tracking-[0.48px]">🌐 Chromium/Brave-based browsers, CEF, Chrome extensions</span>
            </div>
            <div className="mb-1">
              <span className="text-[#181818] tracking-[0.48px]">💻 Software Development – Electron, Tauri, CEF, C++, Qt, Flutter, Python, Java</span>
            </div>
            <div className="mb-1">
              <span className="text-[#181818] tracking-[0.48px]">📱 Mobile Apps – React Native, Flutter</span>
            </div>
            <div className="mb-1">
              <span className="text-[#181818] tracking-[0.48px]">⚙️ OS Engineering – Linux, ChromiumOS, AOSP customization</span>
            </div>
            <div className="mb-1">
              <span className="text-[#181818] tracking-[0.48px]">🕸️ Automation & Web Scraping, Playwright, Selenium</span>
            </div>
          </>
        )}

        {!showMore && (
          <button
            onClick={() => setShowMore(true)}
            className="text-[#108a00] underline cursor-pointer text-[15px]"
          >
            See more
          </button>
        )}

        {showMore && (
          <div className="space-y-3 mt-3">
            <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
              Hi, I'm Umar Top Rated+ Developer.<br />I help founders, startups, and enterprises turn complex ideas into production-ready <br />software – from custom Chromium-based browsers to advanced AI agents, websites and <br />integrated web/mobile apps.
              <br />
            </p>
            <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
              30+ startups have trusted me to deliver solutions generating $40M+ in ARR. If you’ve<br /> raised investment or have an investor backing you, good — it means you're here<br /> to build something real.
            </p>
            <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
              I’m here to help you turn that into a product that works, scales, and makes sense long-term.
            </p>
            <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
              Think about it for a second.
            </p>
            <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
              No one builds a custom browser, AI tool, or app just to build it.
            </p>
            <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
              You do it to grow. To get more users. To make money.
              To fix real problems. To move faster. To stop burning time and start seeing results.
            </p>
            <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
              I’m not just here to write code and walk away.
              I build products that scale, stay fast, and don’t fall apart under real-world use.
            </p>
            <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
              I’ve completed 600+ projects for teams and founders worldwide — custom browsers, Brave forks, AI tools, full-stack apps, and more.
            </p>
            <h3 className="text-[16px] tracking-[0.48px] font-[550] text-[#181818] mt-4">🌟 𝙒𝙝𝙖𝙩 𝙄 𝘾𝙖𝙣 𝘽𝙪𝙞𝙡𝙙 𝙛𝙤𝙧 𝙔𝙤𝙪</h3>

            <div className="space-y-2">
              <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
                → 𝘾𝙪𝙨𝙩𝙤𝙢 𝘽𝙧𝙤𝙬𝙨𝙚𝙧 𝘿𝙚𝙫𝙚𝙡𝙤𝙥𝙢𝙚𝙣𝙩<br />
                • Chromium / Brave / Electron-based custom browsers<br />
                • Fully branded, feature-rich, secure browsing experiences<br />
                • Extensions and custom features tailored to your users
              </p>

              <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
                → 𝘼𝙄 𝙎𝙤𝙡𝙪𝙩𝙞𝙤𝙣𝙨 & 𝘼𝙜𝙚𝙣𝙩𝙨<br />
                • Intelligent chatbots and automation tools<br />
                • Custom AI integrations for smarter workflows<br />
                • Advanced data processing, scraping, and analysis
              </p>

              <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
                → 𝙒𝙚𝙗 & 𝘼𝙥𝙥 𝘿𝙚𝙫𝙚𝙡𝙤𝙥𝙢𝙚𝙣𝙩 (𝘼𝙄-𝙄𝙣𝙩𝙚𝙜𝙧𝙖𝙩𝙚𝙙 𝙤𝙧 𝙎𝙩𝙖𝙣𝙙𝙖𝙧𝙙)<br />
                • Web apps (React, Next.js, Node.js, Django)<br />
                • Mobile apps (Flutter, React Native, Kotlin, Swift)<br />
                • Desktop apps (Electron, Tauri, .NET)
              </p>

              <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
                → 𝘼𝙪𝙩𝙤𝙢𝙖𝙩𝙞𝙤𝙣 & 𝙒𝙚𝙗 𝙎𝙘𝙧𝙖𝙥𝙞𝙣𝙜<br />
                • Selenium, Puppeteer, Bash<br />
                • Scalable, reliable automation pipelines
              </p>

              <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
                → 𝘼𝙋𝙄 𝘿𝙚𝙫𝙚𝙡𝙤𝙥𝙢𝙚𝙣𝙩 & 𝙄𝙣𝙩𝙚𝙜𝙧𝙖𝙩𝙞𝙤𝙣𝙨<br />
                • Stripe, AWS, Azure, Google Cloud<br />
                • Clean, secure, well-documented APIs
              </p>
            </div>

            <h3 className="text-[16px] tracking-[0.48px] font-[550] text-[#181818] mt-4">🛠️ 𝙏𝙚𝙘𝙝𝙣𝙞𝙘𝙖𝙡 𝙀𝙭𝙥𝙚𝙧𝙩𝙞𝙨𝙚</h3>

            <div className="space-y-1">
              <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
                → 𝙁𝙧𝙤𝙣𝙩𝙚𝙣𝙙: React, Next.js, Angular, Vue
              </p>
              <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
                → 𝘽𝙖𝙘𝙠𝙚𝙣𝙙: Node.js, Django, ASP.NET, Golang, Laravel
              </p>
              <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
                → 𝙈𝙤𝙗𝙞𝙡𝙚: Flutter, React Native, Swift, Kotlin
              </p>
              <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
                → 𝘿𝙚𝙨𝙠𝙩𝙤𝙥: Electron, Tauri, .NET, C++, Rust
              </p>
              <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
                → 𝘼𝙪𝙩𝙤𝙢𝙖𝙩𝙞𝙤𝙣: Selenium, Puppeteer, Bash
              </p>
              <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
                → 𝘾𝙡𝙤𝙪𝙙: AWS, Azure, Google Cloud
              </p>
              <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
                → 𝘿𝙖𝙩𝙖𝙗𝙖𝙨𝙚𝙨: PostgreSQL, MySQL, MongoDB, SQL Server
              </p>
            </div>

            <h3 className="text-[16px] tracking-[0.48px] font-[550] text-[#181818] mt-4">✅ 𝙒𝙝𝙮 𝙒𝙤𝙧𝙠 𝙒𝙞𝙩𝙝 𝙈𝙚</h3>

            <div className="space-y-1">
              <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
                → Clear, reliable communication
              </p>
              <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
                → Production-quality, maintainable code
              </p>
              <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
                → On-time, on-budget delivery
              </p>
              <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
                → Building long-term, trusted partnerships
              </p>
            </div>

            <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818] mt-3">
              Whether you need a fully custom browser, an AI-powered automation system, or a scalable web or mobile app, I'll help you turn your vision into a robust product your users will love.
            </p>

            <h3 className="text-[16px] tracking-[0.48px] font-[550] text-[#181818] mt-4">💬 𝙇𝙚𝙩'𝙨 𝙏𝙖𝙡𝙠</h3>

            <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
              → Ready to bring your idea to life?<br />
              → Send me a message today.
            </p>

            <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818] mt-3">
              Ready to launch your product? Let's build it together.<br />
              (Code with purpose. Solutions shaped by real-world challenges.)
            </p>

            <p className="text-[16px] tracking-[0.48px] leading-[23px] font-[550] text-[#181818] mt-4">
              𝐅𝐨𝐫 𝐜𝐥𝐢𝐞𝐧𝐭𝐬 𝐬𝐞𝐚𝐫𝐜𝐡𝐢𝐧𝐠 𝐟𝐨𝐫:
            </p>
            <p className="text-[16px] tracking-[0.48px] leading-[23px] font-normal text-[#181818]">
              → Custom SaaS Development, AI Solutions, Browser Development, Web App Development<br />
              → Mobile App Development, Desktop Applications, Automation, Web Scraping<br />
              → API Integration, Cloud Services, Bug Fixing, Code Optimization<br />
              → Web3 Development, Crypto Apps, Blockchain Integration<br />
              → React, Node.js, Django, Flutter, .NET, Electron, AWS, Google Cloud.
            </p>

            <button
              onClick={() => setShowMore(false)}
              className="text-[#108a00] underline cursor-pointer text-[15px] mt-3"
            >
              See less
            </button>
          </div>
        )}
      </div>

      <ConsultationSection />
      <WorkHistory />
      <Portfolio />
      <Skills />
    </div>
  );
};

export default RightContainer;
