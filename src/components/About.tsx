"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function About() {
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: imageRef, isVisible: imageVisible } = useScrollReveal<HTMLDivElement>({ threshold: 0.3 });

  return (
    <section id="sobre-mi" className="px-6 py-24">
      <div
        ref={sectionRef}
        className={`mx-auto max-w-4xl reveal-left ${isVisible ? "visible" : ""}`}
      >
        <h2 className="mb-2 font-mono text-sm text-accent">01.</h2>
        <h3 className="mb-8 text-3xl font-bold">Sobre mí</h3>
        <div className="grid gap-8 md:grid-cols-[3fr_2fr]">
          <div className="space-y-4 text-muted leading-relaxed">
            <p>
              Soy un desarrollador Full Stack con orientación al backend. Me
              gusta entender cómo funcionan las cosas por debajo y construir
              arquitecturas sólidas que respalden interfaces de usuario limpias
              y funcionales.
            </p>
            <p>
              Trabajo con tecnologías como{" "}
              <span className="text-foreground">Node.js</span>,{" "}
              <span className="text-foreground">Python</span>,{" "}
              <span className="text-foreground">PostgreSQL</span> y{" "}
              <span className="text-foreground">SQL</span> en el backend, y{" "}
              <span className="text-foreground">React</span>,{" "}
              <span className="text-foreground">Next.js</span> y{" "}
              <span className="text-foreground">Tailwind CSS</span> en el
              frontend.
            </p>
            <p>
              Siempre estoy buscando nuevos desafíos y aprendiendo nuevas
              herramientas para mejorar mi stack y entregar mejores productos.
            </p>
          </div>
          <div
            ref={imageRef}
            className={`flex items-start justify-center reveal-right ${imageVisible ? "visible" : ""}`}
          >
            <div className="relative">
              <div className="relative h-64 w-64 overflow-hidden rounded-lg border border-border bg-card">
                <Image
                  src="/profile.jpg"
                  alt="Alexis Villafañe"
                  fill
                  className="object-cover"
                  sizes="256px"
                  priority
                />
              </div>
              <div className="absolute -bottom-3 -right-3 -z-10 h-64 w-64 rounded-lg border-2 border-accent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
