/**
 * data.js — Portfolio content for Iman Fatima
 */

export const introduction = {
  name: "Iman Fatima",
  bio: "Full Stack Web Developer and Software Engineering student at FAST-NUCES, passionate about building efficient, scalable web applications. Experienced with React.js, Node.js, Express.js, MongoDB, MySQL, and PostgreSQL — from responsive UIs to secure REST APIs and automated testing.",
  ambitions: "Seeking remote job opportunities in web development and software engineering where I can contribute real value, grow as a developer, and work on products that matter.",
};

export const background = {
  education: [
    {
      institution: "FAST-National University of Computer and Emerging Sciences",
      degree: "Bachelor of Science in Software Engineering",
      year: 2028,
    },
    {
      institution: "Punjab College",
      degree: "F.Sc Pre-Engineering",
      year: 2024,
    },
    {
      institution: "Mumtaz Grammar School",
      degree: "Matriculation in Science",
      year: 2022,
    },
  ],
  
};

export const projects = [
  {
    title: "ServiceHub — Full Stack Service Management Platform",
    description:
      "A full-stack service management platform featuring role-based authentication, admin dashboard, and complete service request lifecycle management. Built with a clean REST API layer and optimized relational database design.",
    role: "Full Stack Developer",
    technologies: ["Node.js", "Express.js", "MySQL", "JWT", "HTML5", "CSS3"],
    outcome:
      "Reduced backend response time by 30% through query optimization and indexing.",
  },
  {
    title: "MedSenseAI — Healthcare Management System",
    description:
      "A secure healthcare management platform with JWT authentication, inventory management, email verification, and responsive UI. Integrated PostgreSQL for complex relational data and built reusable API endpoints consumed by the React frontend.",
    role: "Full Stack Developer",
    technologies: ["React.js", "Node.js", "PostgreSQL", "JWT", "REST APIs"],
    outcome:
      "Streamlined patient data workflows and improved system security through token-based auth.",
  },
  {
    title: "Instagram Automated Testing Framework",
    description:
      "A comprehensive Selenium-based automated testing suite for Instagram application workflows. Designed reusable test scenarios, page object models, and generated detailed HTML test reports.",
    role: "QA Automation Engineer",
    technologies: ["Java", "Selenium WebDriver", "TestNG", "Maven"],
    outcome:
      "Automated 15+ critical user flows, cutting manual regression time by 70%.",
  },
];

export const skills = {
  technical: [
    "JavaScript",
    "Java",
    "HTML5 & CSS3",
    "React.js",
    "Node.js",
    "Express.js",
    "REST APIs",
    "JWT Authentication",
    "MongoDB",
    "MySQL",
    "PostgreSQL",
    "Git & GitHub",
    "Docker",
    "Postman",
    "SonarQube",
    "Selenium WebDriver",
    "Responsive Design",
  ],
  soft: [
    "Problem-solving",
    "Team collaboration",
    "Leadership",
    "Written & verbal communication",
    "Time management",
    "Attention to detail",
  ],
};

export const experience = [
  {
    employer: "FAST-National University of Computer and Emerging Sciences",
    title: "Final Year Project Lead",
    start: "January 2025",
    end: "Present",
    responsibilities: [
      "Leading the FYP group as project lead, coordinating tasks and responsibilities among team members.",
      "Assigning roles, tracking progress, and ensuring timely delivery of project milestones.",
      "Facilitating collaboration between team partners and resolving technical blockers.",
      "Presenting project updates to university supervisors and incorporating feedback.",
    ],
  },
  {
    employer: "DIARA Event — FAST NUCES",
    title: "Security Head",
    start: "January 2025",
    end: "January 2025",
    responsibilities: [
      "Coordinated all event security operations for a university-scale campus event.",
      "Supervised crowd management activities and ensured orderly entry and exit flows.",
      "Collaborated with multiple university teams to maintain smooth, organized event operations.",
    ],
  },
];

// No testimonials yet
export const testimonials = [];

// No published blog articles yet
export const blog = [];

export const achievements = [
  {
    title: "Security Head — DIARA Event, FAST NUCES",
    issuingBody: "FAST-National University of Computer and Emerging Sciences",
    year: 2025,
    type: "achievement",
  },
  {
    title: "Final Year Project (FYP) Group Lead",
    issuingBody: "FAST-National University of Computer and Emerging Sciences",
    year: 2025,
    type: "achievement",
  },
  {
    title: "Build a Free Website with WordPress",
    issuingBody: "Coursera",
    year: 2026,
    type: "certification",
  },
];

export const contact = {
  email: "imanf4425@gmail.com",
  phone: "+92 325 6403995",
  location: "Punjab, Pakistan",
  showForm: true,
};

export default {
  introduction,
  background,
  projects,
  skills,
  experience,
  testimonials,
  blog,
  achievements,
  contact,
};
