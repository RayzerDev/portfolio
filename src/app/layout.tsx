import type {Metadata} from "next";
import {Inter} from "next/font/google";
import "./globals.css";
import React from "react";
import {ThemeProvider} from "next-themes";
import {SpeedInsights} from "@vercel/speed-insights/next";
import {LanguageProvider} from "@/context/LanguageContext";
import {Header} from "@/components/Header";
import {getRequestLang} from "@/lib/lang";
import fr from "@/data/locales/fr/common.json";
import en from "@/data/locales/en/common.json";

const inter = Inter({subsets: ["latin"]});

export async function generateMetadata(): Promise<Metadata> {
    const {title, description} = (await getRequestLang()) === "en" ? en.meta : fr.meta;
    return {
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

    return (
        <html lang={lang} suppressHydrationWarning>
        <body className={inter.className} suppressHydrationWarning>
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
        >
            <LanguageProvider lang={lang}>
                <div className="flex flex-col min-h-[100dvh]">
                    <Header/>
                    <main className="pt-24">{children}</main>
                </div>
            </LanguageProvider>
        </ThemeProvider>
        <SpeedInsights/>
        </body>
        </html>
    );
}