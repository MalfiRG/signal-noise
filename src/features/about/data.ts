export interface ToolEntry {
  name: string;
  version: string | null;
}

export interface ToolCategory {
  name: string;
  tools: ToolEntry[];
}

export interface SocialLink {
  label: string;
  url: string;
  icon: "github" | "linkedin";
}

export const introText = {
  headline: "ABOUT ME",
  terminal: "> whoami",
  bio: [
    "I build test automation infrastructure: the frameworks, the pipelines, and the environments the tests run in. I started in molecular biology. Most of the science didn't stick, but the methodology did: research, execute, certify.",
    "Right now I test a cloud-native, distributed microservices platform. Python against REST and gRPC services, SQL to check the results, OpenShift and Argo CD underneath, Terraform for the test environments on Google Cloud. Most of that stack I picked up on the job in 2026. Before that I built two test frameworks from scratch, one in Pytest and one in Pester, with the CI pipelines and the vSphere lab they ran on. They cut manual regression time by 50-70% per cycle.",
    "On the side I point the same habits at AI agent tooling. MetaOrchestrator is my multi-agent workspace with model routing, persistent memory, and regression tests for the harness itself. ScoutQL is a job aggregator I run in production. I write about what breaks here.",
  ],
};

export const toolCategories: ToolCategory[] = [
  {
    name: "Test Automation",
    tools: [
      { name: "Pytest", version: null },
      { name: "Pester", version: null },
      { name: "Playwright", version: null },
      { name: "FastAPI", version: null },
      { name: "Postman", version: null },
      { name: "gRPC", version: null },
    ],
  },
  {
    name: "Languages",
    tools: [
      { name: "Python", version: "3.13" },
      { name: "PowerShell", version: "7.x" },
      { name: "TypeScript", version: "5.x" },
      { name: "Bash", version: null },
      { name: "C#", version: "12" },
      { name: "SQL", version: null },
    ],
  },
  {
    name: "CI/CD & DevOps",
    tools: [
      { name: "GitLab CI", version: null },
      { name: "Jenkins", version: null },
      { name: "GitHub Actions", version: null },
      { name: "Argo CD", version: null },
      { name: "Terraform", version: null },
    ],
  },
  {
    name: "Cloud & Virtualization",
    tools: [
      { name: "OpenShift", version: null },
      { name: "Kubernetes", version: null },
      { name: "Docker", version: null },
      { name: "VMware vSphere", version: null },
      { name: "Hyper-V", version: null },
      { name: "AWS", version: null },
      { name: "Azure", version: null },
      { name: "GCP", version: null },
      { name: "On-prem virtualization", version: null },
    ],
  },
  {
    name: "Test Management",
    tools: [
      { name: "JIRA", version: null },
      { name: "TestRail", version: null },
      { name: "Confluence", version: null },
    ],
  },
  {
    name: "AI & Tooling",
    tools: [
      { name: "Claude Code", version: null },
      { name: "Anthropic SDK", version: null },
      { name: "MCP Protocol", version: null },
      { name: "GitHub Copilot", version: null },
      { name: "n8n", version: null },
      { name: "DevTools", version: null },
    ],
  },
];

export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    url: "https://github.com/MalfiRG",
    icon: "github",
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/piotrtarach/",
    icon: "linkedin",
  },
];
