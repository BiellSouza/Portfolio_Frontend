import React, { useState } from "react";
import { ChevronRight, Download } from "lucide-react";
import iconGithub from "../assets/icons/github.svg";
import iconLinkedin from "../assets/icons/linkedin.svg";
import iconInstagram from "../assets/icons/instagram.svg";
import imgProfile from "../assets/imagensHero/Profile.png";

// Import das Logos
import htmlLogo from "../assets/icons/html.svg";
import cssLogo from "../assets/icons/css.svg";
import javascriptLogo from "../assets/icons/javascript.svg";
import reactLogo from "../assets/icons/react.svg";
import nextLogo from "../assets/icons/next.svg";
import tailwindLogo from "../assets/icons/tailwind.svg";
import nodeLogo from "../assets/icons/node.svg";
import figmaLogo from "../assets/icons/figma.svg";

function Hero() {
  const navigation = ["Início", "Serviços", "Trabalhos", "Contato"];
  const iconsContato = [iconGithub, iconLinkedin, iconInstagram];
  const [select, setSelect] = useState("01");
  const numberSlide = ["01", "02", "03"];

  const logos = [
    htmlLogo,
    cssLogo,
    javascriptLogo,
    reactLogo,
    nextLogo,
    tailwindLogo,
    nodeLogo,
    figmaLogo,
  ];

  return (
    <div className="bg-primary h-[700px] flex items-start overflow-hidden relative xl:h-[800px]">
      <div className="bg-secondary h-screen w-20"></div>
      <div>
        <section className="flex items-center justify-between py-6 px-10 w-full ">
          <h1 className="flex items-center gap-1 text-secondary text-3xl">
            <span>
              <ChevronRight />
            </span>
            Portfólio
          </h1>
          <div className="absolute z-10 left-1/2 -translate-x-1/3 flex items-center gap-18 uppercase">
            {navigation.map((item, index) => (
              <div key={index}>
                <a
                  className="text-white text-sm font-extralight cursor-pointer hover:text-secondary duration-500 transition-all"
                  href="#"
                >
                  {item}
                </a>
              </div>
            ))}
          </div>
        </section>
        <section className="flex items-center justify-between w-full px-10 pt-20">
          <div className="w-[45%] xl:w-[50%]">
            <h3 className="flex items-center gap-1 text-secondary text-lg">
              <span>
                <ChevronRight className="size-5" />
              </span>
              Desenvolvedor Frontend
            </h3>
            <h1 className="text-[55px] leading-13 max-w-98 font-medium text-white mt-2 xl:text-[65px] xl:max-w-full xl:leading-16">
              Gabriel de Souza
            </h1>
            <p className="text-[14px] text-white w-full mt-2 xl:text-[22px]">
              Sou especialista em criar experiências digitais elegantes e sou
              proficiente em diversas linguagens de programação e tecnologias.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <button className="text-white bg-primary border-2 border-secondary cursor-pointer hover:bg-secondary hover:border-primary hover:text-black hover:scale-95 duration-500 transition-all px-4 py-2 rounded-md flex items-center gap-2">
                Baixar Currículo{" "}
                <span>
                  <Download className="size-5" />
                </span>
              </button>
              <div className="flex gap-4 xl:gap-8">
                {iconsContato.map((icon, index) => (
                  <button
                    key={index}
                    className="max-w-10 bg-secondary p-2 rounded-full cursor-pointer hover:scale-95 duration-500 transition-all"
                  >
                    <img src={icon} alt="" className="" />
                  </button>
                ))}
              </div>
            </div>
            <section className="w-full mt-8 overflow-visible [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)] xl:w-[60%]">
              <div className="flex animate-slide hover:[animation-play-state:paused]">
                {[0, 1].map((group) => (
                  <div
                    key={group}
                    className="flex shrink-0 items-center gap-4 px-2 py-6"
                  >
                    {logos.map((img, index) => (
                      <img
                        key={`${group}-${index}`}
                        src={img}
                        alt="Tecnologia"
                        className="h-10 w-auto object-contain xl:h-12 transition-transform duration-300 hover:scale-125 hover:z-10 cursor-pointer"
                      />
                    ))}
                  </div>
                ))}
              </div>
            </section>
          </div>
          <div className="relative flex items-center justify-center">
            {/* Círculo de fundo */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/8 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-backgroud xl:h-[950px]" />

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

          <div className="flex gap-3 flex-col z-10">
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
        </section>
      </div>
    </div>
  );
}

export default Hero;
