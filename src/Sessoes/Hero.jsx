import React from "react";
import { ArrowDown } from "lucide-react";

function Hero() {
  return (
    <section
      id="inicio"
      className="min-h-screen px-5 py-6 flex flex-col justify-between items-center text-center"
    >
      {/* Topo */}
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        <p className="text-primary textMain tracking-[0.3em] uppercase">
          Welcome to my portfolio
        </p>
      </div>

      {/* Conteúdo principal */}
      <div className="flex flex-col items-center w-full">
        <span className="text-white/40 text-xs tracking-[0.5em] uppercase mb-4">
          Desenvolvedor Web
        </span>

        <h1 className="text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight">
          Gabriel
          <span className="text-primary">.</span>
        </h1>

        <div className="w-24 h-px bg-primary my-6" />

        <p className="text-primary textMain tracking-wide">
          Desenvolvedor Full Stack
        </p>

        <p className="text-white/50 text-sm max-w-[300px] mt-4 leading-relaxed">
          Transformando ideias em experiências digitais através da tecnologia e
          criatividade.
        </p>

        {/* Scroll */}
        <a
          href="/sobre"
          aria-label="Ir para a seção sobre"
          className="border border-primary w-12 h-12 flex items-center justify-center rounded-full mt-10 text-primary hover:bg-primary hover:text-black transition-all duration-300 animate-bounce"
        >
          <ArrowDown size={20} />
        </a>
      </div>

      {/* Rodapé */}
      <p className="text-primary/60 text-[10px] tracking-[0.25em] uppercase">
        © 2026 — All rights reserved
      </p>
    </section>
  );
}

export default Hero;
