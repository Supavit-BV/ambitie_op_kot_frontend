import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Legend from "@/components/map/Legend";
import { HOTSPOT_LABELS } from "@/lib/map/hotspot-style";

describe("Legend", () => {
  it("shows every hotspot type label", () => {
    render(<Legend />);

    for (const label of Object.values(HOTSPOT_LABELS)) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
  });
});
