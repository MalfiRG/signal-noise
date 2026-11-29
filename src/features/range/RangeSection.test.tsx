import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import RangeSection from "./RangeSection";

function renderSection() {
  return render(
    <MemoryRouter>
      <RangeSection />
    </MemoryRouter>
  );
}

describe("RangeSection", () => {
  it("renders four panels in the fixed order", () => {
    const { container } = renderSection();
    const ids = Array.from(container.querySelectorAll('[data-testid^="range-panel-"]')).map((el) =>
      el.getAttribute("data-testid")
    );
    expect(ids).toEqual([
      "range-panel-testing",
      "range-panel-automation",
      "range-panel-devops",
      "range-panel-ai-tooling",
    ]);
  });

  it("has one h2 and four h3 area labels", () => {
    const { container } = renderSection();
    expect(Array.from(container.querySelectorAll("h2")).map((h) => h.textContent)).toEqual(["WHAT I BUILD"]);
    expect(Array.from(container.querySelectorAll("h3")).map((h) => h.textContent)).toEqual([
      "TESTING",
      "AUTOMATION",
      "DEVOPS",
      "AI TOOLING",
    ]);
  });

  it("links each panel to its proof page", () => {
    const { getByTestId } = renderSection();
    const href = (id: string) => getByTestId(`range-link-${id}`).getAttribute("href");
    expect(href("testing")).toBe("/how-i-do-it");
    expect(href("automation")).toBe("/projects");
    expect(href("devops")).toBe("/skills");
    expect(href("ai-tooling")).toBe("/blog");
  });

  it("shows the dated tag on the DevOps panel only", () => {
    const { container, getByTestId } = renderSection();
    const tags = container.querySelectorAll('[data-testid="range-tag"]');
    expect(tags).toHaveLength(1);
    expect(tags[0]?.textContent).toBe("CLOUD-NATIVE STACK: SINCE 2026");
    expect(getByTestId("range-panel-devops").contains(tags[0] ?? null)).toBe(true);
  });

  it("carries one piece of evidence per area", () => {
    const { getByTestId } = renderSection();
    expect(getByTestId("range-panel-testing").textContent).toContain("REST and gRPC");
    expect(getByTestId("range-panel-automation").textContent).toContain("50-70% per cycle");
    expect(getByTestId("range-panel-devops").textContent).toContain("Terraform on Google Cloud");
    expect(getByTestId("range-panel-ai-tooling").textContent).toContain("MetaOrchestrator");
  });

  it("names the section with its terminal line", () => {
    const { getByLabelText } = renderSection();
    expect(getByLabelText("> ls ~/range/")).toBeTruthy();
  });
});
