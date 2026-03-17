"use client";

import { useState, type FormEvent } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Contacto desde portfolio - ${formData.name}`
    );
    const body = encodeURIComponent(
      `Nombre: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:alenegro0512@gmail.com?subject=${subject}&body=${body}`;
  }

  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="contacto" className="px-6 py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-2xl text-center reveal-scale ${isVisible ? "visible" : ""}`}
      >
        <h2 className="mb-2 font-mono text-sm text-accent">04.</h2>
        <h3 className="mb-4 text-3xl font-bold">Contacto</h3>
        <p className="mb-10 text-muted">
          ¿Tenés un proyecto en mente o querés trabajar juntos? No dudes en
          escribirme.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm text-muted">
                Nombre
              </label>
              <input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full rounded-lg border border-border bg-card px-4 py-3 text-foreground placeholder:text-muted/50 focus:border-accent focus:outline-none"
                placeholder="Tu nombre"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm text-muted"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full rounded-lg border border-border bg-card px-4 py-3 text-foreground placeholder:text-muted/50 focus:border-accent focus:outline-none"
                placeholder="tu@email.com"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="message"
              className="mb-1.5 block text-sm text-muted"
            >
              Mensaje
            </label>
            <textarea
              id="message"
              required
              rows={5}
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full rounded-lg border border-border bg-card px-4 py-3 text-foreground placeholder:text-muted/50 focus:border-accent focus:outline-none resize-none"
              placeholder="¿En qué puedo ayudarte?"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-accent px-8 py-3 font-medium text-background transition-colors hover:bg-accent-hover sm:w-auto"
          >
            Enviar mensaje
          </button>
        </form>
      </div>
    </section>
  );
}
