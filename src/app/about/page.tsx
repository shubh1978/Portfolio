"use client";
import React, { useEffect, useState } from "react";
import { DiMongodb, DiPostgresql } from "react-icons/di";
import {
  FaAws,
  FaCss3,
  FaDocker,
  FaEnvelope,
  FaGit,
  FaGithub,
  FaHtml5,
  FaLinkedin,
  FaLinux,
  FaPhone,
  FaReact,
  FaJava,
  FaRust,
  FaPython,
} from "react-icons/fa6";
import { RiNextjsFill } from "react-icons/ri";
import {
  SiJavascript,
  SiSpringboot,
  SiSpring,
  SiRedis,
  SiKubernetes,
  SiJenkins,
  SiApachekafka,
  SiSolidity,
  SiFlask,
  SiScikitlearn,
  SiCplusplus,
} from "react-icons/si";

// @ts-ignore
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import { TbTerminal2 } from "react-icons/tb";

const CONTACT_LINKS = [
  {
    name: "Email",
    content: "shubhsinghal1978@gmail.com",
    href: "mailto:shubhsinghal1978@gmail.com",
    icon: <FaEnvelope height={"50px"} />,
  },
  {
    name: "Phone",
    content: "6397277749",
    href: "tel:6397277749",
    icon: <FaPhone height={"50px"} />,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/shubh-singhal-b8a419230/",
    content: "/shubh-singhal",
    icon: <FaLinkedin height={"50px"} />,
  },
  {
    name: "GitHub",
    href: "https://github.com/shubh1978",
    content: "/shubh1978",
    icon: <FaGithub height={"50px"} />,
  },
];

const TOOLS = [
  {
    name: "Java",
    content: "Java is an object-oriented programming language designed for platform independence.",
    icon: <FaJava size={"50px"} color={"#f89820"} />,
    color: "#f89820",
  },
  {
    name: "Spring Boot",
    content: "Spring Boot makes it easy to create stand-alone, production-grade Spring based Applications.",
    icon: <SiSpringboot size={"50px"} color={"#6db33f"} />,
    color: "#6db33f",
  },
  {
    name: "Python",
    content: "Python is a programming language that lets you work quickly and integrate systems more effectively.",
    icon: <FaPython size={"50px"} color={"#3776ab"} />,
    color: "#3776ab",
  },
  {
    name: "JavaScript",
    content: "JavaScript is a lightweight, interpreted programming language with first-class functions.",
    icon: <SiJavascript size={"50px"} color={"#f0db4f"} />,
    color: "#f0db4f",
  },
  {
    name: "C++",
    content: "C++ is a general-purpose programming language as an extension of the C programming language.",
    icon: <SiCplusplus size={"50px"} color={"#00599c"} />,
    color: "#00599c",
  },
  {
    name: "Rust",
    content: "Rust is a multi-paradigm, general-purpose programming language designed for performance and safety.",
    icon: <FaRust size={"50px"} color={"#e05d44"} />,
    color: "#e05d44",
  },
  {
    name: "Docker",
    content: "Docker is a set of platform as a service products that use OS-level virtualization to deliver software in packages called containers.",
    icon: <FaDocker size={"50px"} color={"#2496ed"} />,
    color: "#2496ed",
  },
  {
    name: "Kubernetes",
    content: "Kubernetes is an open-source container-orchestration system for automating computer application deployment, scaling, and management.",
    icon: <SiKubernetes size={"50px"} color={"#326ce5"} />,
    color: "#326ce5",
  },
  {
    name: "PostgreSQL",
    content: "PostgreSQL is a free and open-source relational database management system.",
    icon: <DiPostgresql size={"50px"} color={"#336791"} />,
    color: "#336791",
  },
  {
    name: "MongoDB",
    content: "MongoDB is a source-available cross-platform document-oriented database program.",
    icon: <DiMongodb size={"50px"} color={"#47a248"} />,
    color: "#47a248",
  },
  {
    name: "Redis",
    content: "Redis is an in-memory data structure store, used as a distributed, in-memory key-value database, cache and message broker.",
    icon: <SiRedis size={"50px"} color={"#dc382d"} />,
    color: "#dc382d",
  },
  {
    name: "AWS",
    content: "Amazon Web Services provides on-demand cloud computing platforms and APIs.",
    icon: <FaAws size={"50px"} color={"#ff9900"} />,
    color: "#ff9900",
  },
  {
    name: "Git",
    content: "Git is a software for tracking changes in any set of files, usually used for coordinating work among programmers.",
    icon: <FaGit size={"50px"} color={"#f05032"} />,
    color: "#f05032",
  },
  {
    name: "GitHub",
    content: "GitHub provides hosting for software development and version control using Git.",
    icon: <FaGithub size={"50px"} color={"#ffffff"} />,
    color: "#000000",
  },
  {
    name: "Apache Kafka",
    content: "Apache Kafka is an open-source distributed event streaming platform used for high-performance data pipelines and streaming analytics.",
    icon: <SiApachekafka size={"50px"} color={"#ffffff"} />,
    color: "#000000",
  },
  {
    name: "Solidity",
    content: "Solidity is an object-oriented, high-level language for implementing smart contracts.",
    icon: <SiSolidity size={"50px"} color={"#363636"} />,
    color: "#363636",
  },
  {
    name: "Flask",
    content: "Flask is a micro web framework written in Python.",
    icon: <SiFlask size={"50px"} color={"#ffffff"} />,
    color: "#000000",
  },
  {
    name: "Scikit-learn",
    content: "Scikit-learn is a free software machine learning library for the Python programming language.",
    icon: <SiScikitlearn size={"50px"} color={"#f7931e"} />,
    color: "#f7931e",
  },
  {
    name: "Jenkins",
    content: "Jenkins is an open source automation server which enables developers around the world to reliably build, test, and deploy their software.",
    icon: <SiJenkins size={"50px"} color={"#d3383b"} />,
    color: "#d3383b",
  },
  {
    name: "Linux",
    content: "Linux is a family of open-source Unix-like operating systems based on the Linux kernel.",
    icon: <FaLinux size={"50px"} color={"#ffffff"} />,
    color: "#000000",
  },
];

