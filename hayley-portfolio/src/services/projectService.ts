import type { Project } from "../data/projects";

export async function getProjects(): Promise<Project[]> {
    const { projects } = await import("../data/projects");

    return projects;
}