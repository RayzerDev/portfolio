"use client";

import React, {useState} from "react";
import {Building, CalendarIcon, FileText, Mail, MapPin, School} from "lucide-react";
import {Button} from "@/components/ui/button";
import {useTranslation} from "@/hooks/useTranslation";
import {SkillsSection} from "@/components/sections/SkillsSection";
import {ProjectsSection} from "@/components/sections/ProjectsSection";
import {LanguagesSection} from "@/components/sections/LanguagesSection";
import {HobbiesSection} from "@/components/sections/HobbiesSection";
import {ContactSection} from "@/components/sections/ContactSection";

// Handles both MM/YY (experiences) and MM/YYYY (projects) formats
function formatDate(dateStr: string, lang: string): string {
    if (!dateStr) return '';
    const [month, year] = dateStr.split('/');
    if (!month || !year) return dateStr;
    const fullYear = year.length === 2 ? `20${year}` : year;
    const monthsFr = ['Jan.', 'Fév.', 'Mar.', 'Avr.', 'Mai', 'Juin', 'Juil.', 'Août', 'Sep.', 'Oct.', 'Nov.', 'Déc.'];
    const monthsEn = ['Jan.', 'Feb.', 'Mar.', 'Apr.', 'May', 'Jun.', 'Jul.', 'Aug.', 'Sep.', 'Oct.', 'Nov.', 'Dec.'];
    const months = lang === 'en' ? monthsEn : monthsFr;
    return `${months[parseInt(month, 10) - 1] ?? month} ${fullYear}`;
}

function isOngoing(dateStr: string): boolean {
    if (!dateStr) return true; // no planned end
    const [month, year] = dateStr.split('/').map(Number);
    if (!month || !year) return false;
    const fullYear = year < 100 ? 2000 + year : year;
    return new Date(fullYear, month - 1) > new Date();
}

interface TimelineEntry {
    id: string;
    nom: string;
    type: string;
    debut: string;
    fin: string;
    subtitle: string;
    location: string;
    description?: string;
}

function TimelineCard({entry, lang, presentLabel}: { entry: TimelineEntry; lang: string; presentLabel: string }) {
    const ongoing = isOngoing(entry.fin);
    const dateRange = `${formatDate(entry.debut, lang)} → ${ongoing ? presentLabel : formatDate(entry.fin, lang)}`;

    return (
        <div className="rounded-xl border border-border/60 bg-card/80 backdrop-blur-sm p-4 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between h-full">
            <div>
                <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-foreground leading-tight">{entry.nom}</h3>
                    {ongoing && (
                        <span
                            className="shrink-0 inline-flex items-center rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 text-xs font-medium">
                            {presentLabel}
                        </span>
                    )}
                </div>
                <p className="text-sm text-muted-foreground mt-1 flex flex-wrap items-center gap-x-3 lg:gap-x-1 gap-y-0.5">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                        <Building className="w-3.5 h-3.5 shrink-0"/>
                        {entry.subtitle}
                    </span>
                    <span className="hidden lg:inline text-border mx-0.5">·</span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                        <MapPin className="w-3.5 h-3.5 shrink-0"/>
                        {entry.location}
                    </span>
                </p>
                {entry.description && (
                    <p className="text-sm md:text-xs text-muted-foreground mt-2.5 leading-relaxed">
                        {entry.description}
                    </p>
                )}
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/60">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <CalendarIcon className="w-3 h-3 shrink-0"/>
                    {dateRange}
                </span>
                <span
                    className="inline-flex items-center rounded-full bg-primary/10 text-primary px-2 py-0.5 text-xs font-medium">
                    {entry.type}
                </span>
            </div>
        </div>
    );
}

