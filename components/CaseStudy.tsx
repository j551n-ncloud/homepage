import { ArrowUpRight, DatabaseBackup, GitBranch, Server, ShieldCheck } from "lucide-react";
import type { Content } from "@/lib/content";

type Study = Content["projects"]["feature"];

const areaIcons = {
  provision: Server,
  deploy: GitBranch,
  access: ShieldCheck,
  backup: DatabaseBackup,
};

export default function CaseStudy({ study }: { study: Study }) {
  return (
    <article className="case-study">
      <div className="project-kind">{study.kind}</div>
      <h3>{study.title}</h3>
      <p className="case-intro">{study.intro}</p>
      <dl className="case-areas">
        {study.areas.map(({ id, label, text }) => {
          const Icon = areaIcons[id];
          return (
            <div key={id}>
              <dt><Icon size={20} strokeWidth={1.7} aria-hidden="true" />{label}</dt>
              <dd>{text}</dd>
            </div>
          );
        })}
      </dl>
      <div className="case-resources">
        {study.resources.map(({ label, links }) => (
          <div key={label}>
            <span>{label}</span>
            {links.map((link) => (
              <a className="project-link" href={link.href} target="_blank" rel="noopener noreferrer" key={link.href}>
                {link.label}<ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ))}
          </div>
        ))}
      </div>
    </article>
  );
}
