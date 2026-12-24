import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import PortfolioContent from "../data/PortfolioContent";
import "../styles/Hero.css";
import profilePhoto from "../assets/images/profile.jpg";

const RESUME_OPTIONS = [
  {
    id: "python-developer",
    label: "Python Developer",
    subtitle: "Backend, Django, FastAPI & Full-Stack",
    filePath: `${process.env.PUBLIC_URL || ""}/resumes/python-developer.pdf`,
    downloadName: "Harshad_Lohakare_Python_Developer.pdf",
  },
  {
    id: "python-tester",
    label: "Python Tester",
    subtitle: "Pytest, Selenium, API & QA Automation",
    filePath: `${process.env.PUBLIC_URL || ""}/resumes/python-tester.pdf`,
    downloadName: "Harshad_Lohakare_Python_Tester.pdf",
  },
];

export default function Hero() {
  const { hero } = PortfolioContent;
  const [menuOpen, setMenuOpen] = useState(false);
  const [downloadingId, setDownloadingId] = useState(null);
  const [resumeNotice, setResumeNotice] = useState("");
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleDownloadResume = async (option) => {
    setDownloadingId(option.id);
    setResumeNotice("");

    try {
      const response = await fetch(option.filePath);
      const contentType = response.headers.get("content-type") || "";

      if (!response.ok || !contentType.includes("pdf")) {
        setResumeNotice(
          `Add "${option.filePath.split("/").pop()}" inside frontend/public/resumes/ to enable this download.`
        );
        return;
      }

      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = option.downloadName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
      setMenuOpen(false);
    } catch {
      setResumeNotice(
        `Add "${option.filePath.split("/").pop()}" inside frontend/public/resumes/ to enable this download.`
      );
    } finally {
      setDownloadingId(null);
    }
  };

  const scrollToProjects = () => {
    const projectsSection = document.getElementById("projects");
    if (projectsSection) {
      projectsSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-left">
          <div className="hero-content">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="hero-badge"
            >
              <span className="badge-dot" />
              <span className="badge-text">{hero.badge}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="hero-title"
            >
              {hero.greeting}{" "}
              <span className="highlight">{hero.name}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="hero-role"
            >
              {hero.title}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="hero-subtitle"
            >
              {hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="hero-actions"
            >
              <div className="cv-dropdown" ref={dropdownRef}>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-expanded={menuOpen}
                  aria-haspopup="menu"
                >
                  <span className="btn-content">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    {hero.buttons.primary}
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      className={`cv-chevron ${menuOpen ? "open" : ""}`}
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </button>

                {menuOpen && (
                  <div className="cv-menu" role="menu">
                    {RESUME_OPTIONS.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        role="menuitem"
                        className="cv-menu-item"
                        onClick={() => handleDownloadResume(option)}
                        disabled={downloadingId === option.id}
                      >
                        <div className="cv-menu-text">
                          <span className="cv-menu-title">
                            {downloadingId === option.id
                              ? "Preparing PDF..."
                              : option.label}
                          </span>
                          <span className="cv-menu-sub">{option.subtitle}</span>
                        </div>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="7 10 12 15 17 10" />
                          <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                      </button>
                    ))}
                    {resumeNotice && (
                      <p className="cv-menu-notice">{resumeNotice}</p>
                    )}
                  </div>
                )}
              </div>

              <button className="btn-secondary" onClick={scrollToProjects}>
                {hero.buttons.secondary}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>

              <a
                href="https://github.com/HarshadL2004"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.03-2.682-.103-.253-.447-1.27.098-2.646 0 0 .84-.269 2.75 1.025.8-.223 1.65-.334 2.5-.334.85 0 1.7.111 2.5.334 1.91-1.294 2.75-1.025 2.75-1.025.545 1.376.201 2.393.099 2.646.64.698 1.03 1.591 1.03 2.682 0 3.841-2.337 4.687-4.565 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
                GitHub
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.34 }}
            className="hero-stats"
          >
            {hero.stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="tech-stack"
          >
            <p className="tech-label">
              <span className="tech-dot" />
              Core Stack
            </p>
            <div className="tech-grid">
              {hero.technologies.map((tech, index) => (
                <span key={index} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="hero-right">
          <div className="avatar-container">
            <div className="avatar-placeholder">
              {/* Replace null below with your photo import or image URL */}
              <img
                src={profilePhoto}
                alt="Harshad Lohakare"
                className="avatar-static-img"
              />
              <div className="avatar-fallback" aria-hidden="true">
                <span className="avatar-initials">HL</span>
                <span className="avatar-caption">Harshad Lohakare</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
