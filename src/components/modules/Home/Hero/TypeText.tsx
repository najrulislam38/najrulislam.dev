"use client";

import { Typewriter } from "react-simple-typewriter";

export default function TypeText() {
  return (
    <div>
      <h3 className="text-3xl font-bold">
        A{" "}
        <Typewriter
          words={[
            "Full Stack Developer",
            "Frontend Specialist with React and NextJs",
            "Backend Developer Experience with Nodejs, Express, MongoDB, Prisma, PostgreSQL",
          ]}
          loop={true}
          cursor
          cursorStyle="|"
          typeSpeed={80}
          deleteSpeed={50}
          delaySpeed={1000}
        />
      </h3>
    </div>
  );
}
