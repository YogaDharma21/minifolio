import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import EducationTimeline from "./EducationTimeline";
import ExperienceTimeline from "./ExperienceTimeline";
export default function Experience() {
    return (
        <section id="projects" className="max-w-4xl mx-auto px-5 py-10">
            <h2 className="text-3xl font-bold mb-8 border-l-4 border-accent pl-4">
                Experience
            </h2>
            <Tabs defaultValue="account">
                <TabsList className="rounded-xl w-full">
                    <TabsTrigger
                        value="account"
                        className="data-[state=active]:bg-accent data-[state=active]:dark:text-black data-[state=active]:text-black py-2"
                    >
                        Experience
                    </TabsTrigger>
                    <TabsTrigger
                        value="password"
                        className="data-[state=active]:bg-accent data-[state=active]:dark:text-black data-[state=active]:text-black py-2"
                    >
                        Education
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="account">
                    <ExperienceTimeline />
                </TabsContent>
                <TabsContent value="password">
                    <EducationTimeline />
                </TabsContent>
            </Tabs>
        </section>
    );
}
