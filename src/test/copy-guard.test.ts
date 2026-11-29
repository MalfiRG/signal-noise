import { describe, it, expect } from "vitest";
import { introText, toolCategories } from "@/features/about/data";
import { categories, tiers } from "@/features/skills/data";
import { projects } from "@/features/projects/data";
import { rangeAreas, rangeHeader } from "@/features/range/data";

function collectStrings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(collectStrings);
  if (value !== null && typeof value === "object") {
    return Object.values(value).flatMap(collectStrings);
  }
  return [];
}

const SOURCES: Record<string, unknown> = {
  about: { introText, toolCategories },
  skills: { categories, tiers },
  projects,
  range: { rangeHeader, rangeAreas },
};

describe.each(Object.entries(SOURCES))("copy guard: %s", (_name, source) => {
  const strings = collectStrings(source);

  it("has strings to check", () => {
    expect(strings.length).toBeGreaterThan(0);
  });

  it("has no em dash or en dash", () => {
    expect(strings.filter((s) => /[\u2013\u2014]/.test(s))).toEqual([]);
  });

  it("has none of the banned self-descriptions", () => {
    expect(strings.filter((s) => /versatile|fast learner|passionate|aiops/i.test(s))).toEqual([]);
  });
});
