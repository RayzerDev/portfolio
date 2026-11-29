import type {Metadata} from "next";
import {Instrument_Sans} from "next/font/google";
import "./globals.css";
import React from "react";
import {ThemeProvider} from "next-themes";
import {SpeedInsights} from "@vercel/speed-insights/next";
import {LanguageProvider} from "@/context/LanguageContext";
import {Header} from "@/components/Header";

// One sober family for the whole site
const body = Instrument_Sans({subsets: ["latin"], variable: "--font-body"});

export const metadata: Metadata = {
    title: "Louis Karamucki · Développeur logiciel & fondateur de LK Booth",
    description: "Portfolio de Louis Karamucki (RayzerDev) : étudiant ingénieur en informatique à l'IMT Nord Europe en alternance, et fondateur de LK Booth, location de photobooth dans le Nord et le Pas-de-Calais.",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fr" suppressHydrationWarning>
        <body className={`${body.variable} font-sans`} suppressHydrationWarning>
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
        >
            <LanguageProvider>
                <div className="flex flex-col min-h-[100dvh]">
                    <Header/>
                    <main className="pt-24 md:pt-14 flex-1">{children}</main>
                </div>
            </LanguageProvider>
        </ThemeProvider>
        <SpeedInsights/>
        </body>
        </html>
    );
}