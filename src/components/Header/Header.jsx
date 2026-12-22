import React, { useState, forwardRef } from "react";
import NavBar from "./NavBar";
import HamburgerBar from "./HamburgerBar";

const Header = forwardRef(({ scrollToSection, headerHeight = 76 }, ref) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      ref={ref}
      className="fixed top-0 left-0 z-50 w-full border-b border-stone-200/80 bg-[#fbfaf8]/90 text-stone-800 backdrop-blur-xl"
      style={{ height: `${headerHeight}px` }}
    >
      <div className="mx-auto flex h-full w-full max-w-7xl items-center px-6 lg:px-12">

        <h1
          onClick={() => scrollToSection("home")}
          className="cursor-pointer text-xl font-bold uppercase tracking-wide text-orange-600 transition hover:text-orange-700"
        >
          Vegar Ravndal
        </h1>

        <span className="ml-3 hidden text-sm text-stone-500 sm:block">Frontend · 3D</span>

        <div className="hidden ml-auto md:flex">
          <NavBar scrollToSection={scrollToSection} />
        </div>

        <div className="ml-auto md:hidden">
          <HamburgerBar
            scrollToSection={scrollToSection}
            toggleMenu={() => setMenuOpen(!menuOpen)}
            menuOpen={menuOpen}
          />
        </div>

      </div>
    </header>
  );
});

export default Header;
