import React from "react";
import Carrosel from "../componentes/Carrosel";
import imgProfile from "../assets/imagensHero/Profile.png";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { div, p } from "framer-motion/client";

function Contact() {
  const cursos = [
    {
      date: "2024 - 2024",
      label: "Curso Completo de Design de Interfaces",
    },
    {
      date: "2025 - 2025",
      label: "Formação JAVASCRIPT - Do zero ao avançado",
    },
    {
      date: "2025 - 2025",
      label: "Web Performance In Practice: Master Core Web Vitals & More ",
    },
    {
      date: "2025 - 2025 ",
      label:
        "Formação Frontend: Html, Css, JavaScript, React, TypeScript, Tailwind",
    },
    {
      date: "2025 - 2026",
      label: "Curso Completo de inglês - do nível básico ao nível avançado",
    },
  ];

  const frontend = [
    {
      ability: "Html",
      why: "Estruturação de páginas • SEO semântico • Acessibilidade",
    },
    {
      ability: "Css",
      why: "Estilização de interfaces • Layouts • Animações",
    },
    {
      ability: "JavaScript",
      why: "Interatividade • Manipulação do DOM • Lógica de programação",
    },
    {
      ability: "React",
      why: "Componentes reutilizáveis • Interfaces dinâmicas • SPA",
    },
    {
      ability: "Tailwind CSS",
      why: "Estilização utilitária • Design responsivo",
    },
    {
      ability: "Bootestrap",
      why: "Layouts responsivos • Componentes UI",
    },
    {
      ability: "PrimeReact",
      why: "Componentes UI • Interfaces administrativas",
    },
    {
      ability: "Material UI",
      why: "Componentes • Design de interfaces",
    },
  ];

  const backend = [
    {
      ability: "Node.js",
      why: "Execução JavaScript no servidor • Aplicações server-side",
    },
    {
      ability: "Express.js",
      why: "APIs REST • Rotas • Middleware",
    },
    {
      ability: "JavaScript",
      why: "Lógica de negócio • Processamento de dados",
    },
    {
      ability: "Java",
      why: "Programação orientada a objetos • Desenvolvimento de aplicações",
    },
    {
      ability: "REST API",
      why: "Comunicação entre aplicações • Integração de serviços",
    },
    {
      ability: "Bootestrap",
      why: "Layouts responsivos • Componentes UI",
    },
    {
      ability: "Autenticação",
      why: "Login • Gerenciamento de sessões • Controle de acesso",
    },
    {
      ability: "RBAC",
      why: "Controle de acesso baseado em funções e permissões",
    },
  ];
  return (
    <div className="bg-primary h-[700px] flex flex-col items-start overflow-hidden relative xl:h-[800px]">
      <div className="w-92 mx-auto overflow-x-hidden">
        <Carrosel />
      </div>

      <div className="flex items-center gap-12 w-full justify-center mt-10">
        <div className="relative flex items-center justify-center">
          {/* Foto */}
          <img
            src={imgProfile}
            alt=""
            className="relative z-10 max-w-98 border p-10 rounded-full border-white/40 xl:max-w-122"
          />

          {/* Elementos decorativos */}
          <div className="w-4 h-4 absolute bottom-34 -left-0 rounded-full bg-secondary xl:-left-1 xl:top-68 z-20" />

          <div className="w-3 h-3 absolute bottom-16 right-10 rounded-full bg-secondary xl:right-17 z-20" />

          <div className="w-12 h-12 absolute bottom-70 right-4 rounded-full bg-secondary xl:-right-4 z-20" />
        </div>
        <div className="max-w-92">
          <p className="flex items-center text-sm">
            <span>
              <ChevronRight className="-ml-1 size-4" />
            </span>
            Desenvolvedor Frontend
          </p>
          <h1 className="text-7xl font-bebas">Informações</h1>

          <div className="h-[400px] overflow-y-auto p-4 scroll-text -ml-3 text-white relative">
            <div className="border-r-2 border-secondary h-full absolute left-1/2 translate-x-47" />
            <p>
              {" "}
              Role para baixo para continuar lendo e conhecer um pouco mais da
              minha caminhada como Programador, experiências, estudos,
              formações...
            </p>

            <div className="text-sm mt-8">
              <p className="flex items-center font-bold mb-2">
                <span>
                  <ChevronRight className="-ml-1 size-4" />
                </span>
                Sobre Mim:{" "}
              </p>
              <div className="grid grid-cols-[100px_1fr] gap-y-3 text-sm ml-3">
                <p>Nome:</p>
                <p>Gabriel de Souza</p>

                <p>Idade:</p>
                <p>23 anos</p>

                <p>E-mail:</p>
                <p className="break-all">gabrielsouza65115@gmail.com</p>

                <p>Telefone:</p>
                <p>(21) 972613067</p>

                <p>Idiomas:</p>
                <p>
                  Português - nativo
                  <br />
                  Inglês - intermediário
                </p>
              </div>
              <hr className="my-4 ml-3" />
              <p className="flex items-center font-bold mb-2">
                <span>
                  <ChevronRight className="-ml-1 size-4" />
                </span>
                Sobre Mim:{" "}
              </p>

              <p className="ml-3">
                Sou Desenvolvedor Full-Stack a pouco mais de 3 anos, durante
                esse tempo programando obtive conhecimentos e habilidades
                imprescindíveis e indispensáveis, desde um simples código limpo
                e organizado a desenvolver uma API, implementar serviços como
                EmailJS, criar site utilizando o WordPress, dentre outros.
                Abaixo contém alguns cargos nos quais obtive experiências e
                aprendizados.{" "}
              </p>

              <div className="mt-4 flex flex-col gap-4">
                <section>
                  <p className="flex items-center text-secondary font-light ml-2">
                    <span>
                      <ChevronRight className=" size-4" />
                    </span>
                    2024 - 2025 | Paper Street Softwares{" "}
                  </p>
                  <p className="font-light ml-3">
                    Estagiário Frontend - Iniciado em Fevereiro.{" "}
                  </p>
                </section>
                <section>
                  <p className="flex items-center text-secondary font-light ml-2">
                    <span>
                      <ChevronRight className=" size-4" />
                    </span>
                    2025 - 2026 | Paper Street Softwares
                  </p>
                  <p className="font-light ml-3">
                    Desenvolvedor JavaScript Júnior - Iniciado em Março.{" "}
                  </p>
                </section>
              </div>

              <hr className="my-4 ml-3" />

              <p className="flex items-center font-bold mb-2">
                <span>
                  <ChevronRight className="-ml-1 size-4" />
                </span>
                Meus Estudos:{" "}
              </p>

              <p className="ml-3">
                Atualmente estou cursando Análise e Desenvolvimento de Sistemas
                na Estácio na modalidade EAD (Ensino a Distância), estou
                finalizando o meu último semestre para conclusão. Nesse período
                enquanto eu curso essa faculdade eu comprei alguns cursos para
                agregar mais conhecimento que poderiam vir a acrescentar na
                minha área como desenvolvedor. Cursos sobre otimização de
                páginas, interfaces, idioma dentre outros, todos estarão
                listados abaixo.
              </p>

              <div className="mt-3 flex flex-col gap-4">
                {cursos.map((item, index) => (
                  <div>
                    <p
                      key={index}
                      className="flex items-center font-light ml-2"
                    >
                      <span>
                        <ChevronRight className="text-secondary size-4" />
                      </span>
                      <span className="mr-1 text-secondary truncate w-28">
                        {item.date}
                      </span>
                    </p>
                    <p className="ml-3 text-xs mt-1">{item.label}</p>
                  </div>
                ))}
              </div>

              <hr className="my-4 ml-3" />

              <p className="flex items-center font-bold mb-2">
                <span>
                  <ChevronRight className="-ml-1 size-4" />
                </span>
                Minhas Habilidades:{" "}
              </p>
              <h1 className="ml-3">FrontEnd:</h1>
              <div className="mt-1 flex flex-col gap-4">
                {frontend.map((item, index) => (
                  <div>
                    <p
                      key={index}
                      className="flex items-center font-light ml-2"
                    >
                      <span>
                        <ChevronRight className="text-secondary size-4" />
                      </span>
                      <span className="mr-1 text-secondary truncate w-28">
                        {item.ability}
                      </span>
                    </p>
                    <p className="ml-3 text-xs mt-1">{item.why}</p>
                  </div>
                ))}
              </div>

              <hr className="my-4 ml-3" />

              <h1 className="ml-3">BackEnd:</h1>
              <div className="mt-1 flex flex-col gap-4">
                {backend.map((item, index) => (
                  <div>
                    <p
                      key={index}
                      className="flex items-center font-light ml-2"
                    >
                      <span>
                        <ChevronRight className="text-secondary size-4" />
                      </span>
                      <span className="mr-1 text-secondary truncate w-28">
                        {item.ability}
                      </span>
                    </p>
                    <p className="ml-3 text-xs mt-1">{item.why}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
