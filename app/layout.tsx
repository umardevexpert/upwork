import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import localFont from 'next/font/local';

const neueMontreal = localFont({
  src: [
    {
      path: '../public/fonts/NeueMontreal/NeueMontreal-Light.otf',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../app/assets/neu-font/NeueMontreal-LightItalic.otf',
      weight: '300',
      style: 'italic',
    },
    {
      path: '../public/fonts/NeueMontreal/NeueMontreal-Regular.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../app/assets/neu-font/NeueMontreal-Italic.otf',
      weight: '400',
      style: 'italic',
    },
    {
      path: '../public/fonts/NeueMontreal/NeueMontreal-Medium.otf',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../app/assets/neu-font/NeueMontreal-MediumItalic.otf',
      weight: '500',
      style: 'italic',
    },
    {
      path: '../public/fonts/NeueMontreal/NeueMontreal-Bold.otf',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../app/assets/neu-font/NeueMontreal-BoldItalic.otf',
      weight: '700',
      style: 'italic',
    },
  ],
  variable: "--font-neue-montreal",
  display: 'swap',
  adjustFontFallback: false,
})


export const metadata: Metadata = {
  title: "Umar Abdullah - Top Rated Plus Developer on Upwork | Full Stack Developer",
  description: "Top Rated Plus developer on Upwork with 100% Job Success rate and $900k+ earned. Expert in Chromium browsers, Electron, React Native, Flutter, Node.js, Django, and full-stack development. Hire the best developer for your project.",
  keywords: [
    "top developer on upwork",
    "top rated plus developer",
    "upwork top developer",
    "best developer on upwork",
    "full stack developer upwork",
    "chromium browser developer",
    "electron developer",
    "react native developer",
    "flutter developer",
    "node.js developer",
    "django developer",
    "full stack developer",
    "web developer",
    "mobile app developer",
    "desktop app developer",
    "api developer",
    "automation developer",
    "custom software developer",
    "browser extension developer",
    "cloud solutions developer",
    "backend developer",
    "upwork freelancer",
    "top rated freelancer",
    "100% job success rate",
    "experienced developer",
    "professional developer",
    "software engineer",
    "programmer",
    "web development services",
    "mobile app development services",
    "custom software development",
    "Umar Abdullah",
    "upwork profile",
    "freelance developer",
    "hire developer",
    "best freelancer",
    "expert developer"
  ],
  authors: [{ name: "Umar Abdullah" }],
  creator: "Umar Abdullah",
  publisher: "Umar Abdullah",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://upwork.website",
    title: "Umar Abdullah - Top Rated Plus Developer on Upwork",
    description: "Top Rated Plus developer with 100% Job Success rate and $900k+ earned. Expert in Chromium browsers, Electron, React Native, Flutter, and full-stack development.",
    siteName: "Umar Abdullah - Upwork Profile",
    images: [
      {
        url: "/assets/profile-pic.png",
        width: 1200,
        height: 630,
        alt: "Umar Abdullah - Top Rated Plus Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Umar Abdullah - Top Rated Plus Developer on Upwork",
    description: "Top Rated Plus developer with 100% Job Success rate and $900k+ earned. Expert in full-stack development.",
    images: ["/assets/profile-pic.png"],
  },
  alternates: {
    canonical: "https://upwork.website",
  },
  category: "Technology",
  classification: "Software Development, Web Development, Mobile App Development",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${neueMontreal.variable} overflow-x-hidden max-w-full`}>
      <body className="antialiased overflow-x-hidden max-w-full">
        <Header />
        <div className="pt-[60px]">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
