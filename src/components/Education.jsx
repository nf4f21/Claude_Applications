import './Education.css';

const GraduationIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
    <path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
);

const EDUCATION = [
  {
    institution: 'University of Southampton',
    qualification: 'BSc Computer Science (Hons)',
    detail: 'Grade: 2:1',
    dates: 'Graduated June 2024',
    subjects: null,
  },
  {
    institution: 'The John Fisher School',
    qualification: 'A-Levels',
    detail: null,
    dates: 'Completed June 2021',
    subjects: [
      { subject: 'Mathematics', grade: 'A*' },
      { subject: 'Biology',     grade: 'A*' },
      { subject: 'Chemistry',   grade: 'A*' },
    ],
  },
];

function EducationCard({ entry, index }) {
  return (
    <article
      className="edu-card fade-in-section"
      style={{ transitionDelay: `${index * 0.12}s` }}
    >
      <div className="edu-card__icon">
        <GraduationIcon />
      </div>
      <div className="edu-card__body">
        <p className="edu-card__dates">{entry.dates}</p>
        <h3 className="edu-card__institution">{entry.institution}</h3>
        <p className="edu-card__qualification">{entry.qualification}</p>

        {entry.detail && (
          <span className="edu-card__grade">{entry.detail}</span>
        )}

        {entry.subjects && (
          <div className="edu-card__subjects">
            {entry.subjects.map(({ subject, grade }) => (
              <span className="edu-card__subject-tag" key={subject}>
                {subject} <strong>{grade}</strong>
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Education() {
  return (
    <section className="education fade-in-section" id="education">
      <div className="container">
        <h2 className="section-title">My <span>Education</span></h2>
        <div className="section-divider" />

        <div className="education__grid">
          {EDUCATION.map((entry, i) => (
            <EducationCard key={entry.institution} entry={entry} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
