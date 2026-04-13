import './About.css';

const SKILLS = {
  Technical: [
    'Java', 'Python', 'JavaScript', 'React', 'Redux', 'HTML', 'CSS',
    'Spring Boot', 'REST API', 'MySQL', 'PostgreSQL', 'Docker', 'Git', 'UML',
  ],
  'Tools & Platforms': [
    'GitHub', 'Salesforce', 'Postman', 'Mockito', 'MapStruct',
    'Rest Assured', 'scikit-learn',
  ],
  Methodologies: [
    'Agile', 'Scrum', 'Sprint Planning',
    'Test-Driven Development', 'ML Pipeline Design',
  ],
  'Soft Skills': [
    'Cross-functional communication', 'Problem solving',
    'Team collaboration', 'Time management',
  ],
};

export default function About() {
  return (
    <section className="about fade-in-section" id="about">
      <div className="container">
        <h2 className="section-title">About <span>Me</span></h2>
        <div className="section-divider" />

        <div className="about__grid">
          {/* Bio */}
          <div className="about__bio">
            <p>
              Nathan Fernandes is a Computer Science graduate and Software Engineer
              with hands-on experience in full-stack development, backend architecture
              and AI/ML. Currently working as a Business and Technology Analyst at
              Cognizant, he bridges technical depth with strategic thinking to deliver
              scalable and production-ready solutions.
            </p>
          </div>

          {/* Skills */}
          <div className="about__skills">
            {Object.entries(SKILLS).map(([category, items]) => (
              <div className="about__skill-group" key={category}>
                <h3 className="about__skill-category">{category}</h3>
                <div className="about__skill-tags">
                  {items.map(skill => (
                    <span className="skill-tag" key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
