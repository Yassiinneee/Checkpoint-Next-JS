// ─────────────────────────────────────────────────────────────
//  lib/data.ts  — Single source of truth for all portfolio data
//  Consumed by getStaticProps / getServerSideProps on each page
// ─────────────────────────────────────────────────────────────

export interface Skill {
  icon: string;
  name: string;
  desc: string;
  tags: { label: string; color: "cyan" | "green" | "purple" }[];
}

export interface SkillBar {
  name: string;
  pct: number;
}

export interface Project {
  type: string;
  name: string;
  desc: string;
  tags: string[];
  category: string[];
  github?: string;
  live?: string;
}

export interface Cert {
  icon: string;
  name: string;
  issuer: string;
  variant: "cisco" | "security" | "aws";
}

export interface CyberPanel {
  title: string;
  items: string[];
}

export const meta = {
  name: "Yassine KLT",
  role: "Network & Software Engineer",
  location: "Sfax, Tunisia",
  email: "yassinekalthoum94@gmail.com",
  github: "https://github.com/Yassiinneee",
  linkedin: "https://www.linkedin.com/in/yassine-kaltoum-b2936518b/",
  available: true,
};

export const typedTitles = [
  "Software Engineer.",
  "Network Architect.",
  "Cybersecurity Expert.",
  "Full-Stack Developer.",
  "Cisco Specialist.",
  "Next.js & React Dev.",
  "Angular Engineer.",
];

export const stats = [
  { num: "5+", label: "Years Experience" },
  { num: "30+", label: "Projects Delivered" },
  { num: "Cisco", label: "Certified Security" },
  { num: "3", label: "Core Frameworks" },
];

export const skills: Skill[] = [
  {
    icon: "⬡",
    name: "Frontend Engineering",
    desc: "Expert-level development of high-performance, accessible web applications with modern frameworks.",
    tags: [
      { label: "Next.js", color: "cyan" },
      { label: "React", color: "cyan" },
      { label: "Angular", color: "cyan" },
      { label: "TypeScript", color: "cyan" },
      { label: "Tailwind", color: "cyan" },
    ],
  },
  {
    icon: "⟁",
    name: "Backend & APIs",
    desc: "Building robust RESTful & GraphQL APIs, microservices architecture, and scalable server infrastructure.",
    tags: [
      { label: "Node.js", color: "green" },
      { label: "Express", color: "green" },
      { label: "Python", color: "green" },
      { label: "PostgreSQL", color: "green" },
      { label: "MongoDB", color: "green" },
    ],
  },
  {
    icon: "◈",
    name: "Network Engineering",
    desc: "Design, configuration, and optimization of enterprise-grade network infrastructure and protocols.",
    tags: [
      { label: "Cisco IOS", color: "purple" },
      { label: "OSPF/BGP", color: "purple" },
      { label: "VLANs", color: "purple" },
      { label: "Firewalls", color: "purple" },
      { label: "SD-WAN", color: "purple" },
    ],
  },
  {
    icon: "⬡",
    name: "DevOps & Cloud",
    desc: "CI/CD pipelines, containerization, and cloud infrastructure management for continuous delivery.",
    tags: [
      { label: "Docker", color: "cyan" },
      { label: "Kubernetes", color: "cyan" },
      { label: "AWS", color: "cyan" },
      { label: "GitHub Actions", color: "cyan" },
    ],
  },
  {
    icon: "⟁",
    name: "Cybersecurity",
    desc: "Penetration testing, vulnerability assessment, threat modeling, and secure system architecture design.",
    tags: [
      { label: "Cisco CyberOps", color: "green" },
      { label: "Wireshark", color: "green" },
      { label: "SIEM", color: "green" },
      { label: "IDS/IPS", color: "green" },
    ],
  },
  {
    icon: "◈",
    name: "System Design",
    desc: "Architecting scalable distributed systems with high availability, fault tolerance, and optimized performance.",
    tags: [
      { label: "Microservices", color: "purple" },
      { label: "Redis", color: "purple" },
      { label: "Load Balancing", color: "purple" },
      { label: "CDN", color: "purple" },
    ],
  },
];

export const skillBars: SkillBar[] = [
  { name: "Next.js / React", pct: 96 },
  { name: "Angular", pct: 90 },
  { name: "Node.js / Backend", pct: 88 },
  { name: "Network Engineering", pct: 93 },
  { name: "Cybersecurity (Cisco)", pct: 91 },
  { name: "DevOps / Cloud", pct: 85 },
];

