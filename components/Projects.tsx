const projects = [
  {
    title: "Insighta Labs+",
    description:
      "Profile intelligence platform supporting OAuth, RBAC, CLI + Web access, query optimization, and large-scale CSV ingestion.",
    github: "https://github.com/Abdulsalamdev/Insighta-Labs",
    highlights: [
      "GitHub OAuth + PKCE authentication",
      "Role-based access control (admin/analyst)",
      "Query normalization + caching strategy",
      "Streaming CSV ingestion (500K+ rows)",
    ],
  },
  {
    title: "OpenProfile Platform",
    description:
      "User profile management system with appearance customization and profile publish/unpublish controls.",
    github: "https://github.com/Abdulsalamdev/open-profile-be",
    highlights: [
      "Profile CRUD API design",
      "Publish / Unpublish endpoints",
      "Team collaboration on shared backend",
      "Validation + error handling improvements",
    ],
  },
  {
    title: "Retry Engine Service",
    description:
      "Resilient retry system using exponential backoff and jitter for handling external API failures.",
    github: "https://github.com/Abdulsalamdev/stage8-retry-engine",
    highlights: [
      "Exponential backoff implementation",
      "Jitter to prevent retry storms",
      "Failure classification logic",
      "Structured logging for observability",
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="text-3xl font-bold mb-10">
        HNG Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.title}
            className="card p-6 flex flex-col justify-between"
          >
            {/* Title */}
            <div>
              <h3 className="text-xl font-semibold text-[#F0F6FC]">
                {project.title}
              </h3>

              <p className="text-[#8B949E] mt-3 text-sm leading-relaxed">
                {project.description}
              </p>

              {/* Highlights */}
              <ul className="mt-4 space-y-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-[#8B949E] flex gap-2"
                  >
                    <span className="text-[#58A6FF]">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer */}
            <div className="mt-6 pt-4 border-t border-[#30363D]">
              <a
                href={project.github}
                target="_blank"
                className="text-sm text-[#58A6FF] hover:underline"
              >
                View GitHub Repository →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}