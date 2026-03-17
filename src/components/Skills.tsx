"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const technologies = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "TypeScript", "HTML", "CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Python", "Express", "FastAPI"],
  },
  {
    category: "Bases de datos",
    items: ["PostgreSQL", "SQL", "MongoDB"],
  },
  {
    category: "Herramientas",
    items: ["Git", "GitHub", "VS Code", "Vercel", "Docker"],
  },
];

export default function Skills() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section id="tecnologias" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <div ref={titleRef} className={`reveal ${titleVisible ? "visible" : ""}`}>
          <h2 className="mb-2 font-mono text-sm text-accent">02.</h2>
          <h3 className="mb-12 text-3xl font-bold">Tecnologías</h3>
        </div>
        <div
          ref={gridRef}
          className={`grid gap-8 sm:grid-cols-2 stagger-children ${gridVisible ? "visible" : ""}`}
        >
          {technologies.map((tech) => (
            <div
              key={tech.category}
              className="rounded-lg border border-border bg-card p-6 transition-colors hover:border-accent/50"
            >
              <h4 className="mb-4 font-mono text-sm font-semibold text-accent">
                {tech.category}
              </h4>
              <div className="flex flex-wrap gap-2">
                {tech.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-background px-3 py-1.5 text-sm text-muted border border-border"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

