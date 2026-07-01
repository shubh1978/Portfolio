const config = {
  title: "Shubh Singhal | Backend & DevOps Developer",
  description: {
    long: "Explore the portfolio of Shubh Singhal, a Backend Software Engineer with hands-on experience in Spring Boot, microservices, REST API development, PostgreSQL, and cloud deployment (AWS, Render).",
    short:
      "Discover the portfolio of Shubh Singhal, a Backend Software Engineer specializing in Spring Boot, microservices, and DevOps.",
  },
  keywords: [
    "Shubh",
    "Shubh Singhal",
    "shubhsinghal",
    "shubhsinghal.com",
    "Shubh Singhal portfolio",
    "portfolio",
    "DevOps",
    "Backend",
    "Spring Boot",
    "Microservices",
    "Docker",
    "AWS",
  ],
  author: "Shubh Singhal",
  email: "shubhsinghal1978@gmail.com",
  site: "https://shubhsinghal.com",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "https://x.com/ShubhS16176",
    linkedin: "https://www.linkedin.com/in/shubh--singhal/",
    instagram: "",
    facebook: "",
    github: "https://github.com/shubh1978",
  },
};
export { config };
