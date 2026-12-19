import { useEffect, useState } from "react";
import heroVideo from "@/assets/hero-speed.mp4.asset.json";
import heroPoster from "@/assets/hero-speed-poster.webp.asset.json";
import { shouldPlayHeroVideo } from "@/lib/hero-media";

export function HeroBackground() {
  // SSR and the first hydrated render use only the poster: no unwanted video request.
  const [playVideo, setPlayVideo] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlayVideo(shouldPlayHeroVideo(window.innerWidth, reduced.matches));
    update();
    desktop.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      desktop.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  return playVideo ? (
    <video
      aria-hidden="true"
      src={heroVideo.url}
      poster={heroPoster.url}
      muted
      loop
      autoPlay
      playsInline
      preload="auto"
      width={1600}
      height={900}
      className="h-full w-full object-cover object-right"
    />
  ) : (
    <img src={heroPoster.url} alt="" width={1600} height={900} loading="eager" fetchPriority="high" className="h-full w-full object-cover object-right" />
  );
}