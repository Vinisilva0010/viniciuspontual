import type { Metadata } from "next";
import { projectMetadata } from "@/lib/project-seo";
import ProjectPage, { projectPageProps } from "@/components/projects/ProjectPage";
import { projects } from "@/components/projects/projectData";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return projectMetadata("agente-local-auditavel", locale);
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const props = await projectPageProps("agente-local-auditavel", params);
  return <ProjectPage {...props} />;
}
