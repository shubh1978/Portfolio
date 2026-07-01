"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
// @ts-ignore
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css/core";
import "@splidejs/react-splide/css";

const HeroSection = () => {
  return (
    <section id="hero" className="relative w-full h-screen">
      <div className="grid md:grid-cols-2">
        <div
          className={
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2] col-span-1 flex flex-col justify-start md:justify-center items-center md:items-start pt-28 sm:pt-0 sm:pb-32 md:p-24 lg:p-40 xl:p-48"
          }
        >
          <>
            <div>
              <p className="md:self-start mt-4 font-thin text-md text-slate-500 dark:text-zinc-400 ml-3 cursor-default font-display sm:text-xl md:text-xl bg-clip-text">
                Hi, I am
              </p>

              <h1 className="font-thin text-6xl text-slate-800 ml-1 text-left cursor-default font-display sm:text-7xl md:text-9xl">
                Shubh
                <br />
                Singhal
              </h1>

              <p className="md:self-start md:mt-4 font-thin text-md text-slate-500 dark:text-zinc-400 ml-3 cursor-default font-display sm:text-xl md:text-xl bg-clip-text">
                Backend & DevOps Developer
              </p>

              <p
                className={
                  "md:self-start md:mt-2 font-thin text-md text-slate-500 dark:text-zinc-400 ml-3 cursor-default font-display sm:text-xl md:text-xl whitespace-normal bg-clip-text"
                }
              >
                B.Tech CSE (4th year) @ K.R. Mangalam University | Specializing
                in Spring Boot, microservices, Docker, DevOps pipelines, and
                cloud deployment.
              </p>
            </div>

            <div className="mt-8 md:ml-2 flex flex-col gap-3">
              <Link
                href={`/Shubh_Singhal_Resume.pdf`}
                target="_blank"
                className="flex-1"
              >
                <button className="flex items-center gap-2 w-full px-4 py-2 border rounded-md">
                  <p>Resume</p>
                </button>
              </Link>

              <div className="md:self-start flex gap-3">
                <Link href={"#contact"}>
                  <button className="border px-4 py-2 rounded-md">Hire Me</button>
                </Link>

                <Link href={`https://github.com/shubh1978`} target="_blank">
                  <button className="border px-4 py-2 rounded-md">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 .5C5.65.5.5 5.7.5 12.1c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.5v-1.7c-3.2.7-3.9-1.5-3.9-1.5-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.3 1.8 1.3 1.1 1.9 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.2-1.3-5.2-5.8 0-1.3.5-2.3 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.2 11.2 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.9 1.2 1.9 1.2 3.2 0 4.5-2.6 5.5-5.2 5.8.4.3.8 1 .8 2v3c0 .3.2.6.8.5a11.5 11.5 0 0 0 7.9-10.9C23.5 5.7 18.3.5 12 .5z" />
                    </svg>
                  </button>
                </Link>

                <Link
                  href={`https://www.linkedin.com/in/shubh-singhal-b8a419230/`}
                  target="_blank"
                >
                  <button className="border px-4 py-2 rounded-md">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M20.45 20.45h-3.55v-5.6c0-1.33 0-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.94v5.7H9.35V9h3.4v1.56h.05c.47-.9 1.62-1.85 3.34-1.85 3.57 0 4.23 2.35 4.23 5.4v6.34zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45h-3.6V9h3.6v11.45zM22.23 0H1.77A1.76 1.76 0 0 0 0 1.75v20.5C0 23 1 24 1.77 24H22.2c1 0 1.8-1 1.8-1.75V1.75C24 .8 23.1 0 22.2 0z" />
                    </svg>
                  </button>
                </Link>
              </div>
            </div>
          </>
        </div>

        <div className="grid col-span-1"></div>
      </div>

      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        {/* Scroll Down Icon */}
      </div>
    </section>
  );
};

export default HeroSection;
