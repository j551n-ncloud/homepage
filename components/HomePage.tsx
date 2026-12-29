import Link from "next/link";
import { preload } from "react-dom";
import { GitBranch, BookOpen, BookMarked, ArrowDown, ArrowUpRight, Download, Mail, MapPin, Plus } from "lucide-react";
import CaseStudy from "@/components/CaseStudy";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import EmailCopy from "@/components/EmailCopy";
import Counter from "@/components/Counter";
import CvLink from "@/components/CvLink";
import DitherField from "@/components/DitherField";
import { content, profiles, type Lang } from "@/lib/content";
import { getLatestPosts, getLiveTags, tagUrl } from "@/lib/blog";
import { legalPaths } from "@/lib/legal";

const version = (process.env.NEXT_PUBLIC_APP_VERSION ?? "dev").replace(/^v/, "");
// web variants without phone and street address, built from the Bewerbung repo (make web)
const CV_PATHS: Record<Lang, string> = {
  en: "/Johannes_Nguyen_CV.pdf",
  de: "/Johannes_Nguyen_Lebenslauf.pdf",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Johannes Nguyen",
  jobTitle: "IT Specialist for System Integration",
  url: "https://j551n.com",
  email: "mailto:johannes.nguyen@j551n.com",
  worksFor: {
    "@type": "Organization",
    name: "German Cancer Research Center (DKFZ)",
    url: "https://www.dkfz.de",
  },
  alumniOf: [
    { "@type": "Organization", name: "German Cancer Research Center (DKFZ)", url: "https://www.dkfz.de" },
    { "@type": "Organization", name: "Mercedes-Benz Mannheim" },
  ],
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      name: "Fachinformatiker für Systemintegration (IT Specialist for System Integration)",
      credentialCategory: "Vocational qualification (IHK)",
      dateCreated: "2026-07",
      recognizedBy: { "@type": "Organization", name: "Industrie- und Handelskammer (IHK)" },
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "Kfz-Mechatroniker (Automotive Mechatronics Technician)",
      credentialCategory: "Vocational qualification",
      dateCreated: "2021",
    },
  ],
  knowsAbout: [
    "Linux", "Ansible", "AWX", "Kubernetes", "k3s", "Proxmox VE", "Proxmox Backup Server",
    "GitLab CI/CD", "GitHub Actions", "Docker", "Harbor", "Trivy", "LDAP", "Active Directory",
    "ADFS", "OIDC", "CrowdSec", "Grafana Loki", "Grafana Alloy", "Prometheus", "Checkmk",
    "IBM Spectrum LSF", "IBM Elastic Storage System", "Ceph", "NetBox", "Python",
    "TypeScript", "Retrieval-augmented generation", "Model Context Protocol",
  ],
  sameAs: [
    profiles.github,
    profiles.linkedin,
    profiles.blog,
  ],
};

