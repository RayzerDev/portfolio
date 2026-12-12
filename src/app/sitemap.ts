import type {MetadataRoute} from "next";
import {SITE_URL} from "@/lib/site";
import DataSingleton from "@/utils/dataUtils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const projects = await DataSingleton.getInstance().getProjectsData();
    return [
        {url: SITE_URL},
        ...projects.map(project => ({url: `${SITE_URL}/projects/${project.id}`})),
    ];
}
