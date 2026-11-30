import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import AboutSection from "./AboutSection";

describe("AboutSection", () => {
  it("renders the cat-block frame with terminal header", () => {
    const { container, getByLabelText } = render(<AboutSection />);
    expect(container.querySelector(".cat-block")).not.toBeNull();
    expect(container.querySelector(".cat-head")).not.toBeNull();
    expect(getByLabelText(/^cat\s*$/)).toBeTruthy();
    expect(getByLabelText(/^~\/profile\.txt$/)).toBeTruthy();
  });

  it("renders all 5 tool categories", () => {
    const { getByText } = render(<AboutSection />);
    expect(getByText("Test Automation")).toBeTruthy();
    expect(getByText("Languages")).toBeTruthy();
    expect(getByText("CI/CD & DevOps")).toBeTruthy();
    expect(getByText("Test Management")).toBeTruthy();
    expect(getByText("AI & Tooling")).toBeTruthy();
  });

  it("renders versioned badges (Python 3.13 example)", () => {
    const { container } = render(<AboutSection />);
    const badges = Array.from(container.querySelectorAll(".badge"));
    const python = badges.find((b) => b.textContent?.includes("Python"));
    expect(python?.querySelector(".ver")?.textContent).toBe("3.13");
  });

  it("toolkit carries the current stack", () => {
    const { container } = render(<AboutSection />);
    const names = Array.from(container.querySelectorAll(".badge")).map((b) => b.textContent?.trim());
    for (const name of ["gRPC", "Argo CD", "Terraform", "OpenShift", "Kubernetes", "VMware vSphere"]) {
      expect(names).toContain(name);
    }
    expect(names).not.toContain("Vmware vSphere");
  });

  it("bio leads with test automation infrastructure", () => {
    const { container } = render(<AboutSection />);
    const paragraphs = Array.from(container.querySelectorAll(".cat-block p:not(.cat-head)")).slice(0, 3);
    expect(paragraphs).toHaveLength(3);
    expect(paragraphs[0]?.textContent).toMatch(/^I build test automation infrastructure:/);
    expect(paragraphs[0]?.textContent).toContain("research, execute, certify");
    expect(paragraphs[1]?.textContent).toContain("50-70% per cycle");
    expect(container.textContent).not.toContain("AI builder");
  });

  it("cat-head meta labels use hyphen-minus", () => {
    const { getByLabelText } = render(<AboutSection />);
    expect(getByLabelText("- 1.2k // utf-8")).toBeTruthy();
    expect(getByLabelText("- versioned")).toBeTruthy();
  });

  it("renders unversioned badges without a .ver span (JIRA example)", () => {
    const { container } = render(<AboutSection />);
    const badges = Array.from(container.querySelectorAll(".badge"));
    const jira = badges.find((b) => b.textContent?.trim() === "JIRA");
    expect(jira).toBeTruthy();
    expect(jira?.querySelector(".ver")).toBeNull();
  });

  it("renders the ASCII separator with aria-hidden", () => {
    const { container } = render(<AboutSection />);
    const sep = container.querySelector(".ascii-div");
    expect(sep).not.toBeNull();
    expect(sep?.getAttribute("aria-hidden")).toBe("true");
    expect(sep?.textContent).toContain("END_OF_FILE");
  });

  it("trailing bio paragraph carries .cursor-blink class", () => {
    const { container } = render(<AboutSection />);
    const paragraphs = container.querySelectorAll(".cat-block p:not(.cat-head)");
    const last = paragraphs[paragraphs.length - 1];
    expect(last.classList.contains("cursor-blink")).toBe(true);
  });
});
