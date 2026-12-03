import { describe, expect, it } from "vitest";
import { drivePurpose } from "@/lib/drive-purpose";

describe("drivePurpose", () => {
  it("labels real estate files as a product presentation", () => {
    expect(drivePurpose("real estate.mp4")).toBe("presentation");
    expect(drivePurpose("inmobiliaria/malaga/1113.mp4")).toBe("presentation");
  });

  it("labels conversations as a podcast", () => {
    expect(drivePurpose("Conversaciones bajo la pérgola.mp4")).toBe("podcast");
    expect(drivePurpose("Tess Kurt talking about ronaldo.mp4")).toBe("podcast");
  });

  it("labels reels and vertical cuts as Instagram promotion", () => {
    expect(drivePurpose("reel promo.mp4")).toBe("instagram");
    expect(drivePurpose("vertikal_.mp4")).toBe("instagram");
    expect(drivePurpose("Copy of A-roll centric UGC video.mp4")).toBe("instagram");
  });

  it("falls back to product promo", () => {
    expect(drivePurpose("mypanther.mp4")).toBe("promo");
    expect(drivePurpose("Create Professional Videos With AI.mp4")).toBe("promo");
  });
});
