export interface Project {
  title: string;
  subtitle: string;
  date: string;
  liveUrl?: string;
  technologies: string[];
  highlights: string[];
}

export interface Internship {
  role: string;
  company: string;
  date: string;
  type: string;
  liveUrl?: string;
  highlights: string[];
  technologies: string[];
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  score: string;
  period: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Achievement {
  title: string;
  event: string;
  year: string;
  description: string;
}

export const RESUME_DATA = {
  name: "Dharshani Sivapakasam",
  shortName: "Dharshani",
  tagline: "Technology & Solutions Enthusiast",
  subTagline: "AI-Enabled Development | Business Understanding | Client Engagement",
  bio: "Computer Science & Engineering undergraduate crafting responsive web experiences, scalable MERN & Next.js applications, and intelligent AI-powered solutions.",
  location: "Puducherry, India",
  contact: {
    email: "dharshanis206@gmail.com",
    phone: "+91 9500567340",
    linkedin: "https://www.linkedin.com/in/dharshani-cse",
    linkedinLabel: "linkedin.com/in/dharshani-cse",
    github: "https://github.com/dharshani206-S",
    githubLabel: "github.com/dharshani206-S",
  },
  projects: [
    {
      title: "AI-Model Based Local Issue Reporting System",
      subtitle: "Civic Chain — Full-Stack & AI Classification Platform",
      date: "Mar 2026",
      liveUrl: "https://civic-chain-tau.vercel.app/",
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Teachable Machine",
      ],
      highlights: [
        "Led a 3-member team to design and build a full-stack platform enabling citizens to report municipal issues directly to local authorities.",
        "Architected the React.js frontend, delivering an intuitive citizen-facing reporting portal and a separate authority dashboard.",
        "Built RESTful APIs with Node.js and Express.js and integrated MongoDB for secure, structured data management across both dashboards.",
        "Integrated a Teachable Machine AI model to auto-classify uploaded issue images into categories, cutting manual triage effort for authorities.",
        "Coordinated task splitting and progress tracking across the team to keep development on schedule.",
      ],
    },
    {
      title: "Discount Save Pharmacy",
      subtitle: "Personal Project | Frontend Web Development",
      date: "Mar 2025",
      liveUrl: "https://discount-save-pharmacy.web.app/",
      technologies: ["HTML", "CSS", "JavaScript", "Firebase"],
      highlights: [
        "Designed and developed a website for a local pharmacy to establish its online presence and showcase its products and services.",
        "Created user-friendly sections for medicine categories, prescription services, health monitoring, home delivery, and contact information.",
        "Built a responsive interface to help customers explore pharmacy offerings and access store information.",
        "Deployed the website using Firebase Hosting.",
      ],
    },
  ] as Project[],
  internships: [
    {
      role: "Software Developer Intern",
      company: "Appikorn Software Consultancy",
      date: "July 2026",
      type: "Onsite Internship (1 Month)",
      technologies: [
        "Next.js",
        "TypeScript",
        "React",
        "Zustand",
        "MUI",
        "MongoDB",
      ],
      highlights: [
        "Developed full-stack applications using Next.js, TypeScript, React, Zustand, MUI, and MongoDB.",
        "Built LMS and EMP Attendance Management Systems with authentication, REST APIs, and role-based access.",
        "Implemented data encryption, attendance verification, and face verification features.",
        "Performed debugging, testing, performance optimization, and production-readiness analysis.",
      ],
    },
    {
      role: "Web Developer Intern",
      company: "SkyHost Technologies Private Limited",
      date: "Jan 2026",
      type: "Onsite Internship (1 Month)",
      liveUrl: "http://alagappathangamaaligai.in/purity.html",
      technologies: ["HTML", "CSS", "JavaScript"],
      highlights: [
        "Built and shipped responsive, cross-browser web pages using HTML, CSS, and JavaScript for a live client project.",
        "Diagnosed and fixed frontend UI issues, improving page usability and load consistency across devices.",
        "Worked directly with the delivery team to move features from spec to deployment within a 1-month sprint.",
      ],
    },
  ] as Internship[],
  education: [
    {
      institution: "Sri Venkateshwaraa College of Engineering and Technology",
      location: "Puducherry, India",
      degree: "Bachelor of Technology in Computer Science and Engineering",
      score: "CGPA: 8.4",
      period: "2023 – Pursuing",
    },
    {
      institution: "Immaculate Heart of Mary Girls Higher Secondary School",
      location: "Puducherry, India",
      degree: "Higher Secondary Education",
      score: "Percentage: 62%",
      period: "2022 – 2023",
    },
  ] as EducationItem[],
  skills: [
    {
      category: "Languages",
      items: ["JavaScript", "Python", "SQL"],
    },
    {
      category: "Frontend & Frameworks",
      items: ["React.js", "Next.js", "HTML", "CSS", "Tailwind CSS"],
    },
    {
      category: "Backend",
      items: ["Node.js", "Express.js", "REST API Development"],
    },
    {
      category: "Databases",
      items: ["MongoDB", "MySQL"],
    },
    {
      category: "Tools & Platforms",
      items: ["GitHub", "VS Code"],
    },
    {
      category: "Other",
      items: ["MERN Stack", "AI/ML Integration"],
    },
    {
      category: "Soft Skills",
      items: ["Collaborative", "Communicative", "Adaptable"],
    },
  ] as SkillGroup[],
  achievements: [
    {
      title: "First Prize Winner",
      event: "AI-Powered Solution Expo: Demo Day for AI / Industry 4.0 Prototypes",
      year: "2026",
      description:
        "Won First Prize for designing and demonstrating an impactful AI / Industry 4.0 prototype solution.",
    },
    {
      title: "Final Round Finalist",
      event: "HackIndia 2026",
      year: "2026",
      description:
        "Advanced to the Final Round of HackIndia 2026 by developing and presenting an innovative technology solution.",
    },
  ] as Achievement[],
};
