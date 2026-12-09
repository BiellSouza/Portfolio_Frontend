import React from "react";
import Carrosel from "../componentes/Carrosel";
import iconGithub from "../assets/icons/github.svg";
import iconLinkedin from "../assets/icons/linkedin.svg";
import iconInstagram from "../assets/icons/instagram.svg";
import curriculo from "../assets/documents/curriculo.pdf";
import imgProfile from "../assets/imagensHero/Profile.png";
import { ArrowUp, ChevronRight, Download } from "lucide-react";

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

  const iconsContato = [
    {
      icon: iconGithub,
      link: "https://github.com/BiellSouza",
      name: "GitHub",
    },
    {
      icon: iconLinkedin,
      link: "https://www.linkedin.com/in/gabriel-souza-b9945929a",
      name: "LinkedIn",
    },
    {
      icon: iconInstagram,
      link: "https://www.instagram.com/biel.souza.904?evlk=NW5tc2NoOTk4Mzc3",
      name: "Instagram",
    },
  ];
  return (
    <div className="h-[800px] flex flex-col items-start overflow-hidden relative xl:min-h-[900px] bg-secondary w-full">
      <div
        className="absolute inset-0 bg-[#2d2d2d] lg:hidden xl:flex"
        style={{
          clipPath: "polygon(0 0, 25% 0, 55% 100%, 0 100%)",
        }}
      />

      <div
        className="absolute inset-0 bg-[#2d2d2d] xl:hidden"
        style={{
          clipPath: "polygon(0 0, 20% 0, 50% 100%, 0 100%)",
        }}
      />
      <div className="w-[45%] xl:w-[30%] 2xl:max-w-[25%] mx-auto">
        <Carrosel />
      </div>

      <div className="flex items-center gap-12 w-full justify-center mt-10">
        <div className="flex flex-col gap-4">
          <div className="relative flex items-center justify-center">
            {/* Foto */}
            <img
              src={imgProfile}
              alt=""
              className="relative z-10 max-w-98 border p-10 rounded-full border-white/40 xl:max-w-122"
            />

            {/* Elementos decorativos */}
            <div className="w-4 h-4 absolute bottom-34 -left-0 rounded-full bg-secondary xl:-left-1 xl:top-68 z-20" />

            <div className="w-3 h-3 absolute bottom-16 right-10 rounded-full bg-primary xl:right-17 z-20" />

            <div className="w-12 h-12 absolute bottom-70 right-4 rounded-full bg-primary xl:-right-4 z-20" />
          </div>
          <div className="flex items-center gap-6 mt-6 z-10 mx-auto">
            <a href={curriculo} download="curriculo.pdf">
              <button className="text-white text-sm bg-primary border-2 border-secondary cursor-pointer hover:bg-secondary hover:border-primary hover:text-black hover:scale-95 duration-500 transition-all px-2 py-2 rounded-md flex items-center gap-2">
                Baixar Currículo{" "}
                <span>
                  <Download className="size-4" />
                </span>
              </button>
            </a>
            <div className="flex gap-4 xl:gap-3">
              {iconsContato.map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="max-w-10 bg-secondary p-2 rounded-full cursor-pointer hover:scale-95 duration-500 transition-all"
                >
                  <img src={item.icon} alt={item.name} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-92">
          <p className="flex items-center text-sm">
            <span>
              <ChevronRight className="-ml-1 size-4" />
            </span>
            Desenvolvedor Frontend
          </p>
          <h1 className="text-7xl font-bebas">Informações</h1>

          <div className="h-[400px]  border-r-2 border-secondary overflow-y-auto p-4 scroll-text -ml-3 text-blak relative">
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
                Minha Experiência:{" "}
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

      <button
        className="absolute right-4 cursor-pointer hover:scale-95 duration-500 transition-all bottom-4 size-10 bg-primary flex items-center justify-center rounded-full"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
      >
        <ArrowUp className="text-secondary" />
      </button>
    </div>
  );
}

export default Contact;
