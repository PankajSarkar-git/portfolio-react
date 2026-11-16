import React, { useState } from "react";
import { BsGithub, BsArrowUpRight } from "react-icons/bs";
import { FaGooglePlay } from "react-icons/fa";
import {
  ExternalLink,
  Smartphone,
  Globe,
  Sparkles,
  Layers,
  Code2,
  CheckCircle2,
} from "lucide-react";

import styles from "./Project.module.scss";

import project from "../imgs/project.png";
import project1 from "../imgs/project1.png";
import project2 from "../imgs/project 2.png";
import project3 from "../imgs/project 3.png";
import project4 from "../imgs/project 4.png";
import project5 from "../imgs/project 5.png";
import project6 from "../imgs/project 6.png";

const allProjects = [
  {
    id: "astrosevaa",
    title: "AstroSevaa",
    domain: "astrosevaa.app",
    image: project1,
    category: "mobile",
    categoryLabel: "Mobile App",
    isMobile: true,
    description:
      "A production-ready React Native astrology app connecting users with astrologers via real-time chat, voice calls, and video calls with Socket.IO and Firebase.",
    technologies: [
      "React Native",
      "JavaScript",
      "Socket.IO",
      "Redux",
      "Firebase",
      "REST API",
      "Android",
    ],
    github: "https://github.com/PankajSarkar-git",
    live: "https://play.google.com/store/apps/details?id=com.insapimarketing.astrosevaa2&hl=en_IN",
    isPlayStore: true,
    featured: true,
    status: "Live on Play Store",
  },
  {
    id: "new-sunity",
    title: "New Sunity Jewellers",
    domain: "newsunityjewellers.in",
    image: project5,
    category: "client",
    categoryLabel: "Client Project",
    description:
      "A modern jewellery e-commerce showcase featuring dynamic product galleries, mobile-first responsive architecture, and optimized page speed.",
    technologies: ["React", "JavaScript", "HTML5", "CSS3", "Fetch API"],
    github: "https://github.com/PankajSarkar-git",
    live: "https://www.newsunityjewellers.in/",
    featured: true,
    status: "Production Live",
  },
  {
    id: "sudhir-bastralaya",
    title: "Sudhir Bastralaya",
    domain: "sudhirbastralaya.in",
    image: project6,
    category: "client",
    categoryLabel: "Client Project",
    description:
      "Commercial brand website designed for a textile retail store featuring an interactive catalog, smooth navigation, and optimized SEO performance.",
    technologies: ["React", "JavaScript", "HTML5", "CSS3", "Responsive UI"],
    github: "https://github.com/PankajSarkar-git",
    live: "https://sudhirbastralaya.in/",
    status: "Production Live",
  },
  {
    id: "zap-ecommerce",
    title: "Zap Ecommerce Platform",
    domain: "zap-ecommerce.vercel.app",
    image: project4,
    category: "web",
    categoryLabel: "Web App",
    description:
      "A scalable modern e-commerce storefront with shopping cart state management, checkout workflows, and responsive component architecture.",
    technologies: [
      "React",
      "Redux Toolkit",
      "Tailwind CSS",
      "JavaScript",
      "REST API",
    ],
    github: "https://github.com/PankajSarkar-git/E-Commerce-website",
    live: "https://zap-ecommerce.vercel.app/",
    progress: "In Development",
  },
  {
    id: "weather-app",
    title: "Weather Forecast Web App",
    domain: "weatherapp.pankaj.dev",
    image: project,
    category: "web",
    categoryLabel: "Web App",
    description:
      "Live weather forecasting application integrating OpenWeatherMap API with geographic search, dynamic condition icons, and 5-day forecasts.",
    technologies: ["React", "JavaScript", "OpenWeather API", "CSS Modules"],
    github: "https://github.com/PankajSarkar-git/weatherapp-react-js",
    live: "https://pankajsarkar-git.github.io/weatherapp-react-js/",
    status: "Live Demo",
  },
  {
    id: "zumba-dance",
    title: "Zumba Dance Academy",
    domain: "zumbaclass.pankaj.dev",
    image: project2,
    category: "web",
    categoryLabel: "Landing Page",
    description:
      "High-converting promotional landing page created for a dance fitness studio with smooth micro-interactions, timetable schedules, and lead capture.",
    technologies: ["HTML5", "CSS3", "JavaScript", "CSS Grid", "Animations"],
    github: "https://github.com/PankajSarkar-git/zumbaclasss",
    live: "https://pankajsarkar-git.github.io/zumbaclasss/",
    status: "Live Demo",
  },
  {
    id: "todo-app",
    title: "TaskFlow Manager",
    domain: "todolist.pankaj.dev",
    image: project3,
    category: "web",
    categoryLabel: "Web App",
    description:
      "Productivity and task organization web tool with persistent state, task category filtering, edit inline capabilities, and completion tracking.",
    technologies: ["React", "JavaScript", "LocalStorage API", "CSS3"],
    github: "https://github.com/PankajSarkar-git/todo-list-react.js",
    live: "https://pankajsarkar-git.github.io/todo-list-react.js/",
    status: "Live Demo",
  },
];

