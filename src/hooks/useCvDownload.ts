import {useState} from "react";
import {useLanguage} from "@/context/LanguageContext";

export type CvFormat = "design" | "ats";

/*
 * Parameters
 *   none (reads the current language from the context).
 * What it does
 *   Generates the CV PDF in the current language and opens it in a new tab.
 *   The tab is opened synchronously on click so popup blockers allow it.
 * Output
 *   { loading, download }: the format being generated (or null) and the click handler.
 */
export function useCvDownload() {
    const {lang} = useLanguage();
    const [loading, setLoading] = useState<CvFormat | null>(null);

    const download = async (format: CvFormat) => {
        const newWindow = window.open('', '_blank');

        if (!newWindow) {
            window.alert('Unable to open the CV in a new tab. Please allow popups for this site in your browser settings and try again.');
            return;
        }

        setLoading(format);
        try {
            const res = await fetch(`/api/cv?lang=${lang}${format === "ats" ? "&format=ats" : ""}`);

            if (!res.ok) {
                window.alert(`Failed to load the CV (Status: ${res.status}). Please try again later.`);
                newWindow.close();
                return;
            }

            const blob = await res.blob();
            const url = URL.createObjectURL(blob);
            newWindow.location.href = url;
            setTimeout(() => URL.revokeObjectURL(url), 15000);
        } catch (error) {
            console.error('CV download error:', error);
            window.alert('An error occurred while loading the CV. Please try again later.');
            newWindow.close();
        } finally {
            setLoading(null);
        }
    };

    return {loading, download};
}
