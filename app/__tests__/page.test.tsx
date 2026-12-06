import { PassThrough } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { describe, expect, test, vi } from "vitest";
import Home from "@/app/page";

const data = vi.hoisted(() => {
  let resolveHotspots!: (value: string[]) => void;
  let resolveShortlists!: (value: string[]) => void;
  return {
    hotspots: new Promise<string[]>((resolve) => {
      resolveHotspots = resolve;
    }),
    shortlists: new Promise<string[]>((resolve) => {
      resolveShortlists = resolve;
    }),
    resolveHotspots: (value: string[]) => resolveHotspots(value),
    resolveShortlists: (value: string[]) => resolveShortlists(value),
  };
});

vi.mock("@/lib/api/hotspots", () => ({
  getHotspots: () => data.hotspots,
  getTalentShortlists: () => data.shortlists,
}));
vi.mock("@/components/map/MapExplorer", () => ({
  default: ({ hotspots, talentShortlists }: { hotspots: string[]; talentShortlists: string[] }) => (
    <div>
      {hotspots.join(",")} {talentShortlists.join(",")}
    </div>
  ),
}));

describe("Home", () => {
  test("GIVEN map data is pending WHEN the homepage renders THEN a loading status is streamed", async () => {
    const sut = <Home />;
    const output = new PassThrough();
    let html = "";
    output.on("data", (chunk) => {
      html += chunk.toString();
    });
    const stream = renderToPipeableStream(sut, { onShellReady: () => stream.pipe(output) });

    await new Promise((resolve) => setTimeout(resolve, 1000));
    const initialHtml = html;
    data.resolveHotspots(["hotspot"]);
    data.resolveShortlists(["shortlist"]);
    await new Promise<void>((resolve) => output.on("end", resolve));

    expect(initialHtml).toContain('role="status"');
    expect(html).toContain("hotspot");
    expect(html).toContain("shortlist");
  });
});
