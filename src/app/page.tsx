import {HomePage} from "@/components/HomePage";
import {getRequestLang} from "@/lib/lang";
import DataSingleton from "@/utils/dataUtils";

export default async function Home() {
    const lang = await getRequestLang();
    const data = DataSingleton.getInstance();
    const [workExperiences, degrees, groupedSkills, groupedProjects, hobbies] = await Promise.all([
        data.getWorkExperiencesData(lang),
        data.getDegreesData(lang),
        data.groupSkillsByCategory(lang),
        data.groupProjectsByCategory(lang),
        data.getHobbiesData(lang),
    ]);

    return (
        <HomePage
            workExperiences={workExperiences}
            degrees={degrees}
            groupedSkills={groupedSkills}
            groupedProjects={groupedProjects}
            hobbies={hobbies}
        />
    );
}