function Page() {
  const [toolsLoaded, setToolsLoaded] = useState(false);
  useEffect(() => {
    setToolsLoaded(true);
  }, []);
  return (
    <div className="container mx-auto px-4 md:px-[50px] xl:px-[200px] text-zinc-300 pt-20 pb-20">
      <div className="flex flex-col lg:flex-row gap-5">
        <aside className="w-full md:basis-1/4">
          <div
            className="p-4 md:p-8 lg:p-10 rounded-2xl border-[.5px] border-zinc-600"
            style={{
              backdropFilter: "blur(2px)",
            }}
          >
            <div className="flex flex-row lg:flex-col items-center">
              <div className="flex justify-center items-center lg:w-full lg:aspect-square bg-zinc-800 rounded-xl lg:mb-5">
                <img
                  className="rounded-full p-4 lg:p-10 w-[100px] md:w-[150px] lg:w-[200px] aspect-square  bg-zinc-800"
                  alt="me"
                  src="/assets/me.jpg"
                />
              </div>
              <div className="flex flex-col gap-3 lg:items-center ml-10 md:ml-20 lg:ml-0">
                <p className="text-center text-xl">Shubh Singhal</p>
                <div className="text-xs bg-zinc-700 w-fit px-3 py-1 rounded-full">
                  Backend & DevOps Developer
                </div>
              </div>
            </div>
            <div className="hidden lg:block">
              <hr className="my-10 border-zinc-600" />
              <ul className="flex flex-col gap-3">
                {CONTACT_LINKS.map((link) => (
                  <li key={link.name}>
                    <a
                      className="flex items-center px-3 gap-3 w-full h-12 border-zinc-700 bg-zinc-800 hover:border-zinc-600 border-[.5px] rounded-md "
                      href={link.href}
                    >
                      <div className="w-8">{link.icon}</div>
                      <div className="flex flex-col">
                        <div className="text-sm">{link.name}</div>
                        <div className="text-xs text-zinc-500">
                          {link.content}
                        </div>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
        <main className="basis-3/4 w-[500px]">
          <div
            className="p-10 border-[.5px] rounded-md border-zinc-600"
            style={{ backdropFilter: "blur(2px)" }}
          >
            <h1 className="text-3xl mb-10 lg:md-20">About me</h1>
            <p className="mb-10 text-roboto">
              Hey there! I&apos;m Shubh, a Backend Software Engineer with 2+ years of internship experience in Spring Boot, microservices, REST API development, PostgreSQL, and cloud deployment (AWS, Render). I focus on building highly optimized, scalable backend systems with solid database architectures and robust CI/CD pipelines.
            </p>
            <p className="mb-10">
              When I&apos;m not coding, you can find me researching system design patterns, tinkering with blockchain & Solidity smart contracts, or experimenting with container orchestrations.
            </p>
            <h1 className="text-3xl mb-10 lg:md-20">Stuff I use</h1>
            <div className="mb-5">
              {!toolsLoaded ? (
                <p className="h-[100px]"></p>
              ) : (
                <Splide
                  options={{
                    type: "loop",
                    interval: 2000,
                    autoplay: true,
                    pagination: false,
                    speed: 2000,
                    perPage: 5,
                    perMove: 1,
                    rewind: true,
                    easing: "cubic-bezier(0.25, 1, 0.5, 1)",
                    arrows: false,
                  }}
                  aria-label="My Favorite Images"
                >
                  {TOOLS.reverse().map((tool) => (
                    <SplideSlide key={tool.name}>
                      <div
                        key={tool.name}
                        className="w-fit p-2 border-[.5px] border-zinc-600 rounded-md"
                      >
                        {tool.icon}
                      </div>
                    </SplideSlide>
                  ))}
                </Splide>
              )}
            </div>
            {/* <div className="">
              <Splide
                options={{
                  type: "loop",
                  interval: 2000,
                  autoplay: true,
                  pagination: false,
                  speed: 3000,
                  perPage: 5,
                  perMove: 1,
                  rewind: true,
                  easing: "cubic-bezier(0.25, 1, 0.5, 1)",
                  arrows: false,
                }}
                aria-label="My Favorite Images"
              >
                {TOOLS.map((tool) => (
                  <SplideSlide key={tool.name}>
                    <div
                      key={tool.name}
                      className="w-fit p-2 border-[.5px] border-zinc-600 rounded-md"
                    >
                      {tool.icon}
                    </div>
                  </SplideSlide>
                ))}
              </Splide>
            </div> */}
          </div>
        </main>
      </div>
    </div>
  );
}

export default Page;
