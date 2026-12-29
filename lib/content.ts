export type Lang = "en" | "de";

type Link = { href: string; label: string };
// tag: blog tag slug, linked only while that tag page is public (see getLiveTags)
type SkillItem = { name: string; tags: string; href?: string; tag?: string };
// topic: anchor of this category on blog.j551n.com/topics/, every label links there
type SkillGroup = { label: string; topic: string; items: SkillItem[] };
type Project = {
  kind: string;
  title: string;
  problem: string;
  solution: string;
  result: string;
  stack: string;
  links?: Link[];
};
type CaseStudy = {
  kind: string;
  title: string;
  intro: string;
  areas: {
    id: "provision" | "deploy" | "access" | "backup";
    label: string;
    text: string;
  }[];
  resources: { label: string; links: Link[] }[];
};
type ExpItem = { period: string; company: string; href?: string; role: string; current?: boolean; points?: { label: string; text: string }[] };

export type Content = {
  meta: { title: string; description: string };
  nav: { about: string; skills: string; projects: string; experience: string; contact: string; skip: string };
  langSwitch: { href: string; label: string; aria: string };
  hero: { role: string; location: string; projects: string; headlineStart: string; headlineStrong: string; headlineEnd: string; contact: string; cv: string };
  about: { label: string; paragraphs: string[]; stats: { to: number; suffix?: string; label: string }[] };
  skills: { label: string; groups: SkillGroup[] };
  projects: { label: string; problem: string; solution: string; result: string; feature: CaseStudy; items: Project[] };
  experience: { label: string; items: ExpItem[] };
  blog: { label: string; title: string; all: string; locale: string };
  contact: { label: string; text: string; location: string; copied: string };
  footer: { notice: string; privacy: string };
};

const blog = "https://blog.j551n.com";
const githubHandle = "j551n-ncloud";
const linkedinHandle = "johannesquangminh";
const gh = `https://github.com/${githubHandle}`;

export const profiles = {
  github: gh,
  githubHandle,
  linkedin: `https://www.linkedin.com/in/${linkedinHandle}`,
  linkedinHandle,
  blog,
} as const;

const homelabResources = (de: boolean): CaseStudy["resources"] => [
  {
    label: "Blog",
    links: [
      {
        href: `${blog}/splitting-hosts-from-stacks-an-infra-repo-for-a-proxmox-homelab/`,
        label: de ? "Architektur" : "Architecture",
      },
      {
        href: `${blog}/two-repos-one-pipeline-self-hosted-gitops-with-gitlab-ci-harbor-and-ansible/`,
        label: "CI/CD",
      },
      {
        href: `${blog}/homelab-update-december-2026-a-new-server-a-loud-fan-and-a-disk-key-outside-the-house/`,
        label: "Tang & Backups",
      },
    ],
  },
  {
    label: "GitHub",
    links: [
      { href: `${gh}/git-iac`, label: "git-iac" },
      { href: `${gh}/k3s-lxc`, label: "k3s-lxc" },
    ],
  },
];

const skillGroups = (de: boolean): SkillGroup[] => [
  {
    label: de ? "Container & Virtualisierung" : "Containers & Virtualization",
    topic: "containers-and-virtualization",
    items: [
      { name: "Proxmox VE & PBS", tags: "HA, Ceph, SDN, GPU passthrough" },
      { name: "Kubernetes", tags: "k3s, Helm, " + (de ? "Operatoren" : "operators") },
      { name: "Docker & Harbor", tags: "Docker Compose, " + (de ? "Registry, Trivy-Scans" : "registry, Trivy scanning") },
      { name: "VMware", tags: de ? "ESXi, Migration zu Proxmox" : "ESXi, Proxmox migration" },
    ],
  },
  {
    label: "Sysadmin",
    topic: "sysadmin",
    items: [
      { name: "Linux", tags: "systemd, RHEL, Debian, cgroups, auditd", tag: "linux" },
      { name: de ? "Bash-Scripting" : "Bash Scripting", tags: de ? "Shell-Tools, Automatisierung" : "Shell utilities, automation" },
      { name: "IBM LSF & ESS", tags: de ? "HPC-Cluster-Support, Quotas, Freigaben" : "HPC cluster support, quotas, shares", tag: "hpc" },
      { name: "Dell Hardware", tags: "iDRAC, PowerEdge, RAID, " + (de ? "Hardware-Diagnose" : "hardware diagnostics") },
    ],
  },
  {
    label: "DevOps",
    topic: "devops",
    items: [
      { name: "Ansible / AWX", tags: de ? "Eigene Rollen, Playbooks, AWX Operator, Kickstart" : "Own roles, playbooks, AWX Operator, Kickstart", tag: "ansible" },
      { name: "CI/CD", tags: "GitLab CI/CD, GitHub Actions, Git", tag: "ci-cd" },
      { name: "Python & SQL", tags: "PostgreSQL, MySQL" },
      { name: "TypeScript", tags: "Node.js, Next.js" },
      { name: de ? "KI & LLMs" : "AI & LLMs", tags: de ? "RAG, MCP-Server, selbst gehostete LLMs" : "RAG, MCP servers, self-hosted LLMs", tag: "ai" },
    ],
  },
  {
    label: "Identity & Security",
    topic: "identity-and-security",
    items: [
      { name: de ? "Anmeldung & SSO" : "Login & SSO", tags: "LDAP/AD, Kerberos, SSSD, SAML (ADFS), OIDC", tag: "identity" },
      { name: "Security", tags: "CrowdSec, Trivy, firewalld, TLS/PKI", tag: "security" },
      { name: "GxP / CSV", tags: de ? "GAMP 5, risikobasierte Validierung, IQ/OQ/PQ, Traceability" : "GAMP 5, risk-based validation, IQ/OQ/PQ, traceability" },
    ],
  },
  {
    label: "Observability",
    topic: "observability",
    items: [
      { name: "Logging", tags: de ? "Loki, Grafana Alloy (clusterweit)" : "Loki, Grafana Alloy (cluster-wide)" },
      { name: "Monitoring", tags: "Grafana, Prometheus, Checkmk" },
    ],
  },
  {
    label: de ? "Infrastruktur" : "Infrastructure",
    topic: "infrastructure",
    items: [
      { name: de ? "Netzwerk" : "Networking", tags: "VLANs, LACP, NetBox, Proxmox SDN, Tailscale" },
      { name: "Storage", tags: "IBM ESS, Ceph, NFS" },
      { name: "Homelab", tags: de ? "3-Node-Proxmox-Cluster, Pangolin, SSO" : "3-node Proxmox cluster, Pangolin, SSO", tag: "homelab" },
    ],
  },
];