export const projects: Project[] = [
  {
    type: "Full-Stack · Next.js",
    name: "SecureOps Dashboard",
    desc: "Real-time security operations center dashboard with live network monitoring, threat detection alerts, and automated incident ticketing. Built with Next.js 14 App Router, WebSockets, and Node.js backend.",
    tags: ["Next.js 14", "Node.js", "PostgreSQL", "WebSocket"],
    category: ["nextjs", "security"],
  },
  {
    type: "Enterprise App · Angular",
    name: "Network Topology Mapper",
    desc: "Interactive enterprise network topology visualization tool with real-time device status monitoring, SNMP integration, and automated Cisco IOS configuration backups. Used by 200+ network admins.",
    tags: ["Angular 17", "D3.js", "SNMP", "Cisco API"],
    category: ["angular"],
  },
  {
    type: "Platform · React",
    name: "Zero-Trust Auth Platform",
    desc: "Multi-tenant authentication and authorization platform implementing zero-trust principles. Features MFA, device fingerprinting, anomaly detection, and comprehensive audit logging.",
    tags: ["React", "OAuth 2.0", "Redis", "Docker"],
    category: ["react", "security"],
  },
  {
    type: "Infrastructure · DevSecOps",
    name: "Automated Pen-Test Pipeline",
    desc: "CI/CD-integrated security testing pipeline that runs automated vulnerability scans, OWASP checks, and network penetration tests on every deployment. Generates detailed risk reports.",
    tags: ["Python", "GitHub Actions", "OWASP ZAP", "Nmap"],
    category: ["security"],
  },
  {
    type: "E-Commerce · Next.js",
    name: "High-Performance Storefront",
    desc: "Headless e-commerce platform achieving 99 Lighthouse performance score. SSR/ISR strategies, edge caching, payment integration, and PCI-DSS compliant checkout flow.",
    tags: ["Next.js", "Stripe", "Vercel Edge", "Sanity CMS"],
    category: ["nextjs"],
  },
  {
    type: "SaaS · Angular + Node",
    name: "Enterprise VPN Manager",
    desc: "Centralized VPN policy management system for enterprise Cisco ASA/Firepower deployments. Automated tunnel provisioning, certificate management, and compliance reporting.",
    tags: ["Angular", "Cisco ASA API", "PKI", "MySQL"],
    category: ["angular", "security"],
  },
];

export const certs: Cert[] = [
  { icon: "⬡", name: "CCNA — Routing & Switching", issuer: "Cisco · Verified", variant: "cisco" },
  { icon: "◈", name: "CyberOps Associate", issuer: "Cisco · Verified", variant: "security" },
  { icon: "⬡", name: "CCNA Security", issuer: "Cisco · Verified", variant: "cisco" },
  { icon: "◇", name: "AWS Solutions Architect", issuer: "Amazon Web Services", variant: "aws" },
];

export const cyberPanels: CyberPanel[] = [
  {
    title: "Network Security",
    items: [
      "Cisco ASA & Firepower Firewall configuration & management",
      "VPN design: IPSec, SSL, site-to-site & remote access",
      "Intrusion Detection & Prevention Systems (IDS/IPS)",
      "Network access control with 802.1X & Cisco ISE",
      "Packet analysis & traffic forensics with Wireshark",
      "Secure network segmentation & VLAN architecture",
    ],
  },
  {
    title: "Threat & Incident Response",
    items: [
      "SIEM deployment & correlation rule development",
      "Vulnerability assessment & penetration testing",
      "Malware analysis & reverse engineering fundamentals",
      "Security monitoring & SOC operations",
      "Incident response planning & forensic investigation",
      "Threat intelligence & IOC analysis",
    ],
  },
  {
    title: "Application Security",
    items: [
      "Secure coding practices & OWASP Top 10 mitigation",
      "OAuth 2.0, JWT, and session security implementation",
      "API security hardening & rate limiting strategies",
      "HTTPS/TLS certificate management & pinning",
      "CSRF, XSS, SQLi protection in web applications",
      "Security code review & static analysis",
    ],
  },
  {
    title: "Certifications & Standards",
    items: [
      "Cisco Certified CyberOps Associate (CCCA)",
      "Cisco CCNA — Routing, Switching & Security",
      "ISO 27001 information security awareness",
      "NIST Cybersecurity Framework implementation",
      "PCI-DSS compliance & hardening guidelines",
      "CompTIA Security+ equivalent knowledge",
    ],
  },
];
