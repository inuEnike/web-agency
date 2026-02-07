import React from "react";

const Button = ({ text, onClick }: IBtn) => {
  return (
    <button
      onClick={onClick}
      className="bg-linear-to-bl from-tetiary to-pink-500 text-foreground w-35 h-10.5 text-sm font-semibold rounded-md hover:scale-110 ease-in-out transition-transform duration-500 cursor-pointer shadow-tetiary shadow-sm"
    >
      {text}
    </button>
  );
};

export default Button;
