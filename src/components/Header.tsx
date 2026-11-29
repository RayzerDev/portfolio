"use client";

import Link from "next/link";
import {Github, LinkedinIcon} from "lucide-react";
import {useEffect, useState} from "react";
import {usePathname} from "next/navigation";
import {ModeToggle} from "@/components/ui/darkmodetoggle";
import {LanguageSwitcher} from "@/components/ui/LanguageSwitcher";
import {useTranslation} from "@/hooks/useTranslation";

const NAV_ITEMS = [
    {id: "journey", tKey: "nav.journey"},
    {id: "skills", tKey: "nav.skills"},
    {id: "projects", tKey: "nav.projects"},
    {id: "contact", tKey: "nav.contact"},
] as const;

/*
 * Parameters
 *   pathname: current route.
 * What it does
 *   Tracks which one-page section is under the header while scrolling
 *   (none while the hero is in view). Project detail pages map to "projects".
 * Output
 *   The index of the active nav item, or -1.
 */
function useActiveSection(pathname: string): number {
    const [active, setActive] = useState(-1);

    useEffect(() => {
        if (pathname !== "/") return;
        const onScroll = () => {
            // At the very bottom, the last section is active even if it is short
            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
                setActive(NAV_ITEMS.length - 1);
                return;
            }
            let current = -1;
            NAV_ITEMS.forEach(({id}, i) => {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = i;
            });
            setActive(current);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, {passive: true});
        return () => window.removeEventListener("scroll", onScroll);
    }, [pathname]);

    if (pathname === "/") return active;
    return pathname.startsWith("/projects") ? NAV_ITEMS.findIndex(i => i.id === "projects") : -1;
}

const iconLink = "flex items-center justify-center w-8 h-8 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors";

export function Header() {
    const {t} = useTranslation();
    const pathname = usePathname();
    const activeIndex = useActiveSection(pathname);

    const nav = (className: string) => (
        <nav className={className} aria-label="Navigation">
            {NAV_ITEMS.map((item, i) => (
                <Link
                    key={item.id}
                    href={`/#${item.id}`}
                    prefetch={false}
                    aria-current={i === activeIndex ? "location" : undefined}
                    className={`relative py-1 text-sm transition-colors ${
                        i === activeIndex
                            ? "text-secondary font-medium md:after:absolute md:after:inset-x-0 md:after:-bottom-[13px] md:after:h-px md:after:bg-secondary"
                            : "text-muted-foreground hover:text-foreground"
                    }`}
                >
                    {t(item.tKey)}
                </Link>
            ))}
        </nav>
    );

    return (
        <header className="fixed inset-x-0 top-0 z-[10000] border-b border-border bg-background/90 backdrop-blur">
            <div className="container mx-auto max-w-5xl px-4 md:px-6 h-14 flex items-center justify-between gap-4">
                <Link href="/#home" prefetch={false} className="font-semibold tracking-tight text-secondary whitespace-nowrap">
                    Louis Karamucki
                </Link>
                {nav("hidden md:flex items-center gap-6")}
                <div className="flex items-center gap-1">
                    <Link href="https://github.com/RayzerDev" target="_blank" prefetch={false} aria-label="GitHub"
                          className={`hidden sm:flex ${iconLink}`}>
                        <Github size={16}/>
                    </Link>
                    <Link href="https://www.linkedin.com/in/louiskrmk/" target="_blank" prefetch={false} aria-label="LinkedIn"
                          className={`hidden sm:flex ${iconLink}`}>
                        <LinkedinIcon size={16}/>
                    </Link>
                    <LanguageSwitcher/>
                    <ModeToggle/>
                </div>
            </div>
            {/* Mobile: section links on a second row */}
            <div className="md:hidden border-t border-border">
                {nav("container mx-auto px-4 h-10 flex items-center justify-between")}
            </div>
        </header>
    );
}