function DegreeCard({entry, lang, presentLabel}: { entry: TimelineEntry; lang: string; presentLabel: string }) {
    const ongoing = isOngoing(entry.fin);
    const dateRange = `${formatDate(entry.debut, lang)} → ${ongoing ? presentLabel : formatDate(entry.fin, lang)}`;

    return (
        <div className="rounded-xl border border-border/60 bg-card/80 backdrop-blur-sm p-4 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between h-full">
            <div>
                <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-foreground leading-tight">{entry.nom}</h3>
                    {ongoing && (
                        <span
                            className="shrink-0 inline-flex items-center rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 text-xs font-medium">
                            {presentLabel}
                        </span>
                    )}
                </div>
                <p className="text-sm text-muted-foreground mt-1 flex flex-wrap items-center gap-x-3 lg:gap-x-1 gap-y-0.5">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                        <School className="w-3.5 h-3.5 shrink-0"/>
                        {entry.subtitle}
                    </span>
                    <span className="hidden lg:inline text-border mx-0.5">·</span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                        <MapPin className="w-3.5 h-3.5 shrink-0"/>
                        {entry.location}
                    </span>
                </p>
                {entry.description && (
                    <p className="text-sm md:text-xs text-muted-foreground mt-2.5 leading-relaxed">
                        {entry.description}
                    </p>
                )}
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/60">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <CalendarIcon className="w-3 h-3 shrink-0"/>
                    {dateRange}
                </span>
                <span
                    className="inline-flex items-center rounded-full bg-primary/10 text-primary px-2 py-0.5 text-xs font-medium">
                    {entry.type}
                </span>
            </div>
        </div>
    );
}

function TimelineList({children}: { children: React.ReactNode }) {
    const items = React.Children.toArray(children);
    return (
        <div className="flex flex-col h-full">
            {items.map((child, i) => (
                <div key={i} className="reveal flex gap-3 flex-1">
                    <div className="flex flex-col items-center">
                        <div className="w-3 h-3 rounded-full bg-primary ring-2 ring-background mt-[18px] shrink-0"/>
                        {i < items.length - 1 && (
                            <div className="w-0.5 flex-1 bg-border mt-1"/>
                        )}
                    </div>
                    <div className="flex-1 pb-4 flex flex-col">{child}</div>
                </div>
            ))}
        </div>
    );
}

function ProfilePhoto() {
    const [error, setError] = useState(false);
    if (error) return null;
    return (
        <div className="animate-fade-in-up [animation-delay:120ms] shrink-0 flex justify-center md:justify-end relative">
            <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl scale-110 pointer-events-none"/>
            <img
                src="/api/linkedin-photo"
                alt="Louis Karamucki"
                className="relative w-36 h-36 md:w-48 md:h-48 rounded-full object-cover border-4 border-primary/80 shadow-2xl shadow-primary/30"
                onError={() => setError(true)}
            />
        </div>
    );
}

interface HomePageProps {
    workExperiences: any[];
    degrees: any[];
    groupedSkills: Record<string, any[]>;
    groupedProjects: Record<string, any[]>;
    hobbies: any[];
}

