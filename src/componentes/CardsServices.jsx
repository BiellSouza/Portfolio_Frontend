import React from "react";

function CardsServices({ imgNumber, title, paragraph, video }) {
  return (
    <div className="bg-secondary max-w-92 rounded-full py-3 px-6 2xl:py-6 2xl:px-8">
      <div className="flex gap-4 items-center justify-between text-backgroud">
        <img src={imgNumber} className="w-12 2xl:w-auto" alt="" />
        <div className="h-18">
          <h1 className="font-bebas text-xl xl:text-2xl">{title}</h1>
          <p className="text-xs -translate-y-1 font-light max-w-42">
            {paragraph}
          </p>
        </div>
        <div className="w-14 h-14 2xl:w-20 2xl:h-18 rounded-lg bg-backgroud" />
        {/* <div className="w-20 h-18 rounded-lg">{video}</div> */}
      </div>
    </div>
  );
}

export default CardsServices;
