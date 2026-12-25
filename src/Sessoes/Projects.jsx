import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight, Globe } from "lucide-react";
import img1 from "../assets/imgs/Projects/Clean_Stock_Desktop.jpeg";
import img2 from "../assets/imgs/Projects/Portfolio.jpeg";
import img3 from "../assets/imgs/Projects/BoardX.jpeg";

function Projects() {
  const [active, setActive] = useState(0);

  const projects = [
    {
      title: "Clean_Stock",
      category: "Aplicação Web",
      description:
        "O sistema possui Register/Login, e conta também com notificações para avisos de atualização, instabilidades e etc. Possuindo gráficos para acompanhamento  em tempo real de entradas e saídas de produtos comprados ou vendidos atualizando a contagem entre Loja e Galpão. ",
      technologies: ["React", "TypeScript", "TailwindCSS", "Supabase"],
      image: img1,
      github: "https://github.com/BiellSouza/Clean_Stock",
      link: "https://clean-stock-murex.vercel.app/",
    },
    {
      title: "Portfólio",
      category: "Portfólio",
      description:
        "Portfólio criado do design ao código por mim mesmo para colocar meus projetos e trabalhos realizados.",
      technologies: ["React", "JavaScript", "TailwindCSS", "Framer Motion"],
      image: img2,
      github: "https://github.com/BiellSouza/Portfolio_Frontend",
      link: "https://portfolio-frontend-virid-ten.vercel.app/",
    },
    {
      title: "BoardX",
      category: "BoardX",
      description:
        "Sistema de gerenciamento de estoque com controle de produtos, movimentações, pedidos e acompanhamento de inventário.",
      technologies: ["React", "JavaScript", "Supabase", "TailwindCSS"],
      image: img3,
      github: "https://github.com/BiellSouza",
      link: "https://board-x-seven.vercel.app/",
    },
  ];

  const nextProject = () => {
    setActive((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setActive((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const getProject = (offset) => {
    return projects[(active + offset + projects.length) % projects.length];
  };

  const positions = [
    { offset: -1, x: -350, scale: 0.88 },
    { offset: 0, x: 0, scale: 1 },
    { offset: 1, x: 350, scale: 0.88 },
  ];

  return (
    <section className="relative overflow-hidden py-20 md:py-28 text-white">
      {/* Fundo decorativo */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: "radial-gradient(#777777 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-12">
        {/* Cabeçalho */}
        <div className="text-center mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="w-8 h-[1px] bg-primary" />

            <p className="text-primary text-xs tracking-[0.3em] uppercase">
              Meu portfólio
            </p>

            <span className="w-8 h-[1px] bg-primary" />
          </div>

          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">
            Meus <span className="text-primary">projetos.</span>
          </h2>

          <p className="text-white/50 text-sm md:text-base mt-5">
            Conheça alguns dos projetos que desenvolvi.
          </p>
        </div>

        {/* Carrossel */}
        <div className="relative h-[550px] md:h-[500px] flex items-center justify-center">
          {/* Cards */}
          {positions.map(({ offset, x, scale }) => {
            const project = getProject(offset);
            const isActive = offset === 0;

            return (
              <motion.article
                key={project.title}
                initial={false}
                animate={{
                  x,
                  scale: isActive ? 1 : scale,
                  opacity: isActive ? 1 : 0.45,
                  filter: isActive ? "brightness(1)" : "brightness(0.45)",
                }}
                transition={{
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  zIndex: isActive ? 10 : 5,
                }}
                className={`
                  absolute left-1/2 top-1/2
                  -translate-x-1/2 -translate-y-1/2
                  w-[80vw] max-w-[400px]
                  rounded-2xl overflow-hidden
                  border
                  ${
                    isActive
                      ? "border-primary/70 shadow-[0_0_25px_rgba(255,207,1,0.18)]"
                      : "border-white/10"
                  }
                  bg-[#080a0e]
                  ${!isActive ? "hidden md:block pointer-events-none" : ""}
                `}
              >
                {/* Imagem */}
                <div className="relative h-[190px] md:h-[205px] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/10" />

                  {/* Conteúdo sobre a imagem */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-5">
                    <span className="text-primary text-[10px] uppercase tracking-[0.25em] mb-3">
                      {project.category}
                    </span>

                    <h3 className="text-xl md:text-2xl font-bold uppercase">
                      {project.title}
                    </h3>

                    <span className="w-10 h-[2px] bg-primary mt-3" />

                    <p className="text-xs text-white/80 mt-3">
                      Projeto em destaque
                    </p>
                  </div>
                </div>

                {/* Informações */}
                <div className="p-5 md:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="text-lg font-semibold">{project.title}</h4>

                    <span className="text-primary text-xs">
                      0{(active + 1).toString()}
                    </span>
                  </div>

                  <p className="text-white/50 text-xs mt-2 leading-relaxed min-h-[55px]">
                    {project.description}
                  </p>

                  {/* Tecnologias */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] text-primary border border-primary/40 rounded-full px-3 py-1.5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-5 mt-5 pt-4 border-t border-white/10">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-xs text-white/70 hover:text-primary transition-colors"
                    >
                      Visualizar projeto
                      <ArrowUpRight size={15} />
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-xs text-white/70 hover:text-primary transition-colors"
                    >
                      <Globe size={15} />
                      GitHub
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}

          {/* Seta esquerda */}
          <button
            onClick={prevProject}
            aria-label="Projeto anterior"
            className="absolute left-0 md:left-2 top-1/2 -translate-y-1/2 z-20
            w-10 h-10 md:w-12 md:h-12 rounded-full
            bg-white/90 text-black flex items-center justify-center
            hover:bg-primary transition-all duration-300"
          >
            <ChevronLeft size={23} />
          </button>

          {/* Seta direita */}
          <button
            onClick={nextProject}
            aria-label="Próximo projeto"
            className="absolute right-0 md:right-2 top-1/2 -translate-y-1/2 z-20
            w-10 h-10 md:w-12 md:h-12 rounded-full
            bg-white/90 text-black flex items-center justify-center
            hover:bg-primary transition-all duration-300"
          >
            <ChevronRight size={23} />
          </button>
        </div>

        {/* Indicadores */}
        <div className="flex items-center justify-center gap-3 mt-5">
          {projects.map((project, index) => (
            <button
              key={project.title}
              onClick={() => setActive(index)}
              aria-label={`Ir para ${project.title}`}
              className={`
                h-2 rounded-full transition-all duration-300
                ${
                  active === index
                    ? "w-9 bg-primary"
                    : "w-2 bg-white/30 hover:bg-white/70"
                }
              `}
            />
          ))}
        </div>

        {/* Contador */}
        <p className="text-center text-white/30 text-[10px] tracking-[0.3em] mt-5">
          {String(active + 1).padStart(2, "0")} /{" "}
          {String(projects.length).padStart(2, "0")}
        </p>
      </div>
    </section>
  );
}

export default Projects;
