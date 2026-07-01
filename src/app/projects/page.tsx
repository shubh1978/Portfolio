"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
// @ts-ignore
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css/core";
import "@splidejs/react-splide/css";

const PROJECTS = [
  {
    id: 1,
    name: "Kurl Timetable (ERP System)",
    description: `A school ERP system that automates timetable generation, teacher attendance tracking,
    and substitution allocation. Built using Spring Boot, PostgreSQL, and deployed on AWS
    with CI/CD pipelines.`,
    link: "https://kurltimetable.example.com/",
    images: [
      "/assets/projects-screenshots/kurl/1.png",
      "/assets/projects-screenshots/kurl/2.png",
    ],
  },
  {
    id: 2,
    name: "TeamHub – HR Management System",
    description: `An HR platform featuring attendance tracking, leave management, and salary slip
    generation. Backend deployed on Render and frontend on Hostinger.`,
    link: "https://teamhub.example.com/",
    images: [
      "/assets/projects-screenshots/teamhub/1.png",
      "/assets/projects-screenshots/teamhub/2.png",
    ],
  },
  {
    id: 3,
    name: "OBE Analytics Dashboard",
    description: `Full-stack outcome-based education platform with CO-PO/PSO mapping matrices, attainment calculation engine, Excel structure ingestion, admin panel, and support for 90,000+ student mark records.`,
    link: "https://obe-frontend.onrender.com",
    images: [
      "/assets/projects-screenshots/obe/1.png",
      "/assets/projects-screenshots/obe/2.png",
    ],
  },
  {
    id: 4,
    name: "One-on-One Chat Application",
    description: `A Dockerized real-time chat application using Spring Boot and WebSocket,
    enabling instant one-to-one messaging without a frontend.`,
    link: "https://github.com/shubh1978/one-on-one-chat",
    images: [
      "/assets/projects-screenshots/chatapp/1.png",
      "/assets/projects-screenshots/chatapp/2.png",
    ],
  },
  {
    id: 5,
    name: "CommentLens – Comment Quality Analyzer",
    description: `An NLP-based tool that detects hallucinated, irrelevant, or low-quality comments
    using machine learning models and contextual analysis.`,
    link: "https://github.com/shubh1978/commentlens",
    images: [
      "/assets/projects-screenshots/commentlens/1.png",
      "/assets/projects-screenshots/commentlens/2.png",
    ],
  },
  {
    id: 6,
    name: "Quiz App – Online Examination Platform",
    description: `A dynamic quiz platform with multiple formats, real-time scoring, and admin controls.
    Built using Spring Boot, MySQL, and Thymeleaf.`,
    link: "https://github.com/shubh1978/quiz-app",
    images: [
      "/assets/projects-screenshots/quiz/1.png",
      "/assets/projects-screenshots/quiz/2.png",
    ],
  },
];

function Page() {
  return (
    <>
      <div className="container mx-auto md:px-[50px] xl:px-[150px] text-zinc-300 h-full">
        <h1 className="text-4xl mt-[100px] mb-[50px]">Projects</h1>

        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 place-content-around">
          {PROJECTS.map((project) => (
            <li
              className="w-[300px] h-[400px] border-[.5px] rounded-md border-zinc-600"
              key={project.id}
              style={{ backdropFilter: "blur(2px)" }}
            >
              <div className="h-[200px]">
                <Splide
                  options={{
                    type: "loop",
                    interval: 3000,
                    autoplay: true,
                    speed: 2000,
                    perMove: 1,
                    rewind: true,
                    arrows: false,
                  }}
                  aria-label="Project Screenshots"
                >
                  {project.images.map((image) => (
                    <SplideSlide key={image}>
                      <Image
                        src={image}
                        alt={`Screenshot of ${project.name}`}
                        className="w-[300px] h-[200px] rounded-md bg-zinc-900"
                        width={300}
                        height={200}
                      />
                    </SplideSlide>
                  ))}
                </Splide>
              </div>

              <div className="p-4 text-zinc-300">
                <h2 className="text-xl font-semibold">{project.name}</h2>
                <p className="mt-2 text-xs text-zinc-500">
                  {project.description}
                </p>
                <Link
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 text-xs underline mt-2 inline-block"
                >
                  View Project
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default Page;
