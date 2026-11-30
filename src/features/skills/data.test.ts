import { describe, it, expect } from "vitest";
import { categories } from "./data";

const tierOf = (category: string, name: string) =>
  categories.find((c) => c.name === category)?.items.find((i) => i.name === name)?.tier;

describe("Tech Radar data", () => {
  it("orders categories with infrastructure ahead of AI", () => {
    expect(categories.map((c) => c.name)).toEqual([
      "Test Automation & QA",
      "DevOps & Infrastructure",
      "AI & Agentic Systems",
      "Languages",
      "Web & API",
      "Methodology",
    ]);
  });

  it("rates the current stack as strong", () => {
    expect(tierOf("Test Automation & QA", "gRPC Testing")).toBe("strong");
    expect(tierOf("DevOps & Infrastructure", "OpenShift / Kubernetes")).toBe("strong");
    expect(tierOf("DevOps & Infrastructure", "Argo CD / GitOps")).toBe("strong");
    expect(tierOf("DevOps & Infrastructure", "Terraform / IaC")).toBe("strong");
    expect(tierOf("DevOps & Infrastructure", "Google Cloud Platform")).toBe("strong");
  });

  it("lists each skill once", () => {
    const names = categories.flatMap((c) => c.items.map((i) => i.name));
    expect(new Set(names).size).toBe(names.length);
  });
});
