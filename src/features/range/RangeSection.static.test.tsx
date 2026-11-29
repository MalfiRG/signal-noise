import { describe, it, expect, vi } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

vi.mock("@/lib/motion", () => ({
  useMotionPolicy: vi.fn().mockReturnValue({ tier: "desktop", prefersReducedMotion: true, animationsDisabled: true }),
  useItemVariant: vi.fn().mockReturnValue({}),
}));

import RangeSection from "./RangeSection";

describe("RangeSection with animations disabled", () => {
  it("renders all panels statically", () => {
    const { container } = render(
      <MemoryRouter>
        <RangeSection />
      </MemoryRouter>
    );
    expect(container.querySelectorAll('[data-testid^="range-panel-"]')).toHaveLength(4);
    expect(container.querySelector('[style*="opacity: 0"]')).toBeNull();
  });
});
