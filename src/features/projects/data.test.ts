import { describe, it, expect } from "vitest";
import { projects } from "./data";

const byTitle = (title: string) => projects.find((p) => p.title === title);

describe("projects data", () => {
  it("orders test infrastructure ahead of AI tooling", () => {
    expect(projects.map((p) => p.title)).toEqual([
      "PowerShell Testing Framework",
      "VMware Orchestrator",
      "MetaOrchestrator",
      "ScoutQL",
      "SIGNAL_NOISE",
      "Mr. Robot",
    ]);
  });

  it("states the regression result as a range per cycle", () => {
    const description = byTitle("PowerShell Testing Framework")?.description ?? "";
    expect(description).toContain("50-70% per cycle");
    expect(description).not.toContain("~50%");
  });

  it("MetaOrchestrator description carries no figures", () => {
    expect(byTitle("MetaOrchestrator")?.description).not.toMatch(/\d/);
  });

});
