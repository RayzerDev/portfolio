"use client";

import Link from "next/link";
import {CalendarIcon, Github, Globe} from "lucide-react";
import {useState} from "react";
import {useTranslation} from "@/hooks/useTranslation";
import {ImageLightbox, ZoomableImage} from "@/components/ui/ImageLightbox";

function formatDate(date: string | undefined, lang: string): string {
    if (!date) return '';
    const [month, year] = date.split('/');
    if (!month || !year) return date;
    const monthsFr = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
    const monthsEn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const arr = lang === 'en' ? monthsEn : monthsFr;
    return `${arr[parseInt(month, 10) - 1] ?? month} ${year}`;
}

export function ProjectView({project}: { project: any }) {
    const {t, lang} = useTranslation();
    const [lightboxOpen, setLightboxOpen] = useState(false);

    return (
        <>
            <section className="container mx-auto py-12 px-4 md:px-6 lg:px-8">
                <div
                    className="border bg-card text-card-foreground shadow-sm flex flex-col lg:flex-row gap-8 md:gap-12 px-4 md:px-6 pt-5 pb-5 rounded-2xl">
                    <div className="flex flex-col w-full lg:w-1/2">
                        <div className="flex items-start gap-3 mb-5">
                            <h1 className="text-3xl font-bold tracking-tighter text-secondary">{project.nom}</h1>
                            {project.date && (
                                <span
                                    className="flex items-center gap-1 text-xs text-primary-foreground bg-primary rounded-full px-2 py-0.5 whitespace-nowrap my-auto ml-auto">
                                    <CalendarIcon className="w-3.5 h-3.5"/>
                                    {formatDate(project.date, lang)}
                                </span>
                            )}
                        </div>
                        <div className="rounded-xl overflow-hidden shadow-sm border border-border/60">
                            <ZoomableImage
                                src={project.imagePreview}
                                alt={project.nom}
                                width={1280}
                                height={720}
                                className="w-full max-h-[70vh] object-contain"
                                onClick={() => setLightboxOpen(true)}
                            />
                        </div>
                    </div>
                <div className="flex flex-col gap-6 lg:w-1/2">
                    <div className="flex flex-col gap-2">
                        <h2 className="text-xl font-bold text-secondary">{t("projectDetail.description")}</h2>
                        <p className="text-muted-foreground">{project.description}</p>
                    </div>
                    {project.githubLink && (
                        <div className="flex flex-col gap-2">
                            <h2 className="text-xl font-bold text-secondary">{t("projectDetail.githubRepo")}</h2>
                            <Link href={project.githubLink}
                                  className="flex items-center gap-2 text-foreground break-all" prefetch={false}
                                  target="_blank" rel="noopener noreferrer">
                                <Github className="w-5 h-5"/>
                                {project.githubLink}
                            </Link>
                        </div>
                    )}
                    {project.websiteLink && (
                        <div className="flex flex-col gap-2">
                            <h2 className="text-xl font-bold text-secondary">{t("projectDetail.website")}</h2>
                            <a href={project.websiteLink} target="_blank" rel="noopener noreferrer"
                               className="flex items-center gap-2 text-foreground break-all">
                                <Globe className="w-5 h-5"/>
                                {project.websiteLink}
                            </a>
                        </div>
                    )}
                    <div className="flex flex-col gap-2">
                        <h2 className="text-xl font-bold text-secondary">{t("projectDetail.technologies")}</h2>
                        <div className="flex flex-wrap gap-2">
                            {(project.skills || []).map((skill: any) => (
                                <span key={skill.id}
                                      className="inline-flex items-center rounded-full bg-primary px-2 py-1 text-sm font-medium text-primary-foreground mr-1">{skill.nom}</span>
                            ))}
                        </div>
                    </div>
                    <Link href="/#projects" className="mt-4 text-primary hover:underline">
                        {t("projectDetail.backToProjects")}
                    </Link>
                </div>
            </div>
        </section>

        {lightboxOpen && (
            <ImageLightbox
                src={project.imagePreview}
                alt={project.nom}
                onClose={() => setLightboxOpen(false)}
            />
        )}
    </>
    );
}
