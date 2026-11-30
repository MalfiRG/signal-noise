export type RangeAreaId = "testing" | "automation" | "devops" | "ai-tooling";

export interface RangeArea {
  id: RangeAreaId;
  label: string;
  evidence: string;
  chips: string[];
  link: { label: string; to: string };
  tag?: string;
}

export const rangeHeader = {
  terminal: "> ls ~/range/",
  headline: "WHAT I BUILD",
};

export const rangeAreas: RangeArea[] = [
  {
    id: "testing",
    label: "TESTING",
    evidence:
      "Backend tests against REST and gRPC services, with computed results checked in SQL. When something fails, I trace it across service and infrastructure layers until I know which one is at fault.",
    chips: ["Python", "Pytest", "REST", "gRPC", "SQL"],
    link: { label: "HOW I DO IT", to: "/how-i-do-it" },
  },
  {
    id: "automation",
    label: "AUTOMATION",
    evidence:
      "Two test frameworks built from scratch, one in Pytest and one in Pester, plus the pipelines that run them. Manual regression time went down by 50-70% per cycle.",
    chips: ["Pytest", "Pester", "GitLab CI", "Jenkins"],
    link: { label: "PROJECTS", to: "/projects" },
  },
  {
    id: "devops",
    label: "DEVOPS",
    evidence:
      "Services on OpenShift delivered through Argo CD, test environments provisioned with Terraform on Google Cloud. Before that, vSphere labs built from bare hosts.",
    chips: ["OpenShift", "Kubernetes", "Argo CD", "Terraform", "GCP", "vSphere"],
    link: { label: "TECH RADAR", to: "/skills" },
    tag: "CLOUD-NATIVE STACK: SINCE 2026",
  },
  {
    id: "ai-tooling",
    label: "AI TOOLING",
    evidence:
      "MetaOrchestrator is my multi-agent workspace with model routing, persistent memory, and regression tests for the harness itself.",
    chips: ["Claude Code", "MCP", "Python"],
    link: { label: "BLOG", to: "/blog" },
  },
];
