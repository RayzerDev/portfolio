import React from "react";

/*
 * Parameters
 *   id: anchor used by the header navigation (optional).
 *   title: section title, shown in the left column.
 *   subtitle: optional short line under the title.
 *   children: section content, shown in the right column.
 * What it does
 *   Lays out every section on the same two-column grid, separated by a hairline,
 *   so titles and content line up down the whole page.
 * Output
 *   A section element.
 */
export function Section({id, title, subtitle, children}: {
    id?: string;
    title: string;
    subtitle?: string;
    children: React.ReactNode;
}) {
    return (
        <section id={id} className="scroll-mt-24 md:scroll-mt-14 border-t border-border py-12 md:py-16">
            <div className="grid gap-6 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10">
                <div className="md:sticky md:top-24 md:self-start">
                    <h2 className="text-lg font-semibold tracking-tight text-secondary">{title}</h2>
                    {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
                </div>
                <div className="min-w-0">{children}</div>
            </div>
        </section>
    );
}

/*
 * Parameters
 *   label: left label of the row; children: row content.
 * What it does
 *   One labelled row inside a section, used for skills, hobbies and contact details.
 * Output
 *   A grid row.
 */
export function Row({label, children}: { label: React.ReactNode; children: React.ReactNode }) {
    return (
        <div className="grid gap-1.5 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6 first:pt-0">
            <div className="text-sm text-muted-foreground">{label}</div>
            <div className="min-w-0">{children}</div>
        </div>
    );
}
