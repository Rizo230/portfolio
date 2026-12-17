import { ProjectCard } from "@/components/ProjectGrid";

const project = {
  title: "Portfolio Website",
  category: "Full Stack",
  description:
    "The full-stack portfolio site you are reading now, built as a showcase, contact workflow, and future demo platform.",
  skills: ["Next.js", "TypeScript", "Go", "Tailwind CSS", "Docker"],
  theme: "blue",
} as const;

const siteMetrics = [
  {
    value: "4",
    label: "Core routes",
    detail: "Home, about, projects, and contact",
  },
  {
    value: "2",
    label: "Runtime layers",
    detail: "Next.js frontend and Go API",
  },
  {
    value: "5",
    label: "Project modules",
    detail: "Each project owns its expanded layout and content",
  },
  {
    value: "Docker",
    label: "Deployment path",
    detail: "Frontend and backend are prepared for self-hosted deployment",
  },
];

const siteArchitecture = [
  "Design site shell",
  "Build project cards",
  "Wire Go API",
  "Handle contact flow",
  "Containerize app",
  "Deploy to lab",
];

export default function PortfolioWebsiteProject() {
  return (
    <ProjectCard {...project}>
      <p className="portfolio-projects-detail-copy">
        This portfolio is a full-stack personal site built with a Next.js
        frontend and a Go REST API. It is designed to showcase projects clearly,
        handle contact workflows, and grow into a home for future interactive
        demos. The frontend focuses on responsive project cards, route
        transitions, and reusable page structure, while the backend provides the
        API layer for health checks and contact submission.
        {"\n\n"}I built it as both a portfolio and a practical engineering platform:
        polished enough to represent my work, but simple enough to keep
        extending with demos, infrastructure experiments, and deeper technical
        writeups.
      </p>

      <div className="portfolio-projects-case-study">
        <div className="portfolio-projects-case-block portfolio-projects-overview">
          <h3>The project</h3>
          <p>
            The site is organized as a small full-stack application with a typed
            Next.js frontend, reusable portfolio shell components, project-owned
            content modules, and a Go backend for API-backed features. The
            project cards are expandable, but each project can define its own
            expanded case-study layout without requiring a separate route.
          </p>

          <p>
            That structure makes the portfolio useful beyond a static resume. It
            can present finished work, document ongoing infrastructure, connect
            to backend workflows, and eventually host live demonstrations from
            the same deployment path as the rest of my homelab.
          </p>
        </div>

        <dl className="portfolio-projects-metrics portfolio-projects-overview-metrics">
          {siteMetrics.map((metric) => (
            <div key={metric.label}>
              <dd className="portfolio-projects-metric-value">
                {metric.value}
              </dd>
              <dt>{metric.label}</dt>
              <dd className="portfolio-projects-metric-detail">
                {metric.detail}
              </dd>
            </div>
          ))}
        </dl>

        <div className="portfolio-projects-case-block portfolio-projects-pipeline-block">
          <h3>Site architecture</h3>
          <ol className="portfolio-projects-pipeline">
            {siteArchitecture.map((step, index) => (
              <li key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        <div className="portfolio-projects-reflection">
          <h3>Why it matters</h3>
          <p>
            This project ties together the parts of software I want the
            portfolio to prove: frontend taste, backend ownership, deployment
            awareness, and the ability to keep a real product evolving. The next
            improvements are richer media for each project card and a complete
            self-hosted deployment path through my home lab.
          </p>
        </div>
      </div>
    </ProjectCard>
  );
}
