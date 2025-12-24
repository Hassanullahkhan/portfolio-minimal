import React from "react";

const Skills = () => {
  return (
    <div className="flex flex-col gap-5" id="skills">
      <h2 className="font-bold text-xl">Skills</h2>

      <div className="flex gap-3 flex-wrap">
        <div className="flex flex-col items-start justify-center gap-2"></div>
        <div
          className="py-2 px-5 border-none text-white font-semibold 
        rounded-xl hover:opacity-75 bg-linear-to-r from bg-red-500 to-orange-500"
        >
          HTML
        </div>

        <div
          className="py-2 px-5 border-none text-white font-semibold 
        rounded-xl hover:opacity-75 bg-linear-to-r from bg-sky-300 to-blue-500"
        >
          CSS
        </div>

        <div
          className="py-2 px-5 border-none font-semibold 
        rounded-xl hover:opacity-75 bg-linear-to-r from bg-amber-300 to-yellow-200 text-black"
        >
          JS
        </div>

        <div
          className="py-2 px-5 border-none font-semibold 
        rounded-xl hover:opacity-75 bg-linear-to-r from bg-slate-950 to-gray-500 text-white "
        >
          React
        </div>

        <div
          className="py-2 px-5 border-none font-semibold 
        rounded-xl hover:opacity-75  bg-linear-to-r bg-slate-950 to-gray-500 text-white"
        >
          Tailwind
        </div>
      </div>
    </div>
  );
};

export default Skills;
