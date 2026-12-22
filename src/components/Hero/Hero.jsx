import React from "react";

const Hero = ({ scrollToSection, headerHeight = 64 }) => {
  return (
    <section
      id="home"
      className="section bg-hero relative flex w-full items-center overflow-hidden px-6 pb-12 pt-28 md:px-12 md:pt-32"
      style={{
        minHeight: "min(760px, 82vh)",
        scrollMarginTop: `${headerHeight}px`,
      }}
    >
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="max-w-xl py-8">
          <p className="mb-5 font-semibold uppercase tracking-[0.18em] text-orange-600">Vegar Ravndal</p>
          <h1 className="mb-6 text-5xl font-bold leading-[1.08] tracking-tight text-stone-900 sm:text-6xl lg:text-7xl">
            Frontend developer <span className="text-orange-600">&amp; 3D creator</span>
          </h1>

          <p className="mb-8 max-w-lg text-lg leading-relaxed text-stone-600 sm:text-xl">
            I build engaging web experiences and create interactive 3D work.
          </p>

          <button
            onClick={() => scrollToSection("contact")}
            className="inline-flex cursor-pointer items-center rounded-full bg-orange-500 px-7 py-3 text-lg font-semibold text-white transition hover:bg-orange-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600"
          >
            Get in touch <span aria-hidden="true" className="ml-3">↗</span>
          </button>
        </div>

        <div className="hero-art mx-auto aspect-[1.2/1] w-full max-w-2xl lg:aspect-[1.25/1]">
          <img src="/assets/logo.jpg" alt="Vegar Ravndal monogram logo" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
