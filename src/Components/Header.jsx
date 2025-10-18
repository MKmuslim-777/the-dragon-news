import React from "react";
import logo from "../assets/logo.png";

const Header = () => {
  return (
    <div className="flex justify-center flex-col items-center gap-3 mt-3">
      <img src={logo} className="w-[450px]" alt="" />
      <p className="text-accent">Journalism Without Fear or Favour</p>
    </div>
  );
};

export default Header;
