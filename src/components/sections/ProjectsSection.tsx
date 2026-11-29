"use client";

import Image from "next/image";
import {Skeleton} from "@/components/ui/skeleton";
import {Button} from "@/components/ui/button";
import {Github, Globe, Plus} from "lucide-react";
import {useEffect, useMemo, useState} from "react";
import {useTranslation} from "@/hooks/useTranslation";
import {ProjectModal} from "@/components/ProjectModal";
import {Section} from "@/components/Section";

const PAGE_SIZE = 6;
const DEFAULT_IMAGE = "/images/projects/default.jpg";

function formatDate(date: string | undefined, lang: string): string {
    if (!date) return '';
    const [month, year] = date.split('/');
    if (!month || !year) return date;
    const monthsFr = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
    const monthsEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const arr = lang === 'en' ? monthsEn : monthsFr;
    return `${arr[parseInt(month, 10) - 1] ?? month} ${year}`;
}

// "MM/YYYY" → sortable number, newest first
function dateKey(date?: string): number {
    const [m, y] = (date || '').split('/').map(Number);
    return (y || 0) * 12 + (m || 0);
}

/*
 * Parameters
 *   projet: the project; position: "top" to anchor portrait photos to the top.
 * What it does
 *   Shows the project image, or a typographic cover when the project only has the default image.
 * Output
 *   A 16:9 cover.
 */
