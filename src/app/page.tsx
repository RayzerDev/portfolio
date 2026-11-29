"use client";

import React, {useEffect, useState} from "react";
import {ArrowDown, FileText, Loader2} from "lucide-react";
import {Skeleton} from "@/components/ui/skeleton";
import {Button} from "@/components/ui/button";
import {useTranslation} from "@/hooks/useTranslation";
import {useCvDownload} from "@/hooks/useCvDownload";
import {Row, Section} from "@/components/Section";
import {SkillsSection} from "@/components/sections/SkillsSection";
import {ProjectsSection} from "@/components/sections/ProjectsSection";
import {ContactSection} from "@/components/sections/ContactSection";
import {LanguagesSection} from "@/components/sections/LanguagesSection";

// "09/26" or "09/2026" → "Sep. 2026"
function formatDate(dateStr: string, lang: string): string {
    if (!dateStr) return '';
    const [month, year] = dateStr.split('/');
    if (!month || !year) return dateStr;
    const fullYear = year.length === 2 ? `20${year}` : year;
    const monthsFr = ['Jan.', 'Fév.', 'Mars', 'Avr.', 'Mai', 'Juin', 'Juil.', 'Août', 'Sep.', 'Oct.', 'Nov.', 'Déc.'];
    const monthsEn = ['Jan.', 'Feb.', 'Mar.', 'Apr.', 'May', 'Jun.', 'Jul.', 'Aug.', 'Sep.', 'Oct.', 'Nov.', 'Dec.'];
    const months = lang === 'en' ? monthsEn : monthsFr;
    return `${months[parseInt(month, 10) - 1] ?? month} ${fullYear}`;
}

// An empty end date means the entry has no planned end
function isOngoing(dateStr: string): boolean {
    if (!dateStr) return true;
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

/*
 * Parameters
 *   entries: experiences or degrees; lang, presentLabel: date formatting.
 * What it does
 *   Renders the journey as a table-like list with fixed columns
 *   (dates | role and organisation | type), so every row lines up.
 * Output
 *   A list of aligned rows.
 */
function Timeline({entries, lang, presentLabel}: { entries: TimelineEntry[]; lang: string; presentLabel: string }) {
    return (
        <ol className="divide-y divide-border border-y border-border">
            {entries.map(entry => {
                const ongoing = isOngoing(entry.fin);
                return (
                    <li key={entry.id}
                        className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[9rem_minmax(0,1fr)_8.5rem]">
                        <p className={`text-sm tabular-nums ${ongoing ? "text-primary font-medium" : "text-muted-foreground"}`}>
                            {formatDate(entry.debut, lang)} – {ongoing ? presentLabel : formatDate(entry.fin, lang)}
                        </p>
                        <div className="min-w-0">
                            <h4 className="font-semibold text-secondary leading-snug">{entry.nom}</h4>
                            <p className="text-sm text-muted-foreground">{entry.subtitle}, {entry.location}</p>
                            {entry.description && (
                                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{entry.description}</p>
                            )}
                        </div>
                        <p className="text-sm text-muted-foreground sm:text-right">{entry.type}</p>
                    </li>
                );
            })}
        </ol>
    );
}

function TimelineSkeleton({count}: { count: number }) {
    return (
        <div className="divide-y divide-border border-y border-border">
            {Array.from({length: count}).map((_, i) => (
                <div key={i} className="grid gap-x-6 py-4 sm:grid-cols-[9rem_minmax(0,1fr)_8.5rem]">
                    <Skeleton className="h-4 w-28"/>
                    <div><Skeleton className="h-5 w-48"/><Skeleton className="h-4 w-40 mt-1.5"/></div>
                </div>
            ))}
        </div>
    );
}

/*
 * Parameters
 *   none.
 * What it does
 *   Opens the page: photo, name, one-line summary, three facts about the current situation,
 *   and the two main actions (download the CV, browse the projects).
 * Output
 *   The hero section.
 */
function Hero() {
    const {t} = useTranslation();
    const {loading, download} = useCvDownload();

    const facts = [
        {label: t("home.now.workLabel"), value: t("home.now.work"), href: null},
        {label: t("home.now.schoolLabel"), value: t("home.now.school"), href: null},
        {label: t("home.now.businessLabel"), value: t("home.now.business"), href: "https://lkbooth.fr/"},
    ];

    return (
        <section id="home" className="py-14 md:py-20">
            <div className="grid gap-8 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src="/images/profile.jpg"
                    alt="Louis Karamucki"
                    className="w-24 h-24 md:w-44 md:h-44 rounded-md object-cover"
                />
                <div className="min-w-0">
                    <h1 className="text-4xl md:text-6xl font-semibold tracking-[-0.03em] text-secondary">
                        Louis Karamucki
                    </h1>
                    <p className="mt-4 max-w-2xl text-lg text-muted-foreground leading-relaxed">
                        {t("home.intro")}
                    </p>

                    <dl className="mt-8 grid border-y border-border sm:grid-cols-3 sm:divide-x divide-border">
                        {facts.map(({label, value, href}) => (
                            <div key={label} className="py-3 sm:px-4 sm:first:pl-0">
                                <dt className="text-sm text-muted-foreground">{label}</dt>
                                <dd className="mt-0.5 text-sm font-medium text-secondary">
                                    {href
                                        ? <a href={href} target="_blank" rel="noopener noreferrer"
                                             className="underline decoration-border underline-offset-4 hover:decoration-primary">{value}</a>
                                        : value}
                                </dd>
                            </div>
                        ))}
                    </dl>

                    <div className="mt-8 flex flex-wrap gap-3">
                        <Button onClick={() => download("design")} disabled={loading !== null}>
                            {loading === "design"
                                ? <Loader2 className="w-4 h-4 mr-2 animate-spin"/>
                                : <FileText className="w-4 h-4 mr-2"/>}
                            {loading === "design" ? t("contact.cvGenerating") : t("home.ctaCv")}
                        </Button>
                        <Button asChild variant="outline">
                            <a href="#projects">
                                <ArrowDown className="w-4 h-4 mr-2"/>
                                {t("home.ctaProjects")}
                            </a>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default function Home() {
    const {t, lang} = useTranslation();
    const [workExperiences, setWorkExperiences] = useState<any[]>([]);
    const [degrees, setDegrees] = useState<any[]>([]);
    const [hobbies, setHobbies] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let stale = false;
        setLoading(true);
        Promise.all([
            fetch(`/api/work-experiences?lang=${lang}`).then(r => r.json()),
            fetch(`/api/degrees?lang=${lang}`).then(r => r.json()),
            fetch(`/api/hobbies?lang=${lang}`).then(r => r.json()),
        ]).then(([experiences, degs, hobs]) => {
            if (stale) return;
            setWorkExperiences(experiences);
            setDegrees(degs);
            setHobbies(hobs);
            setLoading(false);
        });
        return () => { stale = true; };
    }, [lang]);

    const presentLabel = t("home.present");

    const workEntries: TimelineEntry[] = workExperiences.map(e => ({
        id: e.id, nom: e.nom, type: e.type, debut: e.debut, fin: e.fin, subtitle: e.entreprise, location: e.ville,
        description: e.description,
    }));
    const degreeEntries: TimelineEntry[] = degrees.map(d => ({
        id: d.id, nom: d.nom, type: d.type, debut: d.debut, fin: d.fin, subtitle: d.ecole, location: d.ville,
        description: d.description,
    }));

    return (
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
            <Hero/>

            <Section id="journey" title={t("home.journey")}>
                <h3 className="text-sm font-medium text-muted-foreground mb-3">{t("home.workExperiences")}</h3>
                {loading
                    ? <TimelineSkeleton count={4}/>
                    : <Timeline entries={workEntries} lang={lang} presentLabel={presentLabel}/>}
                <h3 className="text-sm font-medium text-muted-foreground mt-10 mb-3">{t("home.degrees")}</h3>
                {loading
                    ? <TimelineSkeleton count={3}/>
                    : <Timeline entries={degreeEntries} lang={lang} presentLabel={presentLabel}/>}
            </Section>

            <SkillsSection/>
            <ProjectsSection/>

            <LanguagesSection/>

            <Section id="hobbies" title={t("home.passions")}>
                <div className="divide-y divide-border">
                    {loading
                        ? [1, 2, 3].map(i => <Row key={i} label={<Skeleton className="h-4 w-20"/>}><Skeleton className="h-4 w-full"/></Row>)
                        : hobbies.map(hobby => (
                            <Row key={hobby.id} label={<span className="font-medium text-secondary">{hobby.nom}</span>}>
                                <p className="text-sm text-muted-foreground leading-relaxed">{hobby.description}</p>
                            </Row>
                        ))}
                </div>
            </Section>

            <ContactSection/>

            <footer className="border-t border-border py-8 text-sm text-muted-foreground">
                © {new Date().getFullYear()} Louis Karamucki
            </footer>
        </div>
    );
}
