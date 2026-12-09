import React, { useState } from "react";
import fotoProfile from "../assets/imagensServices/ProfileServices.jpeg";
import CardsServices from "../componentes/CardsServices";
import number1 from "../assets/imagensServices/One.png";
import number2 from "../assets/imagensServices/Two.png";
import number3 from "../assets/imagensServices/Three.png";
import number4 from "../assets/imagensServices/Four.png";
import number5 from "../assets/imagensServices/Five.png";
import number6 from "../assets/imagensServices/Six.png";

function Services() {
  const [select, setSelect] = useState("02");
  const numberSlide = ["01", "02", "03", "04"];

  const services = [
    {
      number: number1,
      title: "LOREM IPSULUM",
      paragraph: "Descrição do serviço...",
      position: "right-1/2 -translate-x-46 xl:-translate-x-62 translate-y-4",
    },
    {
      number: number2,
      title: "LOREM IPSULUM",
      paragraph: "Descrição do serviço...",
      position:
        "right-1/2 -translate-x-26 xl:-translate-x-42 translate-y-32 xl:translate-y-38",
    },
    {
      number: number3,
      title: "LOREM IPSULUM",
      paragraph: "Descrição do serviço...",
      position:
        "right-1/2 -translate-x-8 xl:-translate-x-14 translate-y-60 xl:translate-y-72",
    },
    {
      number: number4,
      title: "LOREM IPSULUM",
      paragraph: "Descrição do serviço...",
      position: "left-1/2 translate-x-46 xl:translate-x-62 translate-y-4",
    },
    {
      number: number5,
      title: "LOREM IPSULUM",
      paragraph: "Descrição do serviço...",
      position:
        "left-1/2 translate-x-26 xl:translate-x-42 translate-y-32 xl:translate-y-38",
    },
    {
      number: number6,
      title: "LOREM IPSULUM",
      paragraph: "Descrição do serviço...",
      position:
        "left-1/2 translate-x-8 xl:translate-x-14 translate-y-60 xl:translate-y-72",
    },
  ];
  return (
    <div className="relative">
      <div className="h-[300px] bg-secondary"></div>
      <h1 className="absolute text-6xl text-backgroud font-bebas left-1/2 translate-x-58 xl:translate-x-68 -translate-y-22">
        Serviços
      </h1>
      <div className="absolute left-1/2 -translate-x-1/2 -translate-y-60 rounded-full bg-secondary w-100 h-100 xl:w-120 xl:h-120" />
      <div className="absolute left-1/2 -translate-x-1/2 -translate-y-40 p-4 border-2 rounded-full border-backgroud">
        <img
          src={fotoProfile}
          alt=""
          className="w-52 h-52 xl:w-72 xl:h-72 object-top object-cover rounded-full"
        />
      </div>

      {services.map((service) => (
        <div
          key={service.number}
          className={`absolute z-20 ${service.position}`}
        >
          <CardsServices
            imgNumber={service.number}
            title={service.title}
            paragraph={service.paragraph}
          />
        </div>
      ))}

      <div className="h-[500px] bg-primary"></div>

      <div className="flex gap-3 z-10 absolute -translate-y-25 xl:-translate-y-[70px] 2xl:-translate-y-[60px] -translate-x-36 left-1/2">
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

export default Services;