function ProjectCover({projet}: { projet: any }) {
    const [loaded, setLoaded] = useState(false);

    if (!projet.imagePreview || projet.imagePreview === DEFAULT_IMAGE) {
        return (
            <div className="relative w-full aspect-video bg-accent flex items-end p-4 overflow-hidden">
                <span aria-hidden
                      className="text-2xl font-semibold leading-tight tracking-[-0.02em] text-accent-foreground/80 line-clamp-2">
                    {projet.nom}
                </span>
            </div>
        );
    }

    return (
        <div className="relative w-full aspect-video overflow-hidden bg-muted">
            {!loaded && <Skeleton className="absolute inset-0 w-full h-full rounded-none"/>}
            <Image
                src={projet.imagePreview}
                alt=""
                width={600}
                height={340}
                className={`w-full h-full object-cover ${projet.imagePosition === "top" ? "object-top" : ""} transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
                onLoad={() => setLoaded(true)}
            />
        </div>
    );
}

function ProjectCardSkeleton() {
    return (
        <div className="rounded-md border border-border bg-card overflow-hidden">
            <Skeleton className="w-full aspect-video rounded-none"/>
            <div className="p-5 flex flex-col gap-3">
                <Skeleton className="h-5 w-3/4"/>
                <Skeleton className="h-4 w-full"/>
                <Skeleton className="h-4 w-2/3"/>
            </div>
        </div>
    );
}

/*
 * Parameters
 *   projet: the project; showCategory: display the category (only useful when several are listed).
 * What it does
 *   Renders a project card. The whole card opens the detail modal; the GitHub or website link
 *   stays independently clickable above it.
 * Output
 *   A project card.
 */
function ProjectCard({projet, lang, t, onSelect, showCategory}: {
    projet: any;
    lang: string;
    t: (k: string) => string;
    onSelect: (id: string) => void;
    showCategory: boolean;
}) {
    const link = projet.githubLink
        ? {href: projet.githubLink, Icon: Github, label: "GitHub"}
        : projet.websiteLink
            ? {href: projet.websiteLink, Icon: Globe, label: t("projectDetail.website")}
            : null;

    return (
        <article
            className="group relative rounded-md border border-border bg-card overflow-hidden flex flex-col transition-colors hover:border-primary/60">
            <ProjectCover projet={projet}/>
            <div className="p-4 flex flex-col gap-1.5 flex-1">
                <p className="text-xs text-muted-foreground">
                    {[showCategory ? projet.category : null, formatDate(projet.date, lang)].filter(Boolean).join(", ")}
                </p>
                <h3 className="font-semibold text-secondary leading-snug">
                    {/* Stretched button: makes the whole card clickable while keeping valid markup */}
                    <button onClick={() => onSelect(projet.id)}
                            className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
                        {projet.nom}
                    </button>
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">{projet.shortDescription}</p>
                {(projet.skills || []).length > 0 && (
                    <p className="mt-auto pt-2 text-xs text-muted-foreground">
                        {(projet.skills || []).map((s: any) => s.nom).join(", ")}
                    </p>
                )}
            </div>
            {link && (
                <div className="px-4 pb-4">
                    <a href={link.href} target="_blank" rel="noopener noreferrer"
                       className="relative z-10 inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary">
                        <link.Icon className="w-4 h-4"/>
                        {link.label}
                    </a>
                </div>
            )}
        </article>
    );
}

/*
 * Parameters
 *   none (reads the current language from the context).
 * What it does
 *   Lists all projects newest first, filterable by category, six at a time with a "show more" button.
 * Output
 *   The projects section and its detail modal.
 */
export function ProjectsSection() {
    const {t, lang} = useTranslation();
    const [groupedProjects, setGroupedProjects] = useState<Record<string, any[]>>({});
    const [loading, setLoading] = useState(true);
    const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
    const [category, setCategory] = useState<string | null>(null);
    const [visible, setVisible] = useState(PAGE_SIZE);

    useEffect(() => {
        let stale = false;
        setLoading(true);
        fetch(`/api/projects?lang=${lang}`)
            .then(r => r.json())
            .then(data => {
                if (stale) return;
                setGroupedProjects(data);
                setCategory(null);
                setLoading(false);
            });
        return () => { stale = true; };
    }, [lang]);

    const all = useMemo(
        () => Object.values(groupedProjects).flat().sort((a, b) => dateKey(b.date) - dateKey(a.date)),
        [groupedProjects],
    );
    const filtered = category ? groupedProjects[category] ?? [] : all;
    const filters: [string | null, string, number][] = [
        [null, t("projects.all"), all.length],
        ...Object.entries(groupedProjects).map(([cat, list]) => [cat, cat, list.length] as [string, string, number]),
    ];

    const selectCategory = (cat: string | null) => {
        setCategory(cat);
        setVisible(PAGE_SIZE);
    };

    return (
        <>
            <Section id="projects" title={t("projects.title")}>
                <div className="flex flex-wrap gap-1.5 mb-6" role="group" aria-label={t("projects.title")}>
                    {filters.map(([value, label, count]) => (
                        <button
                            key={label}
                            onClick={() => selectCategory(value)}
                            aria-pressed={category === value}
                            className={`rounded-md border px-3 py-1 text-sm font-medium transition-colors ${
                                category === value
                                    ? "border-secondary bg-secondary text-secondary-foreground"
                                    : "border-border bg-card text-foreground hover:border-primary/60"
                            }`}
                        >
                            {label} <span className="tabular-nums opacity-70">{count}</span>
                        </button>
                    ))}
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {loading
                        ? [1, 2, 3].map(i => <ProjectCardSkeleton key={i}/>)
                        : filtered.slice(0, visible).map(projet => (
                            <ProjectCard key={projet.id} projet={projet} lang={lang} t={t}
                                         onSelect={setSelectedProjectId} showCategory={category === null}/>
                        ))}
                </div>

                {!loading && filtered.length > visible && (
                    <div className="mt-6">
                        <Button variant="outline" onClick={() => setVisible(v => v + PAGE_SIZE)}>
                            <Plus className="w-4 h-4 mr-2"/>
                            {t("projects.showMore")} ({filtered.length - visible})
                        </Button>
                    </div>
                )}
            </Section>

            <ProjectModal
                projectId={selectedProjectId}
                onClose={() => setSelectedProjectId(null)}
                lang={lang}
                t={t}
            />
        </>
    );
}
