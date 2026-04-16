"use client";

import ParticleCanvas from "./ParticleCanvas";
import HeroContent from "./HeroContent";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      <ParticleCanvas />
      <HeroContent />
    </section>
  );
}
