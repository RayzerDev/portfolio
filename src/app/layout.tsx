import type {Metadata} from "next";
import {Inter} from "next/font/google";
import "./globals.css";
import React from "react";
import {ThemeProvider} from "next-themes";
import {SpeedInsights} from "@vercel/speed-insights/next";
import {LanguageProvider} from "@/context/LanguageContext";
import {Header} from "@/components/Header";
import {getRequestLang} from "@/lib/lang";
import {SITE_URL} from "@/lib/site";
import fr from "@/data/locales/fr/common.json";
import en from "@/data/locales/en/common.json";

const inter = Inter({subsets: ["latin"]});

export async function generateMetadata(): Promise<Metadata> {
    const {title, description} = (await getRequestLang()) === "en" ? en.meta : fr.meta;
    return {
        metadataBase: new URL(SITE_URL),
        title,
        description,
        // Link previews stay in English: crawlers send no language and the links go to English-speaking recruiters
        openGraph: {
            type: "website",
            siteName: "Louis Karamucki",
            title: en.meta.title,
            description: en.meta.description,
        },
        twitter: {card: "summary_large_image"},
    };
}

export default async function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    const lang = await getRequestLang();
    const skipLabel = (lang === "en" ? en : fr).nav.skip;

    return (
        <html lang={lang} suppressHydrationWarning>
        <body className={inter.className} suppressHydrationWarning>
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
        >
            <LanguageProvider lang={lang}>
                <a href="#main"
                   className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[30000] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
                    {skipLabel}
                </a>
                <div className="flex flex-col min-h-[100dvh]">
                    <Header/>
                    <main id="main" tabIndex={-1} className="pt-24 outline-none">{children}</main>
                </div>
            </LanguageProvider>
        </ThemeProvider>
        <SpeedInsights/>
        </body>
        </html>
    );
}