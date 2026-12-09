import React from "react";
// Import das Logos
import htmlLogo from "../assets/icons/html.svg";
import cssLogo from "../assets/icons/css.svg";
import javascriptLogo from "../assets/icons/javascript.svg";
import reactLogo from "../assets/icons/react.svg";
import nextLogo from "../assets/icons/next.svg";
import tailwindLogo from "../assets/icons/tailwind.svg";
import nodeLogo from "../assets/icons/node.svg";
import figmaLogo from "../assets/icons/figma.svg";

function Carrosel() {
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
    <div>
      <section className="w-full mt-8 overflow-visible [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)] xl:w-[full]">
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
                  className="h-12 w-auto bg-primary p-1 rounded-sm object-contain xl:h-12 transition-transform duration-300 hover:scale-125 hover:z-10 cursor-pointer"
                />
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Carrosel;
