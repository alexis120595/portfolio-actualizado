"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const projects = [
  {
    title: "Vivere Ex Animo",
    description:
      "E-commerce de ropa con catálogo estático, pedidos por WhatsApp, PWA para instalación móvil y diseño responsive con flip cards.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/alexis120595/tienda-de-ropa",
    demo: "https://tienda-de-ropa-gamma.vercel.app/",
  },
  {
    title: "Traductor en PY",
    description:
      "Traductor de videos: le pasas el link del video que quieras traducir, descarga el video y te lo devuelve con subtítulos en español.",
    tech: ["Python"],
    github: "https://github.com/alexis120595/TARDUCTOR-EN-PY",
  },
  {
    title: "TaxiBarber & Sindicato",
    description:
      "Sistema de gestión con generación de códigos QR, modelos de base de datos y templates HTML/CSS personalizados.",
    tech: ["Python", "SQL", "HTML", "CSS"],
    github: "https://github.com/alexis120595/taxibarber-y-sindicato",
  },
];

export default function Projects() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal<HTMLDivElement>({ threshold: 0.05 });

  return (
    <section id="proyectos" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <div ref={titleRef} className={`reveal ${titleVisible ? "visible" : ""}`}>
          <h2 className="mb-2 font-mono text-sm text-accent">03.</h2>
          <h3 className="mb-12 text-3xl font-bold">Proyectos</h3>
        </div>
        <div
          ref={gridRef}
          className={`grid gap-6 stagger-children ${gridVisible ? "visible" : ""}`}
        >
          {projects.map((project) => (
            <div
              key={project.title}
              className="group rounded-lg border border-border bg-card p-6 transition-all hover:border-accent/50 hover:bg-card-hover"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex-1">
                  <h4 className="mb-2 text-xl font-semibold text-foreground group-hover:text-accent transition-colors">
                    {project.title}
                  </h4>
                  <p className="mb-4 text-muted leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-xs text-accent"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-4 shrink-0">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted transition-colors hover:text-accent"
                    aria-label={`Ver código de ${project.title} en GitHub`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted transition-colors hover:text-accent"
                      aria-label={`Ver demo de ${project.title}`}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
