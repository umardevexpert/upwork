import MainArea from "./components/MainArea";
import ProfileIntro from "./components/ProfileIntro";
import Testimonials from "./components/Testimonials";
import Certifications from "./components/Certifications";
import EmploymentHistory from "./components/EmploymentHistory";
import OtherExperiences from "./components/OtherExperiences";

export const metadata = {
  title: "Umar Abdullah - Top Rated Plus Developer on Upwork | Full Stack Developer",
  description: "Top Rated Plus developer on Upwork with 100% Job Success rate and $900k+ earned. Expert in Chromium browsers, Electron, React Native, Flutter, Node.js, Django, and full-stack development. Hire the best developer for your project.",
  keywords: "top developer on upwork, top rated plus developer, upwork top developer, best developer on upwork, full stack developer upwork, chromium browser developer, electron developer, react native developer, flutter developer, node.js developer, django developer, full stack developer, web developer, mobile app developer, desktop app developer, api developer, automation developer, custom software developer, browser extension developer, cloud solutions developer, backend developer, upwork freelancer, top rated freelancer, 100% job success rate, experienced developer, professional developer, software engineer, programmer, web development services, mobile app development services, custom software development, Umar Abdullah, upwork profile, freelance developer, hire developer, best freelancer, expert developer",
};

export default function Page() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Umar Abdullah",
    "jobTitle": "Full Stack Developer",
    "description": "Top Rated Plus developer on Upwork with 100% Job Success rate and $900k+ earned. Expert in Chromium browsers, Electron, React Native, Flutter, Node.js, Django, and full-stack development.",
    "url": "https://upwork.website",
    "image": "https://upwork.website/assets/profile-pic.png",
    "sameAs": [
      "https://linkedin.com",
      "https://twitter.com",
      "https://github.com",
      "https://instagram.com"
    ],
    "knowsAbout": [
      "Chromium Browser Development",
      "Electron",
      "Tauri",
      "React Native",
      "Flutter",
      "Node.js",
      "Django",
      "ASP.NET",
      "Full Stack Development",
      "Web Development",
      "Mobile App Development",
      "Desktop Application Development",
      "API Development",
      "Automation Solutions",
      "Custom Software Development",
      "Browser Extension Development",
      "Cloud Solutions",
      "Backend Development"
    ],
    "award": "Top Rated Plus on Upwork",
    "memberOf": {
      "@type": "Organization",
      "name": "Upwork",
      "url": "https://upwork.com"
    }
  };

  const professionalService = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Umar Abdullah - Full Stack Development Services",
    "description": "Professional software development services including Chromium browser development, web development, mobile app development, desktop applications, API development, automation solutions, and custom software development.",
    "provider": {
      "@type": "Person",
      "name": "Umar Abdullah",
      "jobTitle": "Full Stack Developer"
    },
    "areaServed": "Worldwide",
    "serviceType": [
      "Web Development",
      "Mobile App Development",
      "Desktop Application Development",
      "API Development",
      "Automation Solutions",
      "Custom Software Development",
      "Browser Extension Development",
      "Cloud Solutions",
      "Backend Development",
      "Chromium Browser Development"
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "117",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalService) }}
      />
      <main className="min-h-screen max-w-[1104px] mx-auto px-0 md:px-0">
        <ProfileIntro />
        <MainArea />
        <Testimonials />
        <Certifications />
        <EmploymentHistory />
        <OtherExperiences />
      </main>
    </>
  );
}
