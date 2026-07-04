'use client';

const projects = [
  {
    title: 'E-Commerce Platform',
    desc: 'A full-stack e-commerce solution with product catalog, cart, payment integration, admin dashboard, and real-time inventory management.',
    tags: ['Next.js', 'Node.js', 'MongoDB', 'Stripe'],
    icon: '🛒',
    gradient: 'linear-gradient(135deg, #1a2a1a 0%, #0d1a0d 100%)',
    github: 'https://github.com/zohair03',
    demo: '#',
  },
  {
    title: 'Portfolio Design System',
    desc: 'A comprehensive design system built for modern portfolios featuring reusable components, dark mode support, and smooth animations.',
    tags: ['React', 'CSS3', 'Figma', 'Framer Motion'],
    icon: '🎨',
    gradient: 'linear-gradient(135deg, #1a1a2a 0%, #0d0d1a 100%)',
    github: 'https://github.com/zohair03',
    demo: '#',
  },
  {
    title: 'Task Management App',
    desc: 'A real-time collaborative task management application with drag-and-drop boards, team features, notifications, and analytics.',
    tags: ['React', 'Firebase', 'Tailwind', 'Socket.io'],
    icon: '📋',
    gradient: 'linear-gradient(135deg, #1a1400 0%, #110e00 100%)',
    github: 'https://github.com/zohair03',
    demo: '#',
  },
  {
    title: 'Restaurant Website',
    desc: 'A beautifully designed restaurant website with online ordering, table reservations, menu management, and customer reviews.',
    tags: ['Next.js', 'PostgreSQL', 'Stripe', 'Vercel'],
    icon: '🍽️',
    gradient: 'linear-gradient(135deg, #2a1a0d 0%, #1a0d00 100%)',
    github: 'https://github.com/zohair03',
    demo: '#',
  },
  {
    title: 'Social Media Dashboard',
    desc: 'Analytics dashboard for social media management with data visualization, scheduled posting, engagement metrics, and AI insights.',
    tags: ['React', 'D3.js', 'Node.js', 'Charts.js'],
    icon: '📊',
    gradient: 'linear-gradient(135deg, #0d1a2a 0%, #060e1a 100%)',
    github: 'https://github.com/zohair03',
    demo: '#',
  },
  {
    title: 'Weather App',
    desc: 'A beautiful, feature-rich weather application with 7-day forecasts, location detection, animated weather icons, and hourly breakdowns.',
    tags: ['React', 'REST API', 'CSS3', 'Geolocation'],
    icon: '🌤️',
    gradient: 'linear-gradient(135deg, #001a2a 0%, #00101a 100%)',
    github: 'https://github.com/zohair03',
    demo: '#',
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="section-pad" style={{ background: 'var(--bg-card)', position: 'relative', overflow: 'hidden' }}>
      {/* Green lines decoration */}
      <div style={{
        position: 'absolute',
        right: 0,
        bottom: 0,
        width: '35%',
        height: '60%',
        backgroundImage: 'url(/green_lines.svg)',
        backgroundSize: 'cover',
        opacity: 0.07,
        pointerEvents: 'none',
      }} aria-hidden="true" />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="section-header">
          <div className="tag">Portfolio</div>
          <h2>Featured <span>Projects</span></h2>
          <p>A selection of my best work — each project reflecting creativity, clean code, and attention to detail.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className="project-card"
              style={{ animation: `fadeInUp 0.6s ease ${i * 0.1}s both` }}
            >
              <div className="project-img">
                <div className="project-img-bg" style={{ background: project.gradient }}>
                  <div className="project-stripe" />
                  <div className="project-img-icon">{project.icon}</div>
                </div>
                <div className="project-overlay">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="View on GitHub"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                  </a>
                  <a href={project.demo} title="Live Demo">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  </a>
                </div>
              </div>

              <div className="project-body">
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>
                <div className="project-title">{project.title}</div>
                <div className="project-desc">{project.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <a
            href="https://github.com/zohair03"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            View All Projects on GitHub
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
          </a>
        </div>
      </div>
    </section>
  );
}
