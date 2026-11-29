import React from 'react';
import {Document, Link, Page, StyleSheet, Text, View} from '@react-pdf/renderer';
import type {Degree, GroupedSkills, Hobby, Project, WorkExperience} from '@/components/CvDocument';

export interface CvAtsDocumentProps {
    lang: 'fr' | 'en';
    workExperiences: WorkExperience[];
    degrees: Degree[];
    groupedSkills: GroupedSkills;
    hobbies: Hobby[];
    projects: Project[];
    portfolioUrl?: string;
    customTitle?: string;
    customDescription?: string;
}

// Plain single-column layout: no sidebar, photo, icons, tables or letter-spacing,
// so applicant tracking systems read the text in order.
const s = StyleSheet.create({
    page: {paddingVertical: 28, paddingHorizontal: 40, fontFamily: 'Helvetica', fontSize: 9.5, color: '#111111', lineHeight: 1.3},
    name: {fontSize: 20, fontFamily: 'Helvetica-Bold', lineHeight: 1.2},
    title: {fontSize: 12, fontFamily: 'Helvetica-Bold', lineHeight: 1.2, marginTop: 2},
    contact: {fontSize: 9, marginTop: 4, color: '#333333'},
    link: {color: '#333333', textDecoration: 'none'},
    section: {marginTop: 10},
    sectionTitle: {
        fontSize: 11, fontFamily: 'Helvetica-Bold', textTransform: 'uppercase',
        borderBottomWidth: 1, borderBottomColor: '#111111', paddingBottom: 2, marginBottom: 5,
    },
    entry: {marginBottom: 4},
    entryHead: {flexDirection: 'row', justifyContent: 'space-between'},
    entryTitle: {fontFamily: 'Helvetica-Bold', flex: 1, paddingRight: 8},
    entrySub: {color: '#333333'},
    bold: {fontFamily: 'Helvetica-Bold'},
});

// "09/26" and "09/2026" both become "09/2026"
function fmtDate(d: string, present: string) {
    if (!d) return present;
    const [m, y] = d.split('/');
    if (!m || !y) return d;
    return `${m.padStart(2, '0')}/${y.length === 2 ? `20${y}` : y}`;
}

/*
 * Parameters
 *   props: CV data already translated for `lang`, plus optional title and summary overrides.
 * What it does
 *   Renders an ATS-friendly CV: one column, standard section headings, plain text in reading order.
 * Output
 *   A react-pdf Document.
 */
const CvAtsDocument: React.FC<CvAtsDocumentProps> = ({
                                                         lang, workExperiences, degrees, groupedSkills, hobbies,
                                                         projects, portfolioUrl, customTitle, customDescription,
                                                     }) => {
    const L = lang === 'fr' ? {
        job: 'Développeur logiciel',
        summary: "Étudiant ingénieur en informatique à l'IMT Nord Europe, en alternance chez Lenrek Informatique comme développeur logiciel, et fondateur de LK Booth, entreprise de location de photobooth.",
        profile: 'Profil', exp: 'Expérience professionnelle', edu: 'Formation', skills: 'Compétences',
        proj: 'Projets', hobbies: "Centres d'intérêt", present: "Aujourd'hui", tech: 'Technologies', colon: ' : ',
    } : {
        job: 'Software Developer',
        summary: 'Engineering student in computer science at IMT Nord Europe, working as a software developer on a work-study at Lenrek Informatique, and founder of LK Booth, a photo booth rental business.',
        profile: 'Summary', exp: 'Work Experience', edu: 'Education', skills: 'Skills',
        proj: 'Projects', hobbies: 'Interests', present: 'Present', tech: 'Technologies', colon: ': ',
    };
    const site = portfolioUrl || 'rayzerdev.vercel.app';
    const title = customTitle || L.job;

    return (
        <Document
            title={`CV - Louis Karamucki - ${title}`}
            author="Louis Karamucki"
            subject={title}
            keywords={Object.values(groupedSkills).flat().map(sk => sk.nom).join(', ')}
            language={lang}
        >
            <Page size="A4" style={s.page}>
                <Text style={s.name}>Louis Karamucki</Text>
                <Text style={s.title}>{title}</Text>
                <Text style={s.contact}>
                    Nord-Pas-de-Calais, France | louis.karamucki@outlook.fr |{' '}
                    <Link style={s.link} src="https://www.linkedin.com/in/louiskrmk/">linkedin.com/in/louiskrmk</Link> |{' '}
                    <Link style={s.link} src="https://github.com/RayzerDev">github.com/RayzerDev</Link> |{' '}
                    <Link style={s.link} src={`https://${site}`}>{site}</Link>
                </Text>

                <View style={s.section}>
                    <Text style={s.sectionTitle}>{L.profile}</Text>
                    <Text>{customDescription || L.summary}</Text>
                </View>

                <View style={s.section}>
                    <Text style={s.sectionTitle}>{L.exp}</Text>
                    {workExperiences.map(e => (
                        <View key={e.id} style={s.entry} wrap={false}>
                            <View style={s.entryHead}>
                                <Text style={s.entryTitle}>{e.nom} - {e.entreprise}</Text>
                                <Text>{fmtDate(e.debut, L.present)} - {fmtDate(e.fin, L.present)}</Text>
                            </View>
                            <Text style={s.entrySub}>{e.type} | {e.ville}</Text>
                        </View>
                    ))}
                </View>

                <View style={s.section}>
                    <Text style={s.sectionTitle}>{L.edu}</Text>
                    {degrees.map(d => (
                        <View key={d.id} style={s.entry} wrap={false}>
                            <View style={s.entryHead}>
                                <Text style={s.entryTitle}>{d.nom} - {d.ecole}</Text>
                                <Text>{fmtDate(d.debut, L.present)} - {fmtDate(d.fin, L.present)}</Text>
                            </View>
                            <Text style={s.entrySub}>{d.ville}</Text>
                        </View>
                    ))}
                </View>

                <View style={s.section}>
                    <Text style={s.sectionTitle}>{L.skills}</Text>
                    {Object.entries(groupedSkills).map(([cat, items]) => (
                        <Text key={cat}>
                            <Text style={s.bold}>{cat}{L.colon}</Text>
                            {items.map(sk => sk.nom).join(', ')}
                        </Text>
                    ))}
                </View>

                <View style={s.section}>
                    <Text style={s.sectionTitle}>{L.proj}</Text>
                    {projects.map(p => (
                        <View key={p.id} style={s.entry} wrap={false}>
                            <View style={s.entryHead}>
                                <Text style={s.entryTitle}>{p.nom} ({p.category})</Text>
                                {p.date && <Text>{fmtDate(p.date, L.present)}</Text>}
                            </View>
                            <Text>{p.shortDescription}</Text>
                            {p.skills && p.skills.length > 0 && (
                                <Text style={s.entrySub}>{L.tech}{L.colon}{p.skills.map(sk => sk.nom).join(', ')}</Text>
                            )}
                        </View>
                    ))}
                </View>

                <View style={s.section} wrap={false}>
                    <Text style={s.sectionTitle}>{L.hobbies}</Text>
                    <Text>{hobbies.map(h => h.nom).join(', ')}</Text>
                </View>
            </Page>
        </Document>
    );
};

export default CvAtsDocument;
