import { projects } from "../data/projects";
import type { Project } from "../data/projects";

// Pretends to be a slow network: waits `ms` milliseconds.
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Mock API: returns your local project data as if it came from a server.
export async function getProjects(): Promise<Project[]> {
  await wait(400);
  return projects;
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Mock API: pretends to send the contact form.
export async function sendContactMessage(values: ContactFormValues): Promise<void> {
  await wait(800);
  console.log("Message sent:", values);
}