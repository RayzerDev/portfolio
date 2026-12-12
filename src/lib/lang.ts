import {cookies, headers} from "next/headers";

export type Lang = "fr" | "en";

/**
 * What it does
 * Picks the visitor's language: saved choice first, then the browser language, then French.
 *
 * Output
 * "fr" or "en".
 */
export async function getRequestLang(): Promise<Lang> {
    const saved = (await cookies()).get("lang")?.value;
    if (saved === "fr" || saved === "en") return saved;

    const accepted = (await headers()).get("accept-language");
    if (!accepted) return "fr";
    return accepted.toLowerCase().startsWith("fr") ? "fr" : "en";
}
