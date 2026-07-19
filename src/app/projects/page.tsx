import type { Metadata } from "next";
import ProjectsPageClient from "@/components/ProjectsPageClient";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected portfolio projects — web applications and design work.",
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
