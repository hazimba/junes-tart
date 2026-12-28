import type { Metadata } from "next";
import "./globals.css";

import { Nunito } from "next/font/google";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

const SITE_NAME = "Juns Tart";
// const SITE_URL = "https://domain-anda.com";

const SITE_TITLE = "Juns Tart | Tart Nenas Homemade untuk Hari Raya";

const SITE_DESCRIPTION =
  "Nikmati tart nenas homemade dengan tekstur gebu, rasa lemak mentega dan inti nanas yang manis. Tempah tart nenas Juns Tart untuk sambutan Hari Raya anda.";

export const metadata: Metadata = {
  // metadataBase: new URL(SITE_URL),

  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },

  description: SITE_DESCRIPTION,

  applicationName: SITE_NAME,

  keywords: [
    "Juns Tart",
    "tart nenas",
    "tart nanas",
    "tart nenas homemade",
    "tart nenas raya",
    "kuih raya",
    "kuih raya homemade",
    "biskut raya",
    "tempahan kuih raya",
    "tart nenas Malaysia",
  ],

  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },

  openGraph: {
    type: "website",
    locale: "ms_MY",
    // url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/images/tart-nenas.webp",
        alt: "Tart nenas homemade Juns Tart",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/images/tart-nenas.webp"],
  },
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    inLanguage: "ms-MY",
    description: SITE_DESCRIPTION,
  };

  return (
    <html lang="ms">
      <body className={`${nunito.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c"),
          }}
        />

        {children}
      </body>
    </html>
  );
};

export default RootLayout;
