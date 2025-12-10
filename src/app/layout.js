import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "UK Visa Clinic",
  description:
    "Find trusted home and online tutors across Bangladesh. Fast matching, verified profiles, and a free demo class.",
  keywords: [
    "Meet Tutor",
    "Bangladesh tutors",
    "home tutoring",
    "online tutoring",
    "private tutor",
    "Dhaka",
    "tuition service",
  ],
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  openGraph: {
    title: "Meet Tutor | Find Verified Tutors in Bangladesh",
    description:
      "Find trusted home and online tutors across Bangladesh. Fast matching, verified profiles, and a free demo class.",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    siteName: "Meet Tutor",
    images: [
      {
        url: "/assets/banner.png",
        width: 1200,
        height: 630,
        alt: "Meet Tutor banner",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meet Tutor | Find Verified Tutors in Bangladesh",
    description:
      "Find trusted home and online tutors across Bangladesh. Fast matching, verified profiles, and a free demo class.",
    images: ["/assets/banner.png"],
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="">
        <Header />
        <main className="">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