export default async function HomePage({ lang }: { lang: Lang }) {
  const t = content[lang];
  const posts = await getLatestPosts(3);
  const liveTags = await getLiveTags(
    t.skills.groups.flatMap((g) => g.items.map((i) => i.tag)).filter((x): x is string => !!x),
  );
  const linkFor = (x: { href?: string; tag?: string }) =>
    x.href ?? (x.tag && liveTags.has(x.tag) ? tagUrl(x.tag) : undefined);
  // the hero background is the largest element on the page; React emits exactly one preload tag
  preload("/bg.jpg", { as: "image", fetchPriority: "high" });
  const year = new Date().getFullYear();
  const fmt = new Intl.DateTimeFormat(t.blog.locale, { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Nav lang={lang} />

      <main id="main">
        {/* HERO */}
        <section className="hero-section">
          <DitherField />
          <div className="hero-inner">
            <Reveal>
              <h1 className="hero-name">Johannes<br />Nguyen</h1>
              <p className="hero-role">{t.hero.role}</p>
            </Reveal>
            <Reveal delay={300}>
              <div className="hero-bottom">
                <span className="hero-location"><MapPin size={16} aria-hidden="true" />{t.hero.location}</span>
                <div className="hero-right">
                  <p className="hero-headline">
                    {t.hero.headlineStart}
                    <strong>{t.hero.headlineStrong}</strong>{t.hero.headlineEnd}
                  </p>
                  <div className="hero-btns">
                    <a href="#projects" className="btn btn-fill">
                      {t.hero.projects}<ArrowDown size={16} aria-hidden="true" />
                    </a>
                    <CvLink href={CV_PATHS[lang]} lang={lang} className="btn btn-outline">
                      {t.hero.cv}<Download size={16} aria-hidden="true" />
                    </CvLink>
                    <div className="hero-socials">
                      <a href="#contact" className="hero-link">
                        <Mail size={17} aria-hidden="true" />{t.hero.contact}
                      </a>
                      <a href={profiles.github} target="_blank" rel="noopener noreferrer" className="hero-link">
                        <svg viewBox="0 0 16 16" width="17" height="17" fill="currentColor" aria-hidden="true">
                          <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.49c-2.23.49-2.7-.95-2.7-.95-.36-.93-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.22.83 1.22.83.71 1.22 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.65-.89-3.65-3.96 0-.88.31-1.6.83-2.16-.08-.2-.36-1.02.08-2.13 0 0 .68-.22 2.2.82a7.7 7.7 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.11.16 1.93.08 2.13.52.56.83 1.28.83 2.16 0 3.08-1.88 3.75-3.67 3.95.29.25.55.74.55 1.5v2.19c0 .21.15.46.55.38A8 8 0 0 0 8 0Z" />
                        </svg>
                        GitHub
                      </a>
                      <a href={profiles.linkedin} target="_blank" rel="noopener noreferrer" className="hero-link">
                        <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
                          <path fillRule="evenodd" d="M1.5 0h13A1.5 1.5 0 0 1 16 1.5v13a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 14.5v-13A1.5 1.5 0 0 1 1.5 0ZM3.55 2a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8ZM2.36 6h2.38v7.6H2.36ZM6.3 6h2.27v1.04h.03C9 6.35 9.86 5.8 10.96 5.8c2.48 0 2.91 1.55 2.91 3.63v4.17H11.5V9.9c0-.9-.02-2.04-1.25-2.04-1.25 0-1.58.97-1.58 1.98v3.76H6.3Z" />
                        </svg>
                        LinkedIn
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <div className="page">

        {/* ABOUT */}
        <section id="about">
          <div className="section-row">
            <Reveal className="section-label"><h2>{t.about.label}</h2></Reveal>
            <Reveal>
              <div className="about-text">
                {t.about.paragraphs.map((p) => <p key={p}>{p}</p>)}
              </div>
              <div className="stats">
                {t.about.stats.map((s) => (
                  <div className="stat" key={s.label}>
                    <Counter to={s.to} suffix={s.suffix} />
                    <div className="stat-l">{s.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects">
          <div className="section-row">
            <Reveal className="section-label"><h2>{t.projects.label}</h2></Reveal>
            <div>
              <Reveal>
                <CaseStudy study={t.projects.feature} />
              </Reveal>
              <div className="projects-grid">
                {t.projects.items.map((p, i) => (
                  <Reveal delay={(i % 2) * 100} key={p.title}>
                    <article className="project">
                      <div className="project-kind">{p.kind}</div>
                      <h3 className="project-title">{p.title}</h3>
                      <dl className="project-body">
                        <dt>{t.projects.problem}</dt>
                        <dd>{p.problem}</dd>
                        <dt>{t.projects.solution}</dt>
                        <dd>{p.solution}</dd>
                        <dt>{t.projects.result}</dt>
                        <dd>{p.result}</dd>
                      </dl>
                      <div className="project-foot">
                        <span className="project-stack">{p.stack}</span>
                        {p.links && (
                          <span className="project-links">
                            {p.links.map((l) => (
                              <a className="project-link" href={l.href} target="_blank" rel="noopener noreferrer" key={l.href}>
                                {l.label}<ArrowUpRight size={13} />
                              </a>
                            ))}
                          </span>
                        )}
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience">
          <div className="section-row">
            <Reveal className="section-label"><h2>{t.experience.label}</h2></Reveal>
            <Reveal>
              <div className="exp-list">
                {t.experience.items.map((e) => (
                  <div className={`exp-item${e.current ? " exp-current" : ""}`} key={e.period + e.role}>
                    <div className="exp-period">{e.period}</div>
                    <div>
                      <div className="exp-company">{e.href ? <a href={e.href} target="_blank" rel="noopener noreferrer">{e.company}</a> : e.company}</div>
                      <div className="exp-role">{e.role}</div>
                      {e.points && (
                        <ul className="exp-points">
                          {e.points.map((pt) => <li key={pt.label}><strong>{pt.label}:</strong> {pt.text}</li>)}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <div className="section-row">
            <Reveal className="section-label"><h2>{t.skills.label}</h2></Reveal>
            <Reveal>
              {t.skills.groups.map((group) => (
                <details key={group.topic} className="skill-group">
                  <summary>
                    <span>{group.label}</span>
                    <span className="skill-preview">{group.items.map((skill) => skill.name).join(" · ")}</span>
                    <Plus size={18} aria-hidden="true" />
                  </summary>
                  <dl>
                    {group.items.map((skill) => {
                      const href = linkFor(skill);
                      return (
                        <div className="skill-item" key={skill.name}>
                          <dt>{href ? <a href={href} target="_blank" rel="noopener noreferrer">{skill.name}</a> : skill.name}</dt>
                          <dd>{skill.tags}</dd>
                        </div>
                      );
                    })}
                  </dl>
                  <a className="project-link" href={`${profiles.blog}/topics/#${group.topic}`} target="_blank" rel="noopener noreferrer">
                    {t.blog.label} · {group.label}<ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </details>
              ))}
            </Reveal>
          </div>
        </section>

        {/* BLOG */}
        {posts.length > 0 && (
          <section id="blog">
            <div className="section-row">
              <Reveal className="section-label"><h2>{t.blog.label}</h2></Reveal>
              <Reveal>
                <div className="exp-list">
                  {posts.map((p) => (
                    <a className="exp-item post-item" href={p.url} target="_blank" rel="noopener noreferrer" key={p.url}>
                      <div className="exp-period">{fmt.format(p.date)}</div>
                      <div className="exp-company">{p.title}</div>
                    </a>
                  ))}
                </div>
                <a className="posts-all" href={profiles.blog} target="_blank" rel="noopener noreferrer">
                  {t.blog.all}<ArrowUpRight size={13} />
                </a>
              </Reveal>
            </div>
          </section>
        )}

        {/* CONTACT */}
        <section id="contact">
          <div className="section-row">
            <Reveal className="section-label"><h2>{t.contact.label}</h2></Reveal>
            <Reveal>
              <div className="contact-text">
                <p>{t.contact.text}</p>
                <p className="contact-location">{t.contact.location}</p>
              </div>
              <div className="contact-list">
                <EmailCopy copiedLabel={t.contact.copied} lang={lang} />
                <a className="contact-item" href={profiles.github} target="_blank" rel="noopener noreferrer">
                  <div className="ci-label">GitHub</div>
                  <div className="ci-value">{profiles.githubHandle}</div>
                </a>
                <a className="contact-item" href={profiles.linkedin} target="_blank" rel="noopener noreferrer">
                  <div className="ci-label">LinkedIn</div>
                  <div className="ci-value">{profiles.linkedinHandle}</div>
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        </div>
      </main>

      <Reveal>
        <footer className="footer-wrap">
          <span className="footer-brand-name">Johannes Nguyen · j551n.com</span>
          <div className="footer-meta">
            <span>© {year}</span>
            <a href={`${profiles.github}/homepage/releases/tag/v${version}`} target="_blank" rel="noopener noreferrer">v{version}</a>
            <Link href={legalPaths[lang].notice}>{t.footer.notice}</Link>
            <Link href={legalPaths[lang].privacy}>{t.footer.privacy}</Link>
          </div>
        </footer>
        <div className="footer-services">
          <a href="https://gitlab.j551n.com" target="_blank" rel="noopener noreferrer">
            <GitBranch size={13} /><span>GitLab</span>
          </a>
          <a href={profiles.blog} target="_blank" rel="noopener noreferrer">
            <BookOpen size={13} /><span>Blog</span>
          </a>
          <a href="https://docu.j551n.com" target="_blank" rel="noopener noreferrer">
            <BookMarked size={13} /><span>Docs</span>
          </a>
        </div>
      </Reveal>
    </>
  );
}
