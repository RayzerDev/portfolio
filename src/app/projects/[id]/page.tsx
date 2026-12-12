import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {ProjectView} from "@/components/ProjectView";
import {getRequestLang} from "@/lib/lang";
import DataSingleton from "@/utils/dataUtils";

type Props = { params: Promise<{ id: string }> };

async function getProject(params: Props["params"]) {
    const {id} = await params;
    const projects = await DataSingleton.getInstance().getProjectsData(await getRequestLang());
    return projects.find(project => project.id === id) ?? notFound();
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
    const project = await getProject(params);
    const title = `${project.nom} · Louis Karamucki`;
    const images = [{url: project.imagePreview, alt: project.nom}];
    return {
        title,
        description: project.shortDescription,
        openGraph: {type: "website", siteName: "Louis Karamucki", title, description: project.shortDescription, images},
        twitter: {card: "summary_large_image", images},
    };
}

export default async function ProjectPage({params}: Props) {
    return <ProjectView project={await getProject(params)}/>;
}
