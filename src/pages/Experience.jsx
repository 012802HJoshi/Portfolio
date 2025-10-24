import React from 'react';

const experiences = [
  {
    company: "Rareprob",
    position: "SDE",
    duration: "03/2024 - Present",
    date: "March 2024",
    description: [
      {
        text: "Spearheaded all web projects and creating, maintaining, and improving multiple company websites",
        icon: "🌐"
      },
      {
        text: "Developed cross-platform web views for Android and iOS, ensuring consistent mobile experience",
        icon: "📱"
      },
      {
        text: "Led website localization for multiple languages, enhancing global reach",
        icon: "🌍"
      },
      {
        text: "Constructed a Node.js socket backend for multiplayer games",
        icon: "🎮"
      }
    ]
  },
  {
    company: "75ways Technologies",
    position: "SDE Intern",
    duration: "12/2023 - 03/2024",
    date: "December 2023",
    description: [
      {
        text: "Worked on complex client projects using TypeScript, React, and Node.js tech stack",
        icon: "⚛️"
      },
      {
        text: "Implemented Role-Based Authentication system and react-i18n for multi-language support",
        icon: "🔐"
      },
      {
        text: "Crafted intuitive multi-step stepper forms improving user experience",
        icon: "🎯"
      }
    ]
  },
  {
    company: "EventDesu",
    position: "Frontend Intern",
    duration: "05/2022 - 08/2022",
    date: "May 2022",
    description: [
      {
        text: "Engineered commercial website frontend using React JS",
        icon: "⚡"
      },
      {
        text: "Optimized page load time through efficient React components",
        icon: "🚀"
      }
    ]
  }
];

const Experience = () => {
  return (
    <div className="w-full bg-[#151515] min-h-screen p-8">
      <div className="max-w-4xl mx-auto pt-[150px]">
        {experiences.map((exp, index) => (
          <React.Fragment key={index}>
            {/* Date Heading */}
            <div className="ps-2 my-2 first:mt-0">
              <h3 className="text-xs font-medium uppercase text-neutral-400">
                {exp.date}
              </h3>
            </div>

            {/* Timeline Item */}
            <div className="flex gap-x-3 relative group rounded-lg hover:bg-white/5 transition-all">
              <div className="z-[1] absolute inset-0" />

              {/* Icon */}
              <div className="relative last:after:hidden after:absolute after:top-0 after:bottom-0 after:start-3.5 after:w-px after:-translate-x-[0.5px] after:bg-neutral-700 after:group-hover:bg-neutral-600">
                <div className="relative z-10 size-7 flex justify-center items-center">
                  <div className="size-2 rounded-full bg-neutral-800 border-2 border-neutral-600 group-hover:border-neutral-500"></div>
                </div>
              </div>

              {/* Content */}
              <div className="grow p-2 pb-8">
                <h3 className="flex gap-x-1.5 font-semibold text-white text-lg">
                  {exp.company}
                </h3>
                <div className="mt-1 text-sm font-medium text-blue-400">
                  {exp.position}
                </div>
                <div className="mt-4 space-y-3">
                  {exp.description.map((desc, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm text-neutral-400 group-hover:text-neutral-300">
                      <span className="text-lg shrink-0">{desc.icon}</span>
                      <span className="pt-0.5">{desc.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default Experience;