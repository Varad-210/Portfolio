import "./styles/Skills.css";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["HTML", "CSS", "Bootstrap", "React JS", "Next.js", "TypeScript", "Three.js", "GSAP", "Tailwind CSS"]
    },
    {
      title: "Backend",
      skills: ["NodeJS", "FastAPI", "REST", "Express", "REST APIs"]
    },
    {
      title: "Database",
      skills: ["MySQL", "MongoDB", "Cloudinary", "PostgreSQL"]
    },
    {
      title: "Tools",
      skills: ["Git", "VSCode", "Netlify", "n8n", "VSCode "," AI Tools", "Docker", "Vercel"]
    }
  ];

  return (
    <div className="skills-section" id="skills">
      <div className="skills-container">
        <h3 className="title">Skills & Expertise</h3>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h4 className="skill-category-title">{category.title}</h4>
              <div className="skill-tags">
                {category.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className="skill-tag" data-cursor="disable">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
