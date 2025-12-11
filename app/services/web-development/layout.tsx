import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Web Development Services | Modern Web Applications | Umar Abdullah",
  description: "Professional web development services. Modern, responsive web applications built with Next.js, React, and cutting-edge technologies. Fast-loading, SEO-optimized websites.",
  keywords: [
    "web development services",
    "web developer",
    "website development",
    "web application development",
    "next.js developer",
    "react developer",
    "responsive web design",
    "modern web development",
    "full stack web developer",
    "custom website development",
    "web development company",
    "professional web developer",
    "ecommerce web development",
    "web app development",
    "frontend development",
    "web design and development",
    "responsive website",
    "seo optimized website",
    "web development expert",
    "custom web solutions",
    "hire expert web developer on upwork",
    "top web developer on upwork",
    "best web developer upwork",
    "next.js developer upwork",
    "react developer upwork",
    "hire web developer upwork",
    "upwork web developer",
    "web development expert upwork"
  ],
  openGraph: {
    title: "Web Development Services | Modern Web Applications",
    description: "Professional web development services. Modern, responsive web applications built with Next.js and React.",
    url: "https://upwork.website/services/web-development",
    type: "website",
  },
  alternates: {
    canonical: "https://upwork.website/services/web-development",
  },
};

export default function WebDevelopmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

