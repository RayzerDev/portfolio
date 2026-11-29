import {NextRequest, NextResponse} from 'next/server';
import type {DocumentProps} from '@react-pdf/renderer';
import {Font, renderToBuffer} from '@react-pdf/renderer';
import React from 'react';
import DataSingleton from '@/utils/dataUtils';
import CvDocument from '@/components/CvDocument';
import CvAtsDocument from '@/components/CvAtsDocument';

export const dynamic = 'force-dynamic';

// No automatic hyphenation: it split URLs and words ("rayzerdev.ver-cel.app"), which breaks ATS parsing
Font.registerHyphenationCallback(word => [word]);

const CV_CACHE_TTL_MS = 60 * 60 * 1000; // 1h
const cvCache = new Map<string, { buffer: Buffer; ts: number }>();

// Helper pour créer l'élément sans conflit de types
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function createCvElement(props: Record<string, unknown>, ats: boolean): React.ReactElement<DocumentProps> {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return React.createElement((ats ? CvAtsDocument : CvDocument) as any, props) as React.ReactElement<DocumentProps>;
}

// The portrait is the static file public/images/profile.jpg (replace it to change the photo)
async function fetchPortraitBase64(request: NextRequest): Promise<string | null> {
    try {
        const photoUrl = new URL('/images/profile.jpg', request.nextUrl.origin);
        const res = await fetch(photoUrl.toString(), {
            headers: {
                Accept: 'image/*',
            },
        });
        if (!res.ok) return null;
        const buf = await res.arrayBuffer();
        const base64 = Buffer.from(buf).toString('base64');
        const mime = res.headers.get('content-type') || 'image/jpeg';
        return `data:${mime};base64,${base64}`;
    } catch {
        return null;
    }
}

function cvFilename(lang: string, ats: boolean) {
    return `cv-louis-karamucki-${lang}${ats ? '-ats' : ''}.pdf`;
}

export async function GET(request: NextRequest) {
    const {searchParams} = new URL(request.url);
    const lang = (searchParams.get('lang') === 'en' ? 'en' : 'fr') as 'fr' | 'en';
    const customTitle = searchParams.get('title') ?? undefined;
    const customDescription = searchParams.get('description') ?? undefined;
    // ?format=ats returns the plain single-column CV for applicant tracking systems
    const ats = searchParams.get('format') === 'ats';

    // Serve from cache when no custom params are involved
    const cacheKey = `${lang}-${ats ? 'ats' : 'design'}`;
    if (!customTitle && !customDescription) {
        const entry = cvCache.get(cacheKey);
        if (entry && Date.now() - entry.ts < CV_CACHE_TTL_MS) {
            return new NextResponse(entry.buffer, {
                status: 200,
                headers: {
                    'Content-Type': 'application/pdf',
                    'Content-Disposition': `inline; filename="${cvFilename(lang, ats)}"`,
                    'Cache-Control': 'public, max-age=3600',
                    'X-Cache': 'HIT',
                },
            });
        }
    }

    const dataService = DataSingleton.getInstance();

    const [workExperiences, degrees, groupedSkills, hobbies, allProjects, portraitSrc] = await Promise.all([
        dataService.getWorkExperiencesData(lang),
        dataService.getDegreesData(lang),
        dataService.groupSkillsByCategory(lang),
        dataService.getHobbiesData(lang),
        dataService.getProjectsData(lang),
        ats ? Promise.resolve(null) : fetchPortraitBase64(request),
    ]);

    const personalCat = lang === 'en' ? 'Personal Project' : 'Projet Personnel';
    const schoolCat = lang === 'en' ? 'School Project' : 'Projet Scolaire';
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const personalProjects = allProjects.filter((p: any) => p.category === personalCat).slice(0, 4);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const schoolProjects = allProjects.filter((p: any) => p.category === schoolCat).slice(0, 4);

    const element = createCvElement({
        lang,
        workExperiences,
        degrees,
        groupedSkills,
        hobbies,
        personalProjects,
        schoolProjects,
        // The ATS CV lists the most recent projects of every category
        projects: allProjects.slice(0, 5),
        portraitSrc,
        portfolioUrl: 'rayzerdev.vercel.app',
        customTitle,
        customDescription,
    }, ats);

    const buffer = await renderToBuffer(element);

    // Populate cache for standard (no custom params) requests
    if (!customTitle && !customDescription) {
        cvCache.set(cacheKey, {buffer, ts: Date.now()});
    }

    const filename = cvFilename(lang, ats);

    const isCustom = !!(customTitle || customDescription);

    return new NextResponse(buffer, {
        status: 200,
        headers: {
            'Content-Type': 'application/pdf',
            'Content-Disposition': `inline; filename="${filename}"`,
            'Cache-Control': isCustom ? 'private, no-store' : 'public, max-age=3600',
            'X-Cache': 'MISS',
        },
    });
}
