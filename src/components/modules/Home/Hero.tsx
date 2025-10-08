import Container from "@/components/shared/Container";
import Image from "next/image";
import heroImage from "./../../../assets/images/najrul-photo-1.png";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function Hero() {
  return (
    <section className="min-h-screen relative bg-linear-to-b to-accent from-accent/80  overflow-hidden ">
      <div className="bg-grid">
        <div className="absolute inset-0 bg-black/30"></div>
        <Container>
          <div className=" min-h-screen relative flex flex-col md:flex-row items-center justify-between gap-10 ">
            <div className="relative text-white w-full md:w-1/2">
              <div>
                <p className="text-lg">
                  Assalamu Alaikum <span className="text-red-500">/</span> Hi
                </p>
                <h1 className="text-4xl lg:text-6xl leading-normal font-bold bg-gradient-to-b from-white via-white to-gray-900 bg-clip-text text-transparent">
                  I am Md. Najrul Islam
                </h1>

                <h3 className="text-3xl lg:text-4xl font-bold">
                  Full Stack Developer
                </h3>
                <p className="mt-10 mb-16 text-gray-200">
                  I’m a Full-Stack Web Developer who turns ideas into scalable
                  digital products. I create sleek frontends and strong
                  backends. I build fast, responsive, and modern web solutions
                  that deliver results.
                </p>
                <div className="flex gap-6">
                  <Link href={"/contact"} className="cursor-pointer">
                    <Button className="px-8 py-5 border rounded-[100px] bg-gray-400/20 cursor-pointer hover:text-gray-700 hover:bg-gray-100 hover:transition-all hover:duration-500">
                      Get In Touch
                    </Button>
                  </Link>

                  <Button className="px-8 py-5 border rounded-[100px] bg-gray-400/20 cursor-pointer hover:text-gray-700 hover:bg-gray-100 hover:transition-all hover:duration-500">
                    Download Resume
                  </Button>
                </div>

                <Card className="hidden  absolute -bottom-44 left-10 lg:flex items-center gap-3 rounded-2xl bg-white/10  px-4 py-3 text-white border-none  shadow-md w-fit mt-10">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className="fill-white text-white"
                      />
                    ))}

                    <span className="text-sm font-semibold">39+</span>
                  </div>

                  <div className="flex  leading-tight">
                    <span className="text-sm text-white/80">
                      80% of learners report improved <br />
                      career readiness after using Coach.
                    </span>
                  </div>
                </Card>
              </div>
            </div>

            <div className="w-full md:w-1/2">
              <div className="relative  flex md:items-end md:justify-end">
                <Image
                  src={heroImage}
                  alt="hero image"
                  className="block w-full max-w-xl h-full"
                />

                <div className="h-1/5 w-full z-20 bg-linear-to-t from-accent to-transparent absolute right-0 bottom-0  opacity-80"></div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
