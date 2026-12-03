import showreelAsset from "@/assets/erejota-showreel.mp4.asset.json";
import mobileShowreelAsset from "@/assets/erejota-showreel-mobile.mp4.asset.json";
import introAsset from "@/assets/intro-cinematic.mp4.asset.json";
import introVerticalAsset from "@/assets/intro-cinematic-vertical.mp4.asset.json";

/** Showreel files. Empty strings render the animated placeholder. */
export const media = {
  showreel: {
    desktop: showreelAsset.url, // 16:9 mp4, 40 s, with audio
    mobile: mobileShowreelAsset.url, // separate 9:16 mobile showreel
    poster: "", // LCP image
  },
  /** Opening animation played once per session before the showreel. */
  intro: {
    desktop: introAsset.url, // 16:9, 6.3 s, no audio
    mobile: introVerticalAsset.url, // 9:16, same clip re-framed
  },
};
