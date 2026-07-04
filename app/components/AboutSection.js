'use client';
import Image from 'next/image';

export default function AboutSection() {
  return (
    <section id="about" className="section-pad">
      <div className="container">
        <div className="about-grid">
          {/* Image */}
          <div className="about-image-wrap" style={{ animation: 'fadeInUp 0.8s ease both' }}>
            <div className="about-img-box">
              {/* Green lines decorative overlay */}
              <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'url(/green_lines.svg)',
                backgroundSize: 'cover',
                opacity: 0.08,
                zIndex: 1,
                pointerEvents: 'none',
              }} aria-hidden="true" />
              <Image
                src="/profile.jpg"
                alt="Zohair Ahmed"
                width={480}
                height={480}
                style={{ width: '100%', height: '480px', objectFit: 'cover', objectPosition: 'top' }}
              />
            </div>
            {/* Floating badge */}
            <div className="about-img-badge animate-float">
              <div className="badge-num">2+</div>
              <div className="badge-text">YEARS OF<br />EXPERIENCE</div>
            </div>

            {/* Decorative corner accent */}
            <div style={{
              position: 'absolute',
              top: -20,
              left: -20,
              width: 80,
              height: 80,
              border: '2px solid var(--primary)',
              borderRight: 'none',
              borderBottom: 'none',
              borderRadius: '4px 0 0 0',
              opacity: 0.6,
            }} aria-hidden="true" />
            <div style={{
              position: 'absolute',
              bottom: -20,
              right: 100,
              width: 80,
              height: 80,
              border: '2px solid var(--primary)',
              borderLeft: 'none',
              borderTop: 'none',
              borderRadius: '0 0 4px 0',
              opacity: 0.6,
            }} aria-hidden="true" />
          </div>

          {/* Content */}
          <div className="about-content" style={{ animation: 'fadeInUp 0.8s ease 0.2s both' }}>
            <div className="tag">About Me</div>
            <h2>
              Turning Ideas Into<br />
              <span>Digital Reality</span>
            </h2>
            <p>
              I&apos;m <strong style={{ color: '#fff' }}>Zohair Ahmed</strong>, a passionate software developer,
              web developer, and UI/UX designer with a keen eye for crafting beautiful,
              functional digital experiences.
            </p>
            <p>
              With expertise spanning from frontend engineering to full-stack development
              and design, I bring a holistic approach to every project. I believe great
              software is both powerful under the hood and delightful to use.
            </p>
            <p>
              Whether it&apos;s building high-performance web apps, designing intuitive
              interfaces, or crafting robust backend systems — I&apos;m committed to
              delivering work that exceeds expectations.
            </p>

            {/* Details */}
            <div className="about-details">
              <div className="about-detail-item">
                <span className="detail-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </span>
                <div className="detail-info">
                  <label>Name</label>
                  <span>Zohair Ahmed</span>
                </div>
              </div>
              <div className="about-detail-item">
                <span className="detail-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </span>
                <div className="detail-info">
                  <label>Email</label>
                  <span>zohair.stack@gmail.com</span>
                </div>
              </div>
              <div className="about-detail-item">
                <span className="detail-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><path d="M8 21h8M12 17v4"/></svg>
                </span>
                <div className="detail-info">
                  <label>Role</label>
                  <span>Developer & Designer</span>
                </div>
              </div>
              <div className="about-detail-item">
                <span className="detail-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                </span>
                <div className="detail-info">
                  <label>Availability</label>
                  <span style={{ color: '#22c55e' }}>Open to Work</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="mailto:zohair.stack@gmail.com" className="btn btn-primary">
                Hire Me
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
              <a
                href="https://www.linkedin.com/in/zohair-ahmed-sheikh/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                LinkedIn Profile
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
