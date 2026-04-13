import './Experience.css';

const EXPERIENCE = [
  {
    title: 'Business & Technology Analyst',
    company: 'Cognizant',
    location: 'London',
    dates: 'January 2025 — Present',
    current: true,
    bullets: [
      'Bridging technical depth with strategic thinking to deliver scalable, production-ready solutions',
      'Collaborating with cross-functional teams to analyse business requirements and translate them into technical specifications',
      'Supporting the design and delivery of technology solutions aligned with client objectives',
    ],
  },
  {
    title: 'Software Engineer Intern',
    company: 'Cognizant',
    location: 'London',
    dates: 'September 2024 — December 2024',
    current: false,
    bullets: [
      'Collaborated in an agile team to design and deploy a full-stack platform using React and Java APIs across sprint cycles',
      'Designed and deployed 10+ RESTful APIs in Java; improved data retrieval efficiency by 20%',
      'Implemented a scalable SQL database handling 1,000+ records',
      'Built dynamic and responsive user interfaces using React',
      'Participated in Scrum ceremonies including sprint planning and retrospectives',
    ],
  },
  {
    title: 'Sales Technology Intern',
    company: 'TechAim Information Technologies',
    location: 'Remote',
    dates: 'February 2021 — September 2021',
    current: false,
    bullets: [
      'Engaged 50+ clients weekly, gathering requirements and delivering tailored product demos; increased client interest by 5%',
      'Gained in-depth Salesforce CRM knowledge to communicate platform features to prospective clients',
      'Conducted client behaviour analysis to identify trends and improve lead conversion by 15%',
      'Developed persuasive communication skills to build rapport and close sales opportunities',
    ],
  },
];

function TimelineEntry({ role, index }) {
  return (
    <div className={`timeline__entry fade-in-section`} style={{ transitionDelay: `${index * 0.1}s` }}>
      {/* Node */}
      <div className="timeline__node" aria-hidden="true">
        <div className={`timeline__dot${role.current ? ' timeline__dot--current' : ''}`} />
      </div>

      {/* Content */}
      <div className="timeline__content">
        <div className="timeline__header">
          <div>
            <h3 className="timeline__role">{role.title}</h3>
            <p className="timeline__company">
              {role.company}
              <span className="timeline__location"> · {role.location}</span>
            </p>
          </div>
          <span className={`timeline__dates${role.current ? ' timeline__dates--current' : ''}`}>
            {role.dates}
          </span>
        </div>

        <ul className="timeline__bullets">
          {role.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section className="experience fade-in-section" id="experience">
      <div className="container">
        <h2 className="section-title">Work <span>Experience</span></h2>
        <div className="section-divider" />

        <div className="timeline">
          {EXPERIENCE.map((role, i) => (
            <TimelineEntry key={role.title + role.company} role={role} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
