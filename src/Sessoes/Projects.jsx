import React, { useState } from "react";
import logo from "../assets/imagensProducts/logo.png";
import star from "../assets/imagensProducts/stars.png";
import logoIcon from "../assets/imagensProducts/logoIcon.png";
import github from "../assets/icons/github.svg";
import { ChevronLeft, ChevronRight, Globe } from "lucide-react";
import prevClean_Stock from "../assets/imagensProducts/videos/prevCleanStock.mov";
import imgPrevClean from "../assets/imagensProducts/imgPrevClean.png";
import projectClean from "../assets/imagensProducts/projectGithub.png";

function Projects() {
  const [select, setSelect] = useState("02");
  const numberSlide = ["01", "02", "03", "04"];
  const tecnologias = ["React", "Tailwind", "Css", "Html", "Figma"];

  return (
    <div className="py-24 bg-backgroud">
      <div className="max-w-[900px] w-full bg-primary h-[600px] relative -translate-y-10 flex mx-auto">
        {" "}
        <div className="bg-terciary w-[32%] h-full p-8">
          <div>
            <img
              src={logo}
              alt="Logo dos projetos desenvolvidos."
              className="w-32 ml-2"
            />
          </div>
          <div className="mt-8 flex flex-col">
            <h1 className="text-4xl font-semibold pb-1 text-center">
              Clean_Stock
            </h1>
            <hr className="w-[95%] mx-auto" />
            <img src={star} alt="" className="w-18 mt-1 ml-1" />
          </div>
          <div className="mt-8 flex flex-col gap-4 items-center w-full">
            <img
              src={projectClean}
              alt=""
              className="w-48 h-26 border border-backgroud "
            />
            <img
              src={imgPrevClean}
              alt=""
              className="w-48 h-25 border border-backgroud"
            />

            <div className="relative mt-4">
              <video
                autoPlay="true"
                muted
                loop
                src={prevClean_Stock}
                className="w-48 h-25 border border-backgroud z-50 relative"
              ></video>
              <div className="absolute border-3 border-backgroud w-[90%] h-32 -bottom-3 left-2.5 z-0" />
            </div>
          </div>
          <img
            src={logoIcon}
            alt=""
            className="absolute right-1/2 translate-x-20 w-98 -translate-y-108"
          />
        </div>
        <div className="bg-secondary h-fit w-fit p-2 rounded-full absolute left-1 -translate-x-7 translate-y-72">
          <ChevronLeft className="size-10" />
        </div>
        <div className="bg-secondary h-fit w-fit p-2 rounded-full absolute right-1 translate-x-7 translate-y-72">
          <ChevronRight className="size-10" />
        </div>
        <div className="absolute left-1/2 translate-x-28 mt-8">
          <h1 className="text-white text-2xl w-72">
            Sistema simples de Estoque{" "}
            <span className="text-secondary">Clean_Stock</span>
          </h1>
          <p className="text-xs text-white mt-2 opacity-80 font-light w-70">
            Sistema demonstrativo de estoque com entrada e saída de produtos
            demonstrando um cálculo de sistema real.
          </p>
          <p className="text-xs text-white mt-4 opacity-80 font-light w-70">
            Projeto desenvolvido com react e tailwind, fora criadas telas no
            seguintes tópicos: Formulários de Registro e Login, Dashboard,
            Produtos, Estoque, Pedidos, Usuários e Configurações. Os formulários
            não estão validando realmente os dados pois foram criados para fins
            demonstrativos sem conexão real com banco de dados.
          </p>
          <h6 className="text-white text-xs font-light opacity-80 mt-10">
            • Tecnologias e Apps
          </h6>
          <div className="flex gap-2 mt-4">
            {tecnologias.map((item, index) => (
              <div className="border border-secondary w-14 text-center px-1 py-1 rounded-full text-[10px] bg-primary text-white">
                {item}
              </div>
            ))}
          </div>
          <div className="mt-4 text-xs flex gap-4">
            <button className="flex items-center gap-2 bg-secondary px-2 h-7 rounded-full w-26 justify-center border-primary cursor-pointer hover:scale-95 duration-500 transition-all">
              Github <img src={github} alt="" className="w-4" />
            </button>
            <button className="flex items-center gap-2 bg-[#323C48] text-secondary border-2 border-secondary px-8 h-7 rounded-full w-auto justify-center cursor-pointer hover:scale-95 duration-500 transition-all">
              Demonstração
              <span>
                <Globe className="size-4" />
              </span>
            </button>
          </div>

          <h6 className="text-white/80 text-xs mt-8 mb-2">Observações:</h6>
          <p className="text-xs text-white opacity-60">
            • Nenhum dado inserido ficará salvo;
          </p>
          <p className="text-xs text-white opacity-60">
            • Possui versão apenas para computador;
          </p>
          <p className="text-xs text-white opacity-60">
            • Não está disponível para celulares ou tablets;
          </p>
          <div className="flex items-center gap-2 mt-2">
            <p className="text-secondary text-xs">Obrigado!</p>
            <hr className="w-full text-secondary" />
          </div>
        </div>
      </div>

      <div className="flex gap-3 z-10 absolute mt-4 -translate-x-36 left-1/2">
        {numberSlide.map((number, index) => (
          <button
            onClick={() => setSelect(number)}
            key={index}
            className={`px-5 py-2 flex cursor-pointer hover:scale-95 transition-all duration-500 rounded-full ${select === number ? "text-black bg-secondary" : "text-white"}`}
          >
            {number}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Projects;
