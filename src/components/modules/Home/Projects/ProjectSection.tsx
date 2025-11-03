import Container from "@/components/shared/Container";
import ProjectCard from "@/components/shared/ProjectCard/ProjectCard";
import SectionTitle from "@/components/shared/SectionTitle";
import { IProject } from "@/types";

export default async function ProjectSection() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/projects`, {
    cache: "no-store",
  });

  const { data: projects } = await res.json();

  return (
    <section className="py-10 md:py-20">
      <Container>
        <div>
          <div className="text-center">
            <SectionTitle title="Project" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 ">
            {projects.slice(0, 3).map((project: IProject) => (
              <ProjectCard project={project} key={project._id} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
