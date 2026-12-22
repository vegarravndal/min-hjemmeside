import React from "react";

const Projects = ({ headerHeight = 16 }) => {
  return (
    <section
      id="projects"
      className="section bg-default px-4 py-16 md:px-12"
      style={{ scrollMarginTop: `${headerHeight}px` }}
    >
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="mb-10 text-3xl font-medium text-stone-900">
          Projects
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Prosjekt 1 */}
          <a
            href="https://www.artstation.com/vegarravndal"
            target="_blank"
            rel="noopener noreferrer"
            className="surface-card block rounded-2xl p-7 text-left text-stone-600 transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl hover:shadow-orange-950/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500"
          >
            <h3 className="mb-2 font-semibold text-stone-900">3D Blender Project <span aria-hidden="true" className="ml-2 text-orange-600">↗</span></h3>
            <p>Interactive 3D models and animations showcased via WebGL/Three.js.</p>
          </a>

          {/* Prosjekt 2 */}
          <a
            href="https://vegars-butikk.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="surface-card block rounded-2xl p-7 text-left text-stone-600 transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl hover:shadow-orange-950/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500"
          >
            <h3 className="mb-2 font-semibold text-stone-900">Portfolio Website <span aria-hidden="true" className="ml-2 text-orange-600">↗</span></h3>
            <p>Responsive personal website built with React and Tailwind CSS.</p>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
