import React from "react";
import LangSwitch from "./LangSwitch";
import Logo from "./Logo";
import IconsBar from "./IconsBar";
import NavMenu from "./NavMenu";
import DarkModeToggle from "../DarkModeToggle";

const Navbar = () => {
  return (
    <header className="header sticky-top bg-white border-bottom">
      {/* Topbar */}
      <div className="topbar container-fluid d-flex justify-content-between align-items-center py-2">
        <LangSwitch />
        <Logo />

        {/* زر الوضع الداكن + الأيقونات */}
        <div className="d-flex align-items-center gap-3">
          <DarkModeToggle />
          <IconsBar />
        </div>
      </div>

      {/* Main Navigation */}
      <div className="main-nav container-fluid d-flex align-items-center">
        <NavMenu />
      </div>
    </header>
  );
};

export default Navbar;
