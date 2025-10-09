import Container from "@/components/shared/Container";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import photo from "./../../../../assets/images/photo-2.jpg";
import LinearButton from "@/components/shared/LinearButton";
import Link from "next/link";
import SectionSubTitle from "@/components/shared/SectionSubTitle";
import SectionTitle from "@/components/shared/SectionTitle";

export default function About() {
  return (
    <section className="py-10 md:py-20">
      <Container>
        <div className="flex flex-col-reverse md:flex-row gap-6 lg:gap-10">
          <div className="w-full md:w-1/2 min-w-[600px]">
            <Image
              src={photo}
              alt="Developer photo"
              className="w-fit rounded-md "
              loading="lazy"
            />
          </div>
          <div className="w-full">
            <SectionSubTitle title="About me" />

            <SectionTitle
              title="Need a Creative Product? "
              gradientText="I can Help You!"
            />

            <p className="text-gray-700">
              Hi! I’m Md. Najrul Islam, a full-stack web developer who loves
              creating clean, efficient, and user-centered web applications. I
              specialize in JavaScript, TypeScript, React, Next.js, Node.js,
              Express, MongoDB, Mongoose, PostgreSQL, Prisma, and others. I use
              these technologies to turn ideas into reality with care and
              creativity. I enjoy building intuitive user interfaces supported
              by strong backend logic. I constantly look for new tools and
              methods to keep improving. Whether I’m working alone or as part of
              a team, I focus on writing clear code, keeping communication open,
              and delivering projects that are both functional and visually
              appealing.
            </p>
            <div className="flex items-center justify-center gap-5 md:gap-10 mt-10">
              <Link href={"/contact"}>
                <LinearButton title="Hire Me" />
              </Link>
              <Button className="uppercase">Download Resume</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
