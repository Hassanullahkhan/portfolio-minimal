import React from "react";
import image1 from "../../public/education-1.png";
import image2 from "../../public/education-2.png";
import image3 from "../../public/education-3.png";

const Education = () => {
  return (
    <div className="space-y-3" id="education">
      <h2 className="text-xl font-bold">Education</h2>

      <div className="flex items-center gap-5">
        <img
          src={image1}
          alt=""
          className="w-14 rounded-full border border-gray-300"
        />

        <div className="flex items-center justify-between flex-1">
          <div className="flex flex-col">
            <h3 className="font-semibold">Company 2</h3>
            <span className="font-medium text-gray-500 text-sm">
              internship
            </span>
          </div>

          <div className="text-gray-400">May 2011 - August 2024</div>
        </div>
      </div>

      <div className="flex items-center gap-5">
        <img
          src={image2}
          alt=""
          className="w-14 rounded-full border border-gray-300"
        />

        <div className="flex items-center justify-between flex-1">
          <div className="flex flex-col">
            <h3 className="font-semibold">Company 3</h3>
            <span className="font-medium text-gray-500 text-sm">
              internship
            </span>
          </div>

          <div className="text-gray-400">May 2011 - August 2024</div>
        </div>
      </div>

      <div className="flex items-center gap-5">
        <img
          src={image3}
          alt=""
          className="w-14 rounded-full border border-gray-300"
        />

        <div className="flex items-center justify-between flex-1">
          <div className="flex flex-col">
            <h3 className="font-semibold">Company 4</h3>
            <span className="font-medium text-gray-500 text-sm">
              internship
            </span>
          </div>

          <div className="text-gray-400">May 2011 - August 2024</div>
        </div>
      </div>
    </div>
  );
};

export default Education;
