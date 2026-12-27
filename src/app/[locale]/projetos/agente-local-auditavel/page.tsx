import type { Metadata } from "next";
import ProjectPage, { projectPageProps } from "@/components/projects/ProjectPage";
import { projects } from "@/components/projects/projectData";

export const metadata: Metadata = {
  title: projects["agente-local-auditavel"].en.title + " — Vinicius Silva Pontual",
  description: projects["agente-local-auditavel"].en.tagline,
};

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const props = await projectPageProps("agente-local-auditavel", params);
  return <ProjectPage {...props} />;
}
