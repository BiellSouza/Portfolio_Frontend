import React, { useState } from "react";

function NumbersComponent() {
  const [select, setSelect] = useState("01");
  const numberSlide = ["01", "02", "03", "04"];
  return (
    <div className="flex gap-3 lg:flex-col z-10">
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
  );
}

export default NumbersComponent;
