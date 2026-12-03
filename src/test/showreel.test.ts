import { describe, expect, it } from "vitest";
import { selectShowreel } from "@/lib/showreel";

describe("showreel selection", () => {
  const separate = { desktop: "/wide.mp4", mobile: "/vertical.mp4" };
  it("uses only the vertical file at and below 767px", () => {
    expect(selectShowreel(separate, 375)).toEqual({ src: "/vertical.mp4", vertical: true });
    expect(selectShowreel(separate, 767)).toEqual({ src: "/vertical.mp4", vertical: true });
  });
  it("uses only the desktop file above 767px", () => {
    expect(selectShowreel(separate, 768)).toEqual({ src: "/wide.mp4", vertical: false });
    expect(selectShowreel(separate, 1440)).toEqual({ src: "/wide.mp4", vertical: false });
  });
  it("keeps the shared file and landscape frame on mobile", () => {
    expect(selectShowreel({ desktop: "/same.mp4", mobile: "/same.mp4" }, 375))
      .toEqual({ src: "/same.mp4", vertical: false });
  });
});