import React from "react";
import Navbar from "../componentes/Navbar";
import {
  Mouse,
  ChevronDown,
  ArrowUpRight,
  Download,
  Sparkles,
  Code2,
} from "lucide-react";

import imgProfile from "../assets/imgs/Profile.png";
import curriculo from "../assets/documents/curriculo.pdf";

function About() {
  return (
    <main
      id="inicio"
      className="relative min-h-screen overflow-hidden bg-backgroud border-b border-primary"
    >
      {/* <Navbar /> */}

      {/* Elementos decorativos */}
      <div className="absolute top-20 -left-40 w-80 h-80 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <section className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-10 md:pt-20 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-20">
          {/* FOTO */}
          <div className="relative flex justify-center items-center order-1 lg:order-2">
            <div className="absolute w-64 h-64 md:w-80 md:h-80 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative">
              {/* Círculo decorativo */}
              <div className="absolute -inset-3 border border-primary/40 rounded-full" />

              <div className="absolute -inset-6 border border-white/10 rounded-full" />

              {/* Imagem */}
              <div className="relative w-48 h-48 sm:w-60 sm:h-60 lg:w-80 lg:h-80 xl:w-90 xl:h-90 rounded-full overflow-hidden border-2 border-primary shadow-[0_0_40px_rgba(255,207,1,0.12)]">
                <img
                  src={imgProfile}
                  alt="Gabriel de Souza"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Elemento flutuante */}
              <div className="absolute -bottom-3 -right-5 md:right-0 flex items-center gap-2 bg-[#252525] border border-white/10 rounded-full px-4 py-3 shadow-xl">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-white text-xs">Desenvolvedor Web</span>
              </div>
            </div>
          </div>

          {/* CONTEÚDO */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 md:order-1">
            {/* Identificação */}
            <div className="flex items-center gap-2 mb-5">
              <span className="w-8 h-[1px] bg-primary" />
              <p className="text-primary text-xs md:text-sm tracking-[0.25em] uppercase">
                Desenvolvedor Front-End
              </p>
            </div>

            {/* Título */}
            <h1 className="text-white text-4xl sm:text-5xl lg:text-4xl xl:text-5xl font-semibold leading-[1.1] tracking-tight">
              Transformando ideias em{" "}
              <span className="text-primary">experiências digitais.</span>
            </h1>

            {/* Descrição */}
            <p className="text-white/60 text-sm md:text-base leading-relaxed mt-6 max-w-xl">
              Olá, sou{" "}
              <span className="text-white font-medium">Gabriel de Souza</span>,
              desenvolvedor Front-End apaixonado por tecnologia, design e
              desenvolvimento de interfaces modernas, intuitivas e funcionais.
            </p>

            <p className="text-white/50 text-sm md:text-base leading-relaxed mt-4 max-w-xl">
              Meu objetivo é transformar ideias em soluções digitais, unindo
              estética, desempenho e usabilidade em cada projeto.
            </p>

            {/* Tecnologias */}
            <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-7">
              {["React", "JavaScript", "Tailwind CSS", "HTML & CSS"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="text-white/70 text-xs border border-white/10 bg-white/[0.03] rounded-full px-3 py-2 hover:border-primary/50 hover:text-primary transition-all duration-300"
                  >
                    {tech}
                  </span>
                ),
              )}
            </div>

            {/* Botões */}
            <div className="flex flex-col sm:flex-row gap-3 mt-9 w-full sm:w-auto">
              <a
                href="https://github.com/BiellSouza"
                target="_blank"
                className="group flex items-center justify-center gap-3 bg-primary text-black px-6 py-3 rounded-full text-sm font-medium hover:scale-105 transition-all duration-300"
              >
                Explorar projetos
                <ArrowUpRight className="size-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>

              <a
                href={curriculo}
                download
                className="flex items-center justify-center gap-3 border border-white/20 text-white px-6 py-3 rounded-full text-sm hover:border-primary hover:text-primary transition-all duration-300"
              >
                <Download className="size-4" />
                Baixar currículo
              </a>
            </div>

            {/* Rodapé de conteúdo */}
            <div className="flex items-center gap-3 mt-10">
              <Code2 className="text-primary size-5" />
              <span className="text-white/40 text-xs tracking-wider">
                CRIANDO EXPERIÊNCIAS DIGITAIS
              </span>
            </div>
          </div>
        </div>

        {/* SCROLL INDICATOR */}
        <div className="flex flex-col items-center mt-16 md:mt-20">
          <div className="relative flex flex-col items-center">
            <Mouse className="size-7 text-white/60" />

            <div className="relative h-9 w-6 overflow-hidden flex flex-col items-center">
              <ChevronDown className="scroll-arrow size-5 text-primary" />
              <ChevronDown className="scroll-arrow size-5 text-primary -mt-2" />
            </div>
          </div>

          <span className="text-[9px] text-white/40 tracking-[0.3em] mt-2">
            SCROLL TO EXPLORE
          </span>
        </div>
      </section>
    </main>
  );
}

export default About;
