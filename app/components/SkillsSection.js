'use client';

const skillCategories = [
  {
    icon: '⚡',
    title: 'Frontend Development',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Vue.js', 'Tailwind CSS', 'SCSS'],
  },
  {
    icon: '🛠️',
    title: 'Backend Development',
    skills: ['Node.js', 'Express.js', 'Python', 'REST APIs', 'GraphQL', 'MongoDB', 'PostgreSQL', 'Firebase'],
  },
  {
    icon: '🎨',
    title: 'UI/UX Design',
    skills: ['Figma', 'Adobe XD', 'Wireframing', 'Prototyping', 'User Research', 'Design Systems', 'Responsive Design'],
  },
  {
    icon: '🔧',
    title: 'Tools & DevOps',
    skills: ['Git', 'GitHub', 'Docker', 'Vercel', 'Netlify', 'VS Code', 'Postman', 'Linux'],
  },
  {
    icon: '📱',
    title: 'Mobile & Cross-Platform',
    skills: ['React Native', 'Progressive Web Apps', 'Mobile-First Design', 'Responsive Layouts'],
  },
  {
    icon: '🧠',
    title: 'Soft Skills',
    skills: ['Problem Solving', 'Team Collaboration', 'Communication', 'Agile/Scrum', 'Time Management', 'Attention to Detail'],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="section-pad skills-section" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Green lines decoration */}
      <div style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: '30%',
        height: '100%',
        backgroundImage: 'url(/green_lines.svg)',
        backgroundSize: 'cover',
        opacity: 0.07,
        pointerEvents: 'none',
      }} aria-hidden="true" />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="section-header">
          <div className="tag">My Skills</div>
          <h2>Technologies I <span>Master</span></h2>
          <p>A curated set of tools and technologies I use to bring ideas to life — from concept to deployment.</p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((cat, i) => (
            <div
              key={cat.title}
              className="skill-category-card"
              style={{ animation: `fadeInUp 0.6s ease ${i * 0.1}s both` }}
            >
              <div className="skill-cat-icon">{cat.icon}</div>
              <div className="skill-cat-title">{cat.title}</div>
              <div className="skill-tags">
                {cat.skills.map((skill) => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
