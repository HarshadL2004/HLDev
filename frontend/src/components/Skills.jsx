import { motion } from "framer-motion";
import { useState } from "react";
import PortfolioContent from "../data/PortfolioContent";
import "../styles/Skills.css";

export default function Skills() {
  const { skills } = PortfolioContent;
  const [activeCategory, setActiveCategory] = useState("all");

  const getFilteredSkills = () => {
    if (activeCategory === "all") {
      return Object.values(skills.skills).flat();
    }
    return skills.skills[activeCategory] || [];
  };

  const filteredSkills = getFilteredSkills();

  return (
    <section className="skills-page" id="skills">
      <div className="skills-page-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="skills-page-header"
        >
          <span className="section-tag">{skills.tag}</span>
          <h2 className="section-title">
            {skills.title}{" "}
            <span className="highlight">{skills.titleHighlight}</span>
          </h2>
          <p className="section-subtitle">{skills.description}</p>
        </motion.div>

        <div className="skills-categories">
          {skills.categories.map((category) => (
            <button
              key={category.id}
              className={`category-btn ${activeCategory === category.id ? "active" : ""}`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <motion.div layout className="skills-grid-page">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.25) }}
              className="skill-card-page"
            >
              <div className="skill-card-header">
                <img
                  src={skill.icon}
                  alt={skill.name}
                  className={`skill-card-icon ${skill.monochrome ? "monochrome" : ""}`}
                  width="32"
                  height="32"
                  loading="lazy"
                />
                <div className="skill-card-info">
                  <h3 className="skill-card-name">{skill.name}</h3>
                  <span className="skill-card-level">{skill.level}%</span>
                </div>
              </div>
              <div className="skill-bar-container">
                <motion.div
                  className="skill-bar-progress"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 0.8, delay: 0.15 }}
                  viewport={{ once: true }}
                />
              </div>
              <p className="skill-card-description">{skill.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="skills-summary"
        >
          {skills.summary.map((item, index) => (
            <div key={index} className="summary-item">
              <span className="summary-number">{item.number}</span>
              <span className="summary-label">{item.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
