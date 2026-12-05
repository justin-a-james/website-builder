// Keep the poster on phones and for visitors who request reduced motion.
export function shouldPlayHeroVideo(viewportWidth: number, reducedMotion: boolean) {
  return viewportWidth >= 768 && !reducedMotion;
}