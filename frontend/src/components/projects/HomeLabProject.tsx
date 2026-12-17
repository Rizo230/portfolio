import { ProjectCard } from "@/components/ProjectGrid";

const project = {
  title: "Home Lab",
  category: "Infrastructure",
  description:
    "A self-hosted environment for learning infrastructure, running services, and practicing reliable deployment.",
  skills: ["Linux", "Docker", "Networking", "Backups", "Monitoring"],
  theme: "dark",
} as const;

const labMetrics = [
  {
    value: "5+",
    label: "Service areas",
    detail: "Applications, routing, monitoring, backups, and experiments",
  },
  {
    value: "24/7",
    label: "Operational mindset",
    detail: "Built around maintenance, updates, recovery, and uptime habits",
  },
  {
    value: "TLS",
    label: "Public boundary",
    detail: "Services are routed through a controlled HTTPS entry point",
  },
  {
    value: "Private",
    label: "Admin access",
    detail: "Management surfaces stay separated from public-facing services",
  },
];

const labPipeline = [
  "Provision Linux host",
  "Define services",
  "Route traffic safely",
  "Separate private access",
  "Monitor health",
  "Back up data",
  "Update containers",
  "Document lessons",
];

export default function HomeLabProject() {
  return (
    <ProjectCard {...project}>
      <p className="portfolio-projects-detail-copy">
        My home lab is where infrastructure becomes something I actually have to
        run, fix, secure, and improve. It gives me a controlled environment for
        hosting personal services, testing deployment patterns, learning
        networking fundamentals, and preparing this portfolio for self-hosted
        live demos.
      </p>

      <div className="portfolio-projects-case-study">
        <div className="portfolio-projects-case-block portfolio-projects-overview">
          <h3>The project</h3>
          <p>
            The lab is a small but evolving self-hosted platform built around
            Linux, containerised workloads, service routing, monitoring, and
            backups. I use it as a practical place to learn the parts of
            infrastructure that only become real once something is running for
            more than a tutorial: update paths, service boundaries, recovery,
            and documentation.
          </p>

          <p>
            The important part of the writeup is not exposing every private
            detail of the network. It is showing how the system is designed:
            what runs publicly, what stays private, how services are grouped,
            and how the environment can support future portfolio demos without
            turning personal infrastructure into an unnecessary security risk.
          </p>
        </div>

        <dl className="portfolio-projects-metrics portfolio-projects-overview-metrics">
          {labMetrics.map((metric) => (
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
          <h3>Homelab pipeline</h3>
          <ol className="portfolio-projects-pipeline">
            {labPipeline.map((step, index) => (
              <li key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        <div className="portfolio-projects-reflection">
          <h3>Key Learnings</h3>
          <p>
            Running my own services has made me think about software less as
            something that simply builds and more as something that needs to be
            operated. The main lessons have come from maintenance: deciding what
            should be public, keeping admin surfaces private, backing up useful
            state, handling updates carefully, and designing systems that are
            simple enough to recover when something breaks.
          </p>
        </div>
      </div>
    </ProjectCard>
  );
}
