"use client";

import {useTranslation} from "@/hooks/useTranslation";
import {Row, Section} from "@/components/Section";

/*
 * Parameters
 *   none (reads the current language from the context).
 * What it does
 *   Lists the spoken languages as aligned rows: name on the left, level and context on the right.
 * Output
 *   The languages section.
 */
export function LanguagesSection() {
    const {t, lang} = useTranslation();
    const fr = lang === "fr";

    const languages = [
        {
            id: "fr",
            name: fr ? "Français" : "French",
            level: fr ? "Langue maternelle" : "Native speaker",
            description: fr
                ? "Maîtrise complète de la communication écrite et orale."
                : "Full proficiency in written and spoken communication.",
        },
        {
            id: "en",
            name: fr ? "Anglais" : "English",
            level: "TOEIC 710 · B2",
            description: fr
                ? "Capacité à évoluer dans un environnement professionnel international et technique."
                : "Able to collaborate in an international technical and professional workplace.",
        },
    ];

    return (
        <Section id="languages" title={t("languages.title")}>
            <div className="divide-y divide-border">
                {languages.map(({id, name, level, description}) => (
                    <Row key={id} label={<span className="font-medium text-secondary">{name}</span>}>
                        <p className="text-sm font-medium text-secondary">{level}</p>
                        <p className="mt-0.5 text-sm text-muted-foreground leading-relaxed">{description}</p>
                    </Row>
                ))}
            </div>
        </Section>
    );
}
