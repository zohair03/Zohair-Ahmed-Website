'use client';

const services = [
  {
    icon: '🌐',
    title: 'Web Development',
    desc: 'Building fast, scalable, and modern web applications using React, Next.js, and cutting-edge technologies. From landing pages to complex web platforms.',
  },
  {
    icon: '🎨',
    title: 'UI/UX Design',
    desc: 'Designing beautiful and intuitive user interfaces that captivate users. I craft design systems, wireframes, prototypes, and pixel-perfect UI components.',
  },
  {
    icon: '⚙️',
    title: 'Full-Stack Solutions',
    desc: 'End-to-end development from database architecture to frontend interface. Building robust APIs, integrating services, and deploying production-ready apps.',
  },
  {
    icon: '📱',
    title: 'Responsive Design',
    desc: 'Creating mobile-first, fully responsive websites that look stunning and work flawlessly across all devices, screen sizes, and browsers.',
  },
  {
    icon: '🚀',
    title: 'Performance Optimization',
    desc: 'Auditing and optimizing web applications for lightning-fast load times, SEO, Core Web Vitals, and outstanding user experience scores.',
  },
  {
    icon: '🔗',
    title: 'API & Integration',
    desc: 'Designing and integrating RESTful APIs, third-party services, payment gateways, and cloud platforms to build connected, feature-rich applications.',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="section-pad" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="diagonal-bg" style={{ opacity: 0.4 }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="section-header">
          <div className="tag">What I Do</div>
          <h2>Services I <span>Offer</span></h2>
          <p>Comprehensive development and design services tailored to help your business grow in the digital world.</p>
        </div>

        <div className="services-grid">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="service-card"
              style={{ animation: `fadeInUp 0.6s ease ${i * 0.1}s both` }}
            >
              <div className="service-number">0{i + 1}</div>
              <div className="service-icon">{s.icon}</div>
              <div className="service-title">{s.title}</div>
              <div className="service-desc">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
