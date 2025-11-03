import Container from "@/components/shared/Container";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import photo from "./../../../../assets/images/photo-2.jpg";
import LinearButton from "@/components/shared/LinearButton";
import Link from "next/link";
import SectionSubTitle from "@/components/shared/SectionSubTitle";
import SectionTitle from "@/components/shared/SectionTitle";
import { BadgeCheck, CircleCheckBig, Users } from "lucide-react";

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
              title="Got an Idea? "
              gradientText="Let’s Build It Together!"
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
            <div className="flex items-center justify-center gap-5 md:gap-10 my-10">
              <Link href={"/contact"}>
                <LinearButton title="Hire Me" />
              </Link>
              <Button className="uppercase">Download Resume</Button>
            </div>

            <div className="flex gap-6 items-center justify-around">
              <div className="bg-gray-200 rounded-md flex items-center justify-between p-4 gap-4 hover:-translate-y-2 transition duration-300">
                <BadgeCheck
                  size={48}
                  className="text-white rounded-full bg-primary/50 p-2"
                />
                <div className="flex flex-col items-center">
                  <h3 className="text-primary font-bold text-2xl">2+</h3>
                  <strong className="font-semibold text-sm">
                    Years of Experience
                  </strong>
                </div>
              </div>
              <div className="bg-gray-200 rounded-md flex items-center justify-between p-4 gap-4 hover:-translate-y-2 transition duration-300">
                <CircleCheckBig
                  size={48}
                  className="text-white rounded-full bg-primary/50 p-2"
                />
                <div className="flex flex-col items-center">
                  <h3 className="text-primary font-bold text-2xl">25+</h3>
                  <strong className="font-semibold text-sm">
                    Completed Projects
                  </strong>
                </div>
              </div>
              <div className="bg-gray-200 rounded-md flex items-center justify-between p-4 gap-4 hover:-translate-y-2 transition duration-300">
                <Users
                  size={48}
                  className="text-white rounded-full bg-primary/50 p-2"
                />
                <div className="flex flex-col items-center">
                  <h3 className="text-primary font-bold text-2xl">15+</h3>
                  <strong className="font-semibold text-sm">
                    Happy clients
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
