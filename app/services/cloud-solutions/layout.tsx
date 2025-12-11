import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cloud Solutions | AWS, Azure, GCP Setup & Migration | Umar Abdullah",
  description: "Cloud infrastructure setup, migration, and optimization services. AWS, Azure, and GCP solutions with cost optimization and security.",
  keywords: [
    "cloud solutions",
    "cloud services",
    "aws developer",
    "azure developer",
    "gcp developer",
    "cloud migration",
    "cloud infrastructure",
    "cloud setup",
    "cloud consulting",
    "aws services",
    "azure services",
    "cloud optimization",
    "cloud architecture",
    "cloud solutions provider",
    "cloud migration services",
    "cloud infrastructure setup",
    "cloud cost optimization",
    "cloud security",
    "cloud solutions expert",
    "cloud development services",
    "hire expert cloud developer on upwork",
    "top aws developer on upwork",
    "best cloud developer upwork",
    "azure developer upwork",
    "aws developer upwork",
    "hire cloud developer upwork",
    "upwork cloud developer",
    "cloud solutions expert upwork"
  ],
  openGraph: {
    title: "Cloud Solutions | AWS, Azure, GCP Setup & Migration",
    description: "Cloud infrastructure setup, migration, and optimization services. AWS, Azure, and GCP solutions.",
    url: "https://upwork.website/services/cloud-solutions",
    type: "website",
  },
  alternates: {
    canonical: "https://upwork.website/services/cloud-solutions",
  },
};

export default function CloudSolutionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

