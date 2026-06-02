const skills = [
  "API Design",
  "Authentication",
  "OAuth",
  "RBAC",
  "PostgreSQL",
  "Redis",
  "Caching",
  "CSV Processing",
  "Documentation",
  "Deployment",
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <h2 className="text-3xl font-bold mb-8">
        Backend Skills
      </h2>

      <div className="flex flex-wrap gap-4">
        {skills.map((skill) => (
          <div
            key={skill}
            className="card px-4 py-3"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}