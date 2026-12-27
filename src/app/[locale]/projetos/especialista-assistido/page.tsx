import type { Metadata } from "next";
import ProjectPage, { projectPageProps } from "@/components/projects/ProjectPage";
import { projects } from "@/components/projects/projectData";

export const metadata: Metadata = {
  title: projects["especialista-assistido"].en.title + " — Vinicius Silva Pontual",
  description: projects["especialista-assistido"].en.tagline,
};

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const props = await projectPageProps("especialista-assistido", params);
  return <ProjectPage {...props} />;
}
