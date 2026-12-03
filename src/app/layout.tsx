import type { Metadata } from "next";
import "./globals.css";
import StarsCanvas from "./components/StarBackground";
import Glow from "./components/Glow";
import { Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { siteConfig } from "./config";
import { Toaster } from "sonner";
import Plausible from "./components/Plausible";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import CustomCursor from "./components/CustomCursor";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = siteConfig.url.replace(/\/$/, "");
const shareImage = {
    path: siteConfig.shareImage,
    width: 1200,
    height: 630,
    alt: `${siteConfig.name} Portfolio`,
    type: "image/jpeg",
};

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: siteConfig.title,
    description: siteConfig.description,
    keywords: siteConfig.keywords,
    alternates: {
        canonical: siteUrl,
    },
    openGraph: {
        title: siteConfig.title,
        description: siteConfig.description,
        url: siteUrl,
        type: "website",
        siteName: siteConfig.name,
        locale: "en_US",
        images: [
            {
                url: shareImage.path,
                secureUrl: shareImage.path,
                width: shareImage.width,
                height: shareImage.height,
                alt: shareImage.alt,
                type: shareImage.type,
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: siteConfig.title,
        description: siteConfig.description,
        images: [shareImage.path],
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const shareImageUrl = `${siteUrl}${shareImage.path}`;

    return (
        <html lang="en" className="dark">
            <head>
                <link
                    rel="icon"
                    type="image/png"
                    href="/favicon-48x48.png"
                    sizes="48x48"
                />
                <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
                <link rel="shortcut icon" href="/favicon.ico" />
                <link
                    rel="apple-touch-icon"
                    sizes="180x180"
                    href="/apple-touch-icon.png"
                />
                <meta
                    name="apple-mobile-web-app-title"
                    content={siteConfig.name}
                />
                <link rel="manifest" href="/site.webmanifest" />
                <link rel="image_src" href={shareImageUrl} />
                <link
                    rel="alternate"
                    type="application/rss+xml"
                    title={`RSS Feed for ${siteConfig.name}'s Blog`}
                    href="/feed.xml"
                />
            </head>
            <body
                className={`${inter.className} antialiased bg-background text-slate-100`}
            >
                <StarsCanvas />
                <Glow />
                <CustomCursor />
                <Toaster />
                <Plausible />
                <div className="max-w-[2325px] mx-auto">{children}</div>
            </body>
            <Analytics />
            <SpeedInsights />
            <GoogleAnalytics
                gaId={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS || ""}
            />
        </html>
    );
}
