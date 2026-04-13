import './Projects.css';

const GitHubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35
      6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91
      1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07
      5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44
      7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
);

const ExternalLinkIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);

const PROJECTS = [
  {
    title: 'Library Booking System',
    type: 'Full-Stack Team Project',
    description:
      'A web application allowing users to browse, borrow and manage books across multiple offices, built collaboratively using Git feature branches and pull requests.',
    bullets: [
      'Backend built with Spring Boot and PostgreSQL; REST API endpoints for book and copy management',
      'DTO mapping via MapStruct; integration and E2E tests with Rest Assured and Mockito',
      'Containerised with Docker and managed environment variables',
      'Frontend built with React and Redux Toolkit; authentication handling with planned role-based admin features',
    ],
    tags: ['React', 'Redux', 'Spring Boot', 'PostgreSQL', 'Docker', 'Java', 'Mockito'],
    link: 'https://github.com/nf4f21/sourcery-library-booking-system',
  },
  {
    title: 'End-to-End ML Pipeline',
    type: 'Personal Project',
    description:
      'Built a complete ML pipeline from scratch to predict outcomes from structured data, applying core machine learning techniques and best practices throughout.',
    bullets: [
      'Collected and preprocessed data including cleaning, handling missing values and feature engineering',
      'Implemented and compared Logistic Regression and Random Forest algorithms',
      'Evaluated models using accuracy metrics; gained practical insight into the impact of feature quality and noisy data',
      'Demonstrated full workflow competence from raw data ingestion through to model evaluation',
    ],
    tags: ['Python', 'scikit-learn', 'Logistic Regression', 'Random Forest', 'Data Preprocessing', 'Feature Engineering'],
    link: 'https://github.com/nf4f21/Stock-Direction-Predictor',
  },
  {
    title: 'Bank Run Simulation',
    type: 'Dissertation — Finance + Programming',
    description:
      'A simulation study exploring the behavioural and systemic factors that trigger bank runs and financial instability.',
    bullets: [
      'Built parameterised simulation models to analyse system stability under varying risk conditions',
      'Combined programming, statistical data analysis and financial modelling',
      'Presented findings as a final year dissertation',
    ],
    tags: ['Python', 'Financial Modelling', 'Data Analysis', 'Simulation', 'Research'],
    link: 'https://github.com/nf4f21/Bank-Run-Simulations-',
  },
];

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card__header">
        <span className="project-card__type">{project.type}</span>
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__description">{project.description}</p>
      </div>

      <ul className="project-card__bullets">
        {project.bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>

      <div className="project-card__footer">
        <div className="project-card__tags">
          {project.tags.map(tag => (
            <span className="skill-tag" key={tag}>{tag}</span>
          ))}
        </div>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline project-card__btn"
          aria-label={`View ${project.title} on GitHub`}
        >
          <GitHubIcon />
          GitHub
          <ExternalLinkIcon />
        </a>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section className="projects fade-in-section" id="projects">
      <div className="container">
        <h2 className="section-title">My <span>Projects</span></h2>
        <div className="section-divider" />

        <div className="projects__grid">
          {PROJECTS.map(project => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