export const content: Record<Lang, Content> = {
  en: {
    meta: {
      title: "Johannes Nguyen | Linux & Infrastructure Automation",
      description: "IT Specialist for System Integration (IHK) at DKFZ. Linux, automation and Kubernetes.",
    },
    nav: { about: "Profile", skills: "Skills", projects: "Projects", experience: "Experience", contact: "Contact", skip: "Skip to content" },
    langSwitch: { href: "/de", label: "DE", aria: "Deutsche Version" },
    hero: {
      role: "Linux & Infrastructure Automation",
      location: "Heidelberg region",
      projects: "View projects",
      headlineStart: "Linux infrastructure for research at the ",
      headlineStrong: "German Cancer Research Center (DKFZ)",
      headlineEnd: ", from HPC and storage to automated deployments with Ansible and Kubernetes.",
      contact: "Contact",
      cv: "CV (PDF)",
    },
    about: {
      label: "Profile",
      paragraphs: [
        "IT specialist for system integration in the ODCF team at DKFZ. The work ranges from troubleshooting failed research jobs on the HPC cluster to managing IBM ESS storage and deploying services with Ansible.",
        "The path into IT started in an automotive workshop. The same diagnostic method applies to servers. Reproduce the fault, isolate the cause and verify the fix.",
      ],
      stats: [
        { to: 11, label: "Racks with cabling documented in NetBox" },
        { to: 10, suffix: "+", label: "Operating procedures written for the team" },
        { to: 3, label: "Proxmox nodes in the homelab" },
      ],
    },
    skills: {
      label: "Skills",
      groups: skillGroups(false),
    },
    projects: {
      label: "Selected projects",
      problem: "Problem",
      solution: "Implementation",
      result: "Result",
      feature: {
        kind: "Personal project · Homelab",
        title: "A private cloud on three servers",
        intro: "The homelab runs Nextcloud for files, Immich for photos and GitLab for software projects. Keeping the configuration in Git makes it possible to rebuild services on new hardware.",
        areas: [
          { id: "provision", label: "Provisioning", text: "Custom Ansible roles create and configure containers and VMs on Proxmox." },
          { id: "deploy", label: "Deployment", text: "GitLab CI builds container images on k3s. Ansible updates only the affected services." },
          { id: "access", label: "Access", text: "Pangolin publishes selected services and keeps internal tools behind a private tunnel." },
          { id: "backup", label: "Backups", text: "Proxmox backs up systems locally. Restic sends encrypted copies of selected data offsite." },
        ],
        resources: homelabResources(false),
      },
      items: [
        {
          kind: "DKFZ · HPC",
          title: "Resource limits on shared nodes",
          problem: "A single user could consume all the CPU and memory on a shared cluster node.",
          solution: "An Ansible role configures PAM to assign each user a dedicated systemd slice at login.",
          result: "Each user’s processes now share a fixed CPU and memory budget on production nodes.",
          stack: "Ansible · systemd · PAM",
          links: [{ href: `${blog}/per-user-cpu-and-ram-limits-on-shared-cluster-nodes-with-systemd-and-pam/`, label: "Blog" }],
        },
        {
          kind: "DKFZ · GxP",
          title: "Password manager validation",
          problem: "The team needed evidence that the password manager met requirements for use in a regulated environment.",
          solution: "Bitwarden uses ADFS for sign-in. The validation plan ties tests to user requirements and identified risks.",
          result: "The initial validation received approval in August 2026.",
          stack: "Bitwarden · SAML · GAMP 5 · IQ/OQ/PQ",
        },
        {
          kind: "DKFZ · Automation",
          title: "Ansible job history in AWX",
          problem: "Finding the logs for an Ansible run and checking which hosts it reached took several steps.",
          solution: "After a comparison with Ascender, AWX went live on k3s with LDAP/AD sign-in.",
          result: "The team can schedule runs and check each host’s output in one interface.",
          stack: "k3s · AWX Operator · LDAP/AD",
          links: [{ href: `${blog}/dkfz/`, label: "Blog" }],
        },
        {
          kind: "Personal · Open source",
          title: "Searching notes by meaning",
          problem: "Keyword searches missed relevant notes when the search terms differed from the original wording.",
          solution: "An MCP server connects the assistant to both keyword and semantic search in SQLite.",
          result: "The assistant can retrieve notes on the same topic even when the query uses different words.",
          stack: "Node.js · SQLite · multilingual-e5 · MCP",
          links: [{ href: `${gh}/glance-public`, label: "GitHub" }, { href: `${blog}/from-dashboard-to-assistant-backend-glance-with-73-mcp-tools/`, label: "Blog" }],
        },
      ],
    },
    experience: {
      label: "Experience",
      items: [
        {
          period: "2026 – Present", company: "German Cancer Research Center (DKFZ)", href: `${blog}/dkfz/`, role: "IT Specialist for System Integration, ODCF", current: true,
          points: [
            { label: "HPC cluster", text: "support and troubleshooting for W610 with IBM LSF, users, shares and quotas on IBM ESS" },
            { label: "Projects to production", text: "AWX and Ascender on k3s, Bitwarden, Harbor, EasyBuild, per-user CPU and RAM limits" },
            { label: "Identity & logging", text: "LDAP/AD and ADFS login for services, central logging with Loki and Grafana Alloy" },
            { label: "Datacenter", text: "racks, cabling and hosts planned in NetBox, Dell PowerEdge via iDRAC" },
            { label: "GxP validation", text: "risk-based validation of the self-hosted password manager per GAMP 5: requirements, validation plan, IQ/OQ/PQ, work instructions" },
            { label: "Documentation", text: "SOPs for recurring procedures" },
          ],
        },
        { period: "2022 – Jul 2026", company: "German Cancer Research Center (DKFZ)", href: `${blog}/dkfz/`, role: "Apprenticeship, IT Specialist for System Integration (IHK)" },
        { period: "2021 – 2022", company: "Rheingönheim Vögele", role: "Commercial Vehicle Mechanic" },
        { period: "2017 – 2021", company: "Mercedes-Benz Mannheim", role: "Apprenticeship, Automotive Mechatronics Technician" },
        { period: "2013 – 2016", company: "BASF, Porsche, TRW, GRN", role: "Internships: computer science, prototyping, material testing" },
      ],
    },
    blog: { label: "Blog", title: "Latest posts", all: "All posts", locale: "en-GB" },
    contact: {
      label: "Contact",
      text: "Questions about Linux or infrastructure? Email is the quickest way to get in touch.",
      location: "Rhein-Neckar region, near Heidelberg",
      copied: "Copied!",
    },
    footer: { notice: "Legal Notice", privacy: "Privacy" },
  },
  de: {
    meta: {
      title: "Johannes Nguyen | Linux & Infrastrukturautomatisierung",
      description: "Fachinformatiker für Systemintegration (IHK) am DKFZ. Linux, Automatisierung und Kubernetes.",
    },
    nav: { about: "Profil", skills: "Skills", projects: "Projekte", experience: "Werdegang", contact: "Kontakt", skip: "Zum Inhalt springen" },
    langSwitch: { href: "/", label: "EN", aria: "English version" },
    hero: {
      role: "Linux & Infrastrukturautomatisierung",
      location: "Raum Heidelberg",
      projects: "Projekte",
      headlineStart: "Linux-Infrastruktur am ",
      headlineStrong: "Deutschen Krebsforschungszentrum (DKFZ)",
      headlineEnd: ". Die Schwerpunkte liegen auf HPC, Speichersystemen und automatisierten Deployments mit Ansible und Kubernetes.",
      contact: "Kontakt",
      cv: "Lebenslauf (PDF)",
    },
    about: {
      label: "Profil",
      paragraphs: [
        "Fachinformatiker für Systemintegration im ODCF-Team am DKFZ. Zum Alltag gehören die Fehlersuche bei abgebrochenen Rechenjobs, die Speicherverwaltung auf IBM ESS und die Bereitstellung von Diensten mit Ansible.",
        "Die Ausbildung zum Kfz-Mechatroniker prägt bis heute die Fehlersuche. Wie in der Werkstatt geht es darum, den Fehler nachzustellen, die Ursache einzugrenzen und die Lösung zu prüfen.",
      ],
      stats: [
        { to: 11, label: "Racks mit dokumentierter Verkabelung in NetBox" },
        { to: 10, suffix: "+", label: "Arbeitsanweisungen für das Team verfasst" },
        { to: 3, label: "Proxmox-Knoten im Homelab" },
      ],
    },
    skills: {
      label: "Skills",
      groups: skillGroups(true),
    },
    projects: {
      label: "Ausgewählte Projekte",
      problem: "Problem",
      solution: "Umsetzung",
      result: "Ergebnis",
      feature: {
        kind: "Privatprojekt · Homelab",
        title: "Eine private Cloud auf drei Servern",
        intro: "Im Homelab laufen Nextcloud für Dateien, Immich für Fotos und GitLab für Softwareprojekte. Die Konfiguration liegt in Git, damit sich die Dienste auf neuer Hardware wieder einrichten lassen.",
        areas: [
          { id: "provision", label: "Provisionierung", text: "Eigene Ansible-Rollen erstellen und konfigurieren Container und VMs auf Proxmox." },
          { id: "deploy", label: "Deployment", text: "GitLab CI baut Container-Images auf k3s. Ansible aktualisiert nur die betroffenen Dienste." },
          { id: "access", label: "Zugriff", text: "Pangolin trennt öffentliche Dienste von internen Anwendungen im privaten Netz." },
          { id: "backup", label: "Datensicherung", text: "Proxmox sichert Systeme lokal. Restic speichert ausgewählte Daten verschlüsselt außer Haus." },
        ],
        resources: homelabResources(true),
      },
      items: [
        {
          kind: "DKFZ · HPC",
          title: "CPU- und RAM-Limits pro Nutzer",
          problem: "Auf gemeinsam genutzten Cluster-Knoten konnte ein einzelner Nutzer CPU und Arbeitsspeicher vollständig belegen.",
          solution: "Eine Ansible-Rolle richtet PAM so ein, dass jeder Nutzer beim Login einen eigenen systemd-Slice erhält.",
          result: "Im Produktivbetrieb teilen sich alle Prozesse eines Nutzers ein festes CPU- und RAM-Budget.",
          stack: "Ansible · systemd · PAM",
          links: [{ href: `${blog}/per-user-cpu-and-ram-limits-on-shared-cluster-nodes-with-systemd-and-pam/`, label: "Blog" }],
        },
        {
          kind: "DKFZ · GxP",
          title: "Validierung eines Passwortmanagers",
          problem: "Für den regulierten Betrieb brauchte das Team einen Nachweis, dass der Passwortmanager die Anforderungen erfüllt.",
          solution: "Bitwarden nutzt ADFS für die Anmeldung. Der Validierungsplan ordnet die Tests den Anforderungen und Risiken zu.",
          result: "Die erste Validierung wurde im August 2026 freigegeben.",
          stack: "Bitwarden · SAML · GAMP 5 · IQ/OQ/PQ",
        },
        {
          kind: "DKFZ · Automatisierung",
          title: "Ansible-Läufe in AWX verfolgen",
          problem: "Welche Hosts ein Ansible-Lauf erreichte und wo die Logs lagen, war schwer nachzuvollziehen.",
          solution: "Nach einem Vergleich mit Ascender ging AWX auf k3s mit LDAP/AD-Anmeldung in Betrieb.",
          result: "Das Team kann Läufe planen und die Ausgaben für jeden Host direkt in AWX prüfen.",
          stack: "k3s · AWX Operator · LDAP/AD",
          links: [{ href: `${blog}/dkfz/`, label: "Blog" }],
        },
        {
          kind: "Privat · Open Source",
          title: "Notizen nach Inhalt durchsuchen",
          problem: "Die Stichwortsuche übersah passende Notizen, wenn die Suchanfrage andere Begriffe verwendete.",
          solution: "Ein MCP-Server verbindet den Assistenten mit der Stichwortsuche und der semantischen Suche in SQLite.",
          result: "Der Assistent findet passende Notizen auch dann, wenn der genaue Suchbegriff fehlt.",
          stack: "Node.js · SQLite · multilingual-e5 · MCP",
          links: [{ href: `${gh}/glance-public`, label: "GitHub" }, { href: `${blog}/from-dashboard-to-assistant-backend-glance-with-73-mcp-tools/`, label: "Blog" }],
        },
      ],
    },
    experience: {
      label: "Werdegang",
      items: [
        {
          period: "2026 – heute", company: "Deutsches Krebsforschungszentrum (DKFZ)", href: `${blog}/dkfz/`, role: "Fachinformatiker für Systemintegration, ODCF", current: true,
          points: [
            { label: "HPC-Cluster", text: "Support und Troubleshooting für W610 mit IBM LSF, Benutzer, Freigaben und Quotas auf IBM ESS" },
            { label: "Projekte bis zum Produktivbetrieb", text: "AWX und Ascender auf k3s, Bitwarden, Harbor, EasyBuild, CPU- und RAM-Limits pro Benutzer" },
            { label: "Identity & Logging", text: "Anmeldung per LDAP/AD und ADFS, zentrales Logging mit Loki und Grafana Alloy" },
            { label: "Rechenzentrum", text: "Racks, Verkabelung und Hosts in NetBox geplant, Dell PowerEdge per iDRAC" },
            { label: "GxP-Validierung", text: "risikobasierte Validierung des selbst gehosteten Passwortmanagers nach GAMP 5: Anforderungen, Validierungsplan, IQ/OQ/PQ, Arbeitsanweisungen" },
            { label: "Dokumentation", text: "SOPs für wiederkehrende Abläufe" },
          ],
        },
        { period: "2022 – Juli 2026", company: "Deutsches Krebsforschungszentrum (DKFZ)", href: `${blog}/dkfz/`, role: "Ausbildung zum Fachinformatiker für Systemintegration (IHK)" },
        { period: "2021 – 2022", company: "Rheingönheim Vögele", role: "Nutzfahrzeugmechaniker" },
        { period: "2017 – 2021", company: "Mercedes-Benz Mannheim", role: "Ausbildung, Kfz-Mechatroniker" },
        { period: "2013 – 2016", company: "BASF, Porsche, TRW, GRN", role: "Praktika: Informatik, Prototypenbau, Werkstoffprüfung" },
      ],
    },
    blog: { label: "Blog", title: "Neueste Beiträge", all: "Alle Beiträge", locale: "de-DE" },
    contact: {
      label: "Kontakt",
      text: "Interesse an einem Gespräch? Eine kurze E-Mail genügt.",
      location: "Rhein-Neckar-Region, bei Heidelberg",
      copied: "Kopiert!",
    },
    footer: { notice: "Impressum", privacy: "Datenschutz" },
  },
};
