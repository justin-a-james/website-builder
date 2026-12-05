import { describe, expect, it } from "vitest";
import { shouldPlayHeroVideo } from "@/lib/hero-media";

describe("Hero video playback policy", () => {
  it("keeps the poster on screens narrower than 768px", () => {
    expect(shouldPlayHeroVideo(375, false)).toBe(false);
    expect(shouldPlayHeroVideo(767, false)).toBe(false);
  });

  it("allows playback from 768px upward", () => {
    expect(shouldPlayHeroVideo(768, false)).toBe(true);
    expect(shouldPlayHeroVideo(1280, false)).toBe(true);
  });

  it("always keeps the poster when reduced motion is preferred", () => {
    expect(shouldPlayHeroVideo(375, true)).toBe(false);
    expect(shouldPlayHeroVideo(768, true)).toBe(false);
    expect(shouldPlayHeroVideo(1280, true)).toBe(false);
  });
});