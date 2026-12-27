import type { Metadata } from "next";
import ProjectPage, { projectPageProps } from "@/components/projects/ProjectPage";
import { projects } from "@/components/projects/projectData";

export const metadata: Metadata = {
  title: projects["duplicata-viva"].en.title + " — Vinicius Silva Pontual",
  description: projects["duplicata-viva"].en.tagline,
};

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const props = await projectPageProps("duplicata-viva", params);
  return <ProjectPage {...props} />;
}
