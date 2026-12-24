import { div } from "framer-motion/m";
import React from "react";

function Projects() {
  const services = [
    {
      title: "Desenvolvedor JavaScript Jr.",
      subtitle: "Paper Street Softwares",
      description:
        "Atuação no desenvolvimento de soluções utilizando JavaScript, contribuindo para a implementação e manutenção de funcionalidades e interfaces.",
      data: "2025 - 2026",
    },
    {
      title: "Estagiário Front-End",
      subtitle: "Paper Street Softwares",
      description:
        "Desenvolvimento de interfaces e componentes, com foco em aprendizado prático, organização de código e construção de aplicações web.",
      data: "2024 - 2025",
    },
  ];
  return (
    <div className="text-white pt-10 md:pt-0">
      <div className="flex relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20 md:pt-20 pb-8">
        <div className="text-center lg:text-start w-full lg:max-w-full flex flex-col items-center lg:items-start ">
          {/* Minitag */}
          <div className="flex items-center gap-2 mb-6">
            <span className="w-8 h-[1px] bg-primary" />
            <p className="text-primary text-xs md:text-sm tracking-[0.25em] uppercase">
              Minhas Experiências
            </p>
          </div>

          <div className="flex flex-col gap-10 lg:flex-row w-full">
            {services.map((item, index) => (
              <div className="flex flex-col w-full" key={index}>
                {/* Titulo */}
                <h1 className="text-white text-2xl sm:text-3xl lg:text-3xl xl:text-3xl font-semibold leading-[1.1] tracking-tight">
                  {item.title}
                </h1>

                {/* Descrição */}
                <p className="text-white/60 text-sm md:text-base leading-relaxed mt-2 max-w-xl mx-auto lg:mx-0">
                  {item.subtitle}
                </p>

                <p className="text-white/50 text-sm md:text-base leading-relaxed mt-4 max-w-xl mx-auto">
                  {item.description}
                </p>

                <div className="grid grid-cols-3 items-center w-[80%] lg:w-full text-xs mx-auto mt-2">
                  <div className="border opacity-10 w-full h-fit lg:hidden" />
                  <p>{item.data}</p>
                  <div className="border opacity-10 w-full h-fit lg:hidden" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            
          </div>
        </div>
      </div>
    </div>
  );
}

export default Projects;
