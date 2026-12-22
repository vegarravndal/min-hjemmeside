import React from "react";
import skillsData from "../../data/Skills.json";

const SkillSection = ({ headerHeight = 16 }) => {
  return (
    <section
      id="skills"
      className="section bg-peach-section px-4 py-16 md:px-12"
      style={{ scrollMarginTop: `${headerHeight}px` }}
    >
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="mb-6 text-2xl font-medium text-stone-900 md:text-3xl">
          My Skills
        </h2>

        <p className="mb-10 leading-relaxed text-stone-700">
          Here are some of the technologies I use regularly:
        </p>

        <div className="grid grid-cols-4 gap-6 sm:grid-cols-6 md:grid-cols-8 justify-items-center">
          {skillsData.map((skill, index) => (
            <div
              key={index}
              className="flex min-h-28 w-full flex-col items-center justify-center rounded-2xl border border-white/70 bg-white/75 p-3 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg hover:shadow-orange-950/10"
              title={skill.tooltip || skill.skillName}
            >
              <img
                src={skill.icon}
                alt={skill.skillName}
                className="w-12 h-12 mb-2"
              />
              <span className="text-center text-sm text-stone-700">{skill.skillName}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillSection;
