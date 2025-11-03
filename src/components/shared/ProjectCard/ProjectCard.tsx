import { IProject } from "@/types";

export default function ProjectCard({ project }: { project: IProject }) {
  return (
    <div>
      <h1>{project.title}</h1>
    </div>
  );
}
