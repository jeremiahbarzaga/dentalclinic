import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://medicareclinic.example"),
  title: "Dental Clinic & Medical Clinic | Premier Healthcare Services",
  description:
    "Modern dental and medical clinic services with experienced doctors, advanced equipment, and compassionate patient care.",
  keywords: [
    "Dental Clinic",
    "Medical Clinic",
    "Healthcare Services",
    "Dentist",
    "Doctor Consultation",
    "Family Medicine",
  ],
  openGraph: {
    title: "Dental Clinic & Medical Clinic | Premier Healthcare Services",
    description:
      "Professional medical and dental services with experienced doctors, advanced equipment, and compassionate care.",
    images: [{ url: "/images/hero-clinic.png", width: 1024, height: 768 }],
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: "Medicare Dental & Medical Clinic",
    url: "https://medicareclinic.example/",
    description:
      "Modern dental and medical clinic services with experienced doctors, advanced equipment, and compassionate patient care.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "48 Health Avenue, Suite 200",
      addressLocality: "Suite 200",
      addressRegion: "CA",
      postalCode: "90000",
      addressCountry: "US",
    },
    telephone: "(555) 013-CARE",
  };

  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable}`}>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        {children}
      </body>
    </html>
  );
}