export function HomePage({workExperiences, degrees, groupedSkills, groupedProjects, hobbies}: HomePageProps) {
    const {t, lang} = useTranslation();
    const presentLabel = t("home.present");

    const workEntries: TimelineEntry[] = workExperiences.map(e => ({
        id: e.id,
        nom: e.nom,
        type: e.type,
        debut: e.debut,
        fin: e.fin,
        subtitle: e.entreprise,
        location: e.ville,
        description: e.description,
    }));

    const degreeEntries: TimelineEntry[] = degrees.map(d => ({
        id: d.id,
        nom: d.nom,
        type: d.type,
        debut: d.debut,
        fin: d.fin,
        subtitle: d.ecole,
        location: d.ville,
        description: d.description,
    }));

    return (
        <div className="container mx-auto py-8 px-4 md:px-6 lg:px-8 max-w-7xl">
            {/* ══════════════ SECTION: ACCUEIL / PROFIL ══════════════ */}
            <div id="home" className="scroll-mt-24">
                <section className="mb-16">
                    <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-card/60 backdrop-blur-sm p-6 sm:p-8 md:p-12 flex flex-col md:flex-row md:items-center gap-8 shadow-2xl">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none"/>
                        <div className="flex-1 relative">
                            <h1 className="animate-fade-in-up text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-secondary">
                                Louis Karamucki
                                <span className="animate-grow-x block h-1 mt-3 w-20 bg-primary rounded-full"/>
                            </h1>
                            <p className="animate-fade-in-up [animation-delay:60ms] mt-4 max-w-3xl text-muted-foreground md:text-xl leading-relaxed">
                                {t("home.description")}
                            </p>
                            <p className="animate-fade-in-up [animation-delay:120ms] mt-5 inline-flex items-start gap-2.5 rounded-2xl bg-primary/10 px-4 py-2 text-sm md:text-base font-medium text-foreground">
                                <CalendarIcon className="w-4 h-4 mt-0.5 md:mt-1 shrink-0 text-primary"/>
                                {t("home.internship")}
                            </p>
                            <div className="animate-fade-in-up [animation-delay:180ms] mt-6 flex flex-wrap gap-3">
                                <Button asChild size="lg" className="w-full sm:w-auto rounded-lg px-6 font-semibold">
                                    <a href={`/api/cv?lang=${lang}`} target="_blank" rel="noopener noreferrer">
                                        <FileText className="w-4 h-4 mr-2"/>
                                        {t("contact.cvButton")}
                                    </a>
                                </Button>
                                <Button asChild size="lg" variant="outline" className="w-full sm:w-auto rounded-lg px-6 font-semibold">
                                    <a href="#contact">
                                        <Mail className="w-4 h-4 mr-2"/>
                                        {t("contact.title")}
                                    </a>
                                </Button>
                            </div>
                        </div>
                        <ProfilePhoto/>
                    </div>
                </section>

                {/* ── Expériences & Formations ── */}
                <section className="mb-14">
                    <div className="grid md:grid-cols-2 gap-x-12 gap-y-10 items-stretch">
                        <div className="flex flex-col h-full">
                            <h2 className="text-2xl font-bold tracking-tight text-secondary mb-5">
                                {t("home.workExperiences")}
                            </h2>
                            <TimelineList>
                                {workEntries.map(entry => (
                                    <TimelineCard key={entry.id} entry={entry} lang={lang} presentLabel={presentLabel}/>
                                ))}
                            </TimelineList>
                        </div>
                        <div className="flex flex-col h-full">
                            <h2 className="text-2xl font-bold tracking-tight text-secondary mb-5">
                                {t("home.degrees")}
                            </h2>
                            <TimelineList>
                                {degreeEntries.map(entry => (
                                    <DegreeCard key={entry.id} entry={entry} lang={lang} presentLabel={presentLabel}/>
                                ))}
                            </TimelineList>
                        </div>
                    </div>
                </section>
            </div>

            {/* ── Divider ── */}
            <hr className="border-border/60 my-12"/>

            {/* ══════════════ SECTION: COMPÉTENCES ══════════════ */}
            <SkillsSection groupedSkills={groupedSkills}/>

            {/* ── Divider ── */}
            <hr className="border-border/60 my-12"/>

            {/* ══════════════ SECTION: PROJETS ══════════════ */}
            <ProjectsSection groupedProjects={groupedProjects}/>

            {/* ── Divider ── */}
            <hr className="border-border/60 my-12"/>

            {/* ══════════════ SECTION: LANGUES ══════════════ */}
            <LanguagesSection/>

            {/* ── Divider ── */}
            <hr className="border-border/60 my-12"/>

            {/* ══════════════ SECTION: PASSIONS ══════════════ */}
            <HobbiesSection hobbies={hobbies}/>

            {/* ── Divider ── */}
            <hr className="border-border/60 my-12"/>

            {/* ══════════════ SECTION: CONTACT ══════════════ */}
            <ContactSection/>
        </div>
    );
}
