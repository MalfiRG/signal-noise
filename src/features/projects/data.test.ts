import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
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

  it("keeps the field order the stats script rewrites by", () => {
    const source = readFileSync(resolve(__dirname, "data.ts"), "utf-8");
    expect(source).toMatch(
      /github_owner_repo: "MalfiRG\/signal-noise"[\s\S]*?stars: "[^"]*",\s*\n\s*forks: "[^"]*",\s*\n\s*language: "/
    );
  });
});