const categories = [
  { id: "all", label: "All Projects" },
  { id: "client", label: "Client & Commercial" },
  { id: "mobile", label: "React Native & Mobile" },
  { id: "web", label: "Web Applications" },
];

const ProjectCard = ({ project }) => {
  return (
    <article className={styles.card}>
      {/* SaaS Window Titlebar Decoration */}
      <div className={styles.windowBar}>
        <div className={styles.windowDots}>
          <span />
          <span />
          <span />
        </div>
        <span className={styles.windowDomain}>{project.domain}</span>
      </div>

      {/* Project Image & Badges */}
      <div className={styles.imageWrapper}>
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
        />

        {/* Category Pill */}
        <span className={styles.badgeLeft}>
          {project.isMobile ? (
            <Smartphone size={12} />
          ) : (
            <Globe size={12} />
          )}
          {project.categoryLabel}
        </span>

        {/* Status / Featured Pill */}
        {project.featured && (
          <span className={`${styles.badgeRight} ${styles.featuredBadge}`}>
            <Sparkles size={11} />
            Featured
          </span>
        )}

        {project.progress && (
          <span className={`${styles.badgeRight} ${styles.progressBadge}`}>
            {project.progress}
          </span>
        )}

        {!project.featured && !project.progress && (
          <span className={`${styles.badgeRight} ${styles.liveBadge}`}>
            <CheckCircle2 size={11} />
            {project.status || "Live"}
          </span>
        )}
      </div>

      {/* Card Details */}
      <div className={styles.content}>
        <h3 className={styles.cardTitle}>{project.title}</h3>

        <p className={styles.cardDescription}>{project.description}</p>

        {/* Tech Stack Pills */}
        <div className={styles.techStack}>
          {project.technologies.map((tech) => (
            <span key={tech} className={styles.tag}>
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className={styles.actions}>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.githubBtn}
              aria-label={`View ${project.title} source code on GitHub`}
            >
              <BsGithub />
              <span>Source Code</span>
            </a>
          )}

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.liveBtn}
              aria-label={`Open ${project.title} live preview`}
            >
              {project.isPlayStore ? (
                <>
                  <FaGooglePlay size={13} />
                  <span>Google Play</span>
                </>
              ) : (
                <>
                  <ExternalLink size={14} />
                  <span>Live Demo</span>
                  <BsArrowUpRight size={13} />
                </>
              )}
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

const Project = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects =
    activeFilter === "all"
      ? allProjects
      : allProjects.filter((p) => p.category === activeFilter);

  const getCount = (categoryId) => {
    if (categoryId === "all") return allProjects.length;
    return allProjects.filter((p) => p.category === categoryId).length;
  };

  return (
    <section className={styles.projectSection}>
      <div className={styles.wrapper}>
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            <span>Showcase</span>
          </div>

          <h1 className={styles.title}>
            Featured <span>Projects</span>
          </h1>

          <p className={styles.subtitle}>
            A curated portfolio of production client websites, cross-platform
            React Native mobile apps, and open-source frontend engineering work.
          </p>

          {/* Quick Credibility Stats */}
          <div className={styles.statsRow}>
            <div className={styles.statItem}>
              <Layers size={15} />
              <span>{allProjects.length} Verified Projects</span>
            </div>
            <div className={styles.statItem}>
              <Smartphone size={15} />
              <span>Android & Web Apps</span>
            </div>
            <div className={styles.statItem}>
              <Code2 size={15} />
              <span>React & React Native</span>
            </div>
          </div>
        </div>

        {/* Interactive Filter Tabs */}
        <div className={styles.filterContainer} role="tablist" aria-label="Project Categories">
          {categories.map((cat) => {
            const isActive = activeFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(cat.id)}
                className={`${styles.filterTab} ${
                  isActive ? styles.filterTabActive : ""
                }`}
              >
                <span>{cat.label}</span>
                <span className={styles.countPill}>{getCount(cat.id)}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Responsive Grid */}
        {filteredProjects.length > 0 ? (
          <div className={styles.grid}>
            {filteredProjects.map((proj) => (
              <ProjectCard key={proj.id} project={proj} />
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <h4>No projects found</h4>
            <p>No projects currently match this filter criteria.</p>
            <button
              type="button"
              className={styles.resetBtn}
              onClick={() => setActiveFilter("all")}
            >
              Show All Projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Project;
