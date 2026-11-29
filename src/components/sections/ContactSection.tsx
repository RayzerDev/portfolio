"use client";

import {useState} from "react";
import {FileText, Loader2} from "lucide-react";
import {useTranslation} from "@/hooks/useTranslation";
import {useCvDownload} from "@/hooks/useCvDownload";
import {Row, Section} from "@/components/Section";
import {Button} from "@/components/ui/button";

const CONTACT_LINKS = [
    {labelKey: "contact.emailLabel", value: "louis.karamucki@outlook.fr", href: "mailto:louis.karamucki@outlook.fr"},
    {labelKey: "contact.linkedinLabel", value: "linkedin.com/in/louiskrmk", href: "https://www.linkedin.com/in/louiskrmk/"},
    {labelKey: "contact.githubLabel", value: "github.com/RayzerDev", href: "https://github.com/RayzerDev"},
    {labelKey: "contact.locationLabel", value: "Nord-Pas-de-Calais, France", href: null},
];

/*
 * Parameters
 *   none (reads the current language from the context).
 * What it does
 *   Lists the contact details as aligned rows and offers both CV formats.
 * Output
 *   The contact section.
 */
export function ContactSection() {
    const {t} = useTranslation();
    const {loading, download} = useCvDownload();
    const [withPhoto, setWithPhoto] = useState(true);

    return (
        <Section id="contact" title={t("contact.title")} subtitle={t("contact.subtitle")}>
            <div className="divide-y divide-border">
                {CONTACT_LINKS.map(({labelKey, value, href}) => (
                    <Row key={labelKey} label={t(labelKey)}>
                        {href ? (
                            <a href={href}
                               target={href.startsWith("mailto") ? undefined : "_blank"}
                               rel="noopener noreferrer"
                               className="font-medium text-secondary underline decoration-border underline-offset-4 hover:decoration-primary break-all">
                                {value}
                            </a>
                        ) : (
                            <span className="font-medium text-secondary">{value}</span>
                        )}
                    </Row>
                ))}
                <Row label={t("contact.cvLabel")}>
                    <p className="text-sm text-muted-foreground">{t("contact.cvSubtitle")}</p>
                    <div className="mt-3 flex flex-wrap gap-3">
                        <Button onClick={() => download("design", withPhoto)} disabled={loading !== null}>
                            {loading === "design"
                                ? <Loader2 className="h-4 w-4 mr-2 animate-spin"/>
                                : <FileText className="h-4 w-4 mr-2"/>}
                            {loading === "design" ? t("contact.cvGenerating") : t("contact.cvButton")}
                        </Button>
                        <Button variant="outline" onClick={() => download("ats")} disabled={loading !== null}
                                title={t("contact.cvAtsHint")}>
                            {loading === "ats"
                                ? <Loader2 className="h-4 w-4 mr-2 animate-spin"/>
                                : <FileText className="h-4 w-4 mr-2"/>}
                            {loading === "ats" ? t("contact.cvGenerating") : t("contact.cvAtsButton")}
                        </Button>
                    </div>
                    <label className="mt-3 flex w-fit items-center gap-2 text-sm text-muted-foreground">
                        <input type="checkbox" checked={withPhoto} onChange={e => setWithPhoto(e.target.checked)}
                               className="h-4 w-4 accent-primary"/>
                        {t("contact.cvWithPhoto")}
                    </label>
                </Row>
            </div>
        </Section>
    );
}
