import { useState, useEffect } from 'react';
import './Hero.css';

/* Titles that cycle through the typewriter */
const TITLES = [
  'Business & Technology Analyst',
  'Full-Stack Developer',
  'Software Engineer',
];

/* Inline SVG social icons */
const LinkedInIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const GitHubIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35
      6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91
      1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07
      5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44
      7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
);

const EmailIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

const DownloadIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayed,  setDisplayed]  = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused,   setIsPaused]   = useState(false);

  /* Typewriter effect */
  useEffect(() => {
    if (isPaused) return;

    const current = TITLES[titleIndex];
    let timeout;

    if (!isDeleting) {
      /* Typing */
      if (displayed.length < current.length) {
        timeout = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length + 1));
        }, 65);
      } else {
        /* Fully typed — pause then delete */
        setIsPaused(true);
        timeout = setTimeout(() => {
          setIsPaused(false);
          setIsDeleting(true);
        }, 1800);
      }
    } else {
      /* Deleting */
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length - 1));
        }, 35);
      } else {
        /* Fully deleted — move to next title */
        setIsDeleting(false);
        setTitleIndex(prev => (prev + 1) % TITLES.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, isPaused, titleIndex]);

  const scrollToProjects = e => {
    e.preventDefault();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="hero">
      <div className="hero__content container">
        <p className="hero__greeting">Hi, I'm</p>
        <h1 className="hero__name">Nathan Fernandes</h1>

        {/* Typewriter */}
        <div className="hero__typewriter" aria-live="polite">
          <span className="hero__typewriter-text">{displayed}</span>
          <span className="hero__cursor" aria-hidden="true">|</span>
        </div>

        {/* CTA buttons */}
        <div className="hero__cta">
          <a
            className="btn btn-primary"
            href="/assets/resume.pdf"
            download
            aria-label="Download Resume"
          >
            <DownloadIcon />
            Download Resume
          </a>
          <a
            className="btn btn-outline"
            href="#projects"
            onClick={scrollToProjects}
          >
            View Projects
            <ArrowRightIcon />
          </a>
        </div>

        {/* Social icons */}
        <div className="hero__socials">
          <a
            href="https://www.linkedin.com/in/nathan-fernandes-385196217"
            target="_blank"
            rel="noopener noreferrer"
            className="hero__social-link"
            aria-label="LinkedIn profile"
          >
            <LinkedInIcon />
          </a>
          <a
            href="https://github.com/nf4f21"
            target="_blank"
            rel="noopener noreferrer"
            className="hero__social-link"
            aria-label="GitHub profile"
          >
            <GitHubIcon />
          </a>
          <a
            href="mailto:fernandesanathan@outlook.com"
            className="hero__social-link"
            aria-label="Send email"
          >
            <EmailIcon />
          </a>
        </div>
      </div>

      {/* Decorative background blobs */}
      <div className="hero__blob hero__blob--1" aria-hidden="true" />
      <div className="hero__blob hero__blob--2" aria-hidden="true" />

      {/* Scroll indicator */}
      <div className="hero__scroll-hint" aria-hidden="true">
        <div className="hero__scroll-mouse">
          <div className="hero__scroll-wheel" />
        </div>
      </div>
    </section>
  );
}
