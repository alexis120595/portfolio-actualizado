"use client";

import { useTypingEffect } from "@/hooks/useTypingEffect";
import ParticlesBackground from "@/components/ParticlesBackground";

const roles = [
  "Full Stack Developer",
  "Orientado al Backend",
  "Python · Node.js · React",
];

export default function Hero() {
  const typedText = useTypingEffect(roles);

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center justify-center px-6 pt-20"
    >
      <ParticlesBackground />
      <div className="hero-animate mx-auto max-w-3xl text-center">
        <p className="mb-4 font-mono text-sm text-accent">Hola, soy</p>
        <h1 className="mb-4 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          Alexis Villafañe
        </h1>
        <h2 className="mb-6 h-8 text-xl sm:h-10 sm:text-2xl">
          <span className="text-accent">{typedText}</span>
          <span className="typing-cursor">|</span>
        </h2>
        <p className="mx-auto mb-10 max-w-xl text-muted">
          Construyo aplicaciones web robustas con React, Next.js, Node.js,
          Python y PostgreSQL. Me apasiona crear soluciones eficientes y
          escalables.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#proyectos"
            className="rounded-lg bg-accent px-8 py-3 font-medium text-background transition-colors hover:bg-accent-hover"
          >
            Ver proyectos
          </a>
          <a
            href="/cv.pdf"
            download
            className="rounded-lg border border-accent px-8 py-3 font-medium text-accent transition-colors hover:bg-accent hover:text-background"
          >
            Descargar CV
          </a>
          <a
            href="#contacto"
            className="rounded-lg border border-border px-8 py-3 font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            Contactame
          </a>
        </div>
      </div>
    </section>
  );
}
