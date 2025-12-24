import React from "react";
import project1 from "../../public/project-1.png";
import project2 from "../../public/project-2.png";
import project3 from "../../public/project-3.png";

const Projects = () => {
  return (
    <div className="space-y-5 pt-10">
      <h1 className="font-bold text-4xl sm:text-5xl md:text-6xl text-center">
        <span className="bg-linear-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
          My Project
        </span>
      </h1>

      <h3 className="font-medium">
        I've built everything from simple websites to advanced web apps. Here
        are some of the projects I'm most proud of.
      </h3>

      <div className="flex flex-col items-center justify-center space-y-5">
        <div className="sm:flex gap-5 space-y-5 sm:space-y-0">
          <div
            className="flex flex-col items-baseline 
          text-left gap-2 max-w-75 border border-gray-200 
           rounded-lg p-5 hover:shadow-xl transition-all 
           duration-300 cursor-pointer hover:-translate-y-1"
          >
            <img src={project1} alt="" className="w-75 rounded-md" />
            <h3 className="text-lg font-bold">Project1</h3>
            <span className="text-sm text-gray-500 font-semibold">
              Jan 2024 - Feb 2024
            </span>
            <p className="text-xs mt-2 text-gray-400 font-medium max-w-64">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo,
              pariatur? Numquam, natus odio eum molestias, itaque praesentium
              atque reiciendis dolorum asperiores beatae error magni adipisci
              deleniti sequi amet eaque laborum!
            </p>

            <div className="flex gap-3 text-xs mt-2">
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
            </div>
          </div>

          <div
            className="flex flex-col items-baseline 
          text-left ga-2 max-w-75 border border-gray-200
           rounded-lg p-5 hover:shadow-xl transition-all 
           duration-300 cursor-pointer hover:-translate-y-1"
          >
            <img src={project2} alt="" className="w-75 rounded-md" />
            <h3 className="text-lg font-bold">Project2</h3>
            <span className="text-sm text-gray-500 font-semibold">
              Jan 2025 - Feb 2026
            </span>
            <p className="text-xs mt-2 text-gray-400 font-medium max-w-64">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo,
              pariatur? Numquam, natus odio eum molestias, itaque praesentium
              atque reiciendis dolorum asperiores beatae error magni adipisci
              deleniti sequi amet eaque laborum!
            </p>

            <div className="flex gap-3 text-xs mt-2">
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
            </div>
          </div>

          <div
            className="flex flex-col items-baseline 
          text-left ga-2 max-w-75  border border-gray-200
           rounded-lg p-5 hover:shadow-xl transition-all 
           duration-300 cursor-pointer hover:-translate-y-1"
          >
            <img src={project3} alt="" className="w-75 rounded-md" />
            <h3 className="text-lg font-bold">Project1</h3>
            <span className="text-sm text-gray-500 font-semibold">
              Jan 2026 - Feb 2027
            </span>
            <p className="text-xs mt-2 text-gray-400 font-medium max-w-64">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo,
              pariatur? Numquam, natus odio eum molestias, itaque praesentium
              atque reiciendis dolorum asperiores beatae error magni adipisci
              deleniti sequi amet eaque laborum!
            </p>

            <div className="flex gap-3 text-xs mt-2">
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
