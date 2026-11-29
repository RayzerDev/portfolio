"use client";

import Image from 'next/image';
import {useEffect, useState} from 'react';
import {useTranslation} from '@/hooks/useTranslation';
import {Skeleton} from '@/components/ui/skeleton';
import {Row, Section} from "@/components/Section";

/*
 * Parameters
 *   none (reads the current language from the context).
 * What it does
 *   Lists every skill grouped by category, one aligned row per category, without pagination.
 * Output
 *   The skills section.
 */
export function SkillsSection() {
    const {t, lang} = useTranslation();
    const [groupedSkills, setGroupedSkills] = useState<Record<string, any[]>>({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let stale = false;
        setLoading(true);
        fetch(`/api/skills?lang=${lang}`)
            .then(r => r.json())
            .then(data => {
                if (stale) return;
                setGroupedSkills(data);
                setLoading(false);
            });
        return () => { stale = true; };
    }, [lang]);

    return (
        <Section id="skills" title={t("skills.title")}>
            <div className="divide-y divide-border">
                {loading
                    ? [1, 2, 3].map(i => (
                        <Row key={i} label={<Skeleton className="h-4 w-20"/>}>
                            <div className="flex flex-wrap gap-1.5">
                                {[1, 2, 3, 4].map(j => <Skeleton key={j} className="h-7 w-20"/>)}
                            </div>
                        </Row>
                    ))
                    : Object.entries(groupedSkills).map(([category, skills]) => (
                        <Row key={category} label={category}>
                            <ul className="flex flex-wrap gap-1.5">
                                {skills.map((skill: any) => (
                                    <li key={skill.id}
                                        className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2 py-1 text-sm text-foreground">
                                        <Image src={`/${skill.image}`} alt="" width={16} height={16}
                                               className="w-4 h-4 object-contain"/>
                                        {skill.nom}
                                    </li>
                                ))}
                            </ul>
                        </Row>
                    ))}
            </div>
        </Section>
    );
}
