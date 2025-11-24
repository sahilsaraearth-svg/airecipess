import React from "react";

const ButtonTwo = ({ btnname }) => {
  return (
    <button className=" cursor-pointer hover:-translate-y-0.75 transition-transform  backdrop-blur-2xl  rounded-2xl  shadow-neutral-300/10 shadow-md py-1 px-6  border-neutral-200 hover:border duration-200 text-neutral-700 text-xs sm:text-lg ">
      {btnname}
    </button>
  );
};

export default ButtonTwo;
