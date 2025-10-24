import React from 'react';
import { MdEmail } from "react-icons/md";
import { FaLinkedin,FaGithub, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Resume = () => {
  const sections = [
    {
      title: "Experience",
      positions: [
        {
          role: "Software Developer Engineer",
          company: "Rareprob Solution",
          icon: "🌍",
          duration: "1 years ",
          date: "(Mar 2023 - present)",
          points: [
            "Developed and maintained all companies Web Projects using React, TypeScript and Redux",
            "Created a Node.js socket backend for multiplayer games, enhancing real-time interactions",
            "Built a blog portal with MERN, providing an interface for content writers",
            "Redesigned Amez games website, driving user growth from 302K to 1.7M active users"
          ]
        },
        {
          role: "SDE Intern",
          company: "75way Technologies",
          icon: "⚪",
          duration: "3 months",
          date: "(Dec 2022 - Mar 2023)",
          points: [
            "Worked on companies client projects using TypeScript, React, and Node.js tech stack",
            "Implemented Role-Based Authentication system",
            "React-i18n for comprehensive multi-language support"
          ]
        },
        {
          role: "Front-end Intern",
          company: "EventDesu",
          icon: "Ⓩ",
          duration: "3 months",
          date: "(Jun 2022 - Aug 2022)",
          points: [
            "Improved commercial website frontend using React JS, focusing on performance optimization.",
            "Implemented React Router for seamless single-page application navigation"
          ]
        }
      ]
    },
  ];

  const projects = [
    {
      name: "Blog Website",
      icon: "📝",
      description: "Engineered full-stack blog platform using MERN stack (MongoDB, Express.js, React.js, Node.js)"
    },
    {
      name: "Job Recommender System",
      icon: "⭐",
      description: "Users can create a profile, select their job interests, Users receive email notifications about new job openings based on their selected interests"
    },
    {
      name: "Google Docs Clone",
      icon: "📄",
      description: "Developed collaborative text editor with real-time formatting capabilities using MERN stack and Socket.io"
    }
  ];

  return (
    <div className="bg-black text-gray-300 p-8 min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Harshit Joshi</h1>
            <div className="sm:flex gap-4 text-sm mb-4">
              <div className="text-green-400">1+ years of experience</div>
              <div className="text-purple-400">B.Tech CSE 24</div>
            </div>
            <div className="sm:flex items-center gap-2 text-sm">
                <div>
                <span className="text-yellow-400">💪</span>
                <span>React, TypeScript, Express, MERN, </span>
                </div>
              <div>
              <span className="text-gray-600">+ </span>
              <span className="text-gray-500">Java, Linux, MySQL</span>
              </div>
             
            </div>
          </div>
          
        </div>

        {/* Experience Sections */}
        {sections.map((section, idx) => (
          <div key={idx} className="mb-8">
            <div className="bg-gray-800 text-blue-400 px-4 py-2 rounded mb-6 inline-block">
              {section.title}
            </div>
            <div className="space-y-8">
              {section.positions.map((pos, i) => (
                <div key={i} className="border-t border-gray-800 pt-6">
                  <div className="flex justify-between mb-4 ">
                    <div>
                      <div className="sm:flex items-center gap-2 mb-1 ">
                        <span className="text-blue-400">{pos.role}</span>
                        <div className='flex items-center gap-2'>
                        <span className="text-gray-500">at</span>
                        <span className="text-blue-400">{pos.company} {pos.icon}</span>
                        </div>
                      </div>
                      <div className="text-gray-500 text-sm">{pos.date}</div>
                    </div>
                    <div className="text-gray-500">{pos.duration}</div>
                  </div>
                  <ul className="space-y-2">
                    {pos.points.map((point, p) => (
                      <li key={p} className="text-gray-400">• {point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Projects Section */}
        <div className="mb-8">
          <div className="bg-gray-800 text-blue-400 px-4 py-2 rounded mb-6 inline-block">
            My Projects
          </div>
          <div className="space-y-6">
            {projects.map((project, idx) => (
              <div key={idx} className="border-t border-gray-800 pt-6">
                <div className="flex items-center gap-2 mb-2">
                  <span>{project.icon}</span>
                  <span className="text-white">{project.name}</span>
                  {project.stars && <span className="text-blue-400">⭐ {project.stars}</span>}
                  {project.subscribers && <span className="text-blue-400">{project.subscribers}</span>}
                </div>
                <p className="text-gray-400">{project.description}</p>
              </div>
            ))}
          </div>
        </div>
        <nav className=" text-gray-300 p-4">
      <ul className="w-full flex items-center justify-center gap-6 max-w-screen-lg mx-auto">
        <li>
          <a 
            href="mailto:harshitjoshi2002@gmail.com" 
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <MdEmail size={20} />
            <span className='hidden lg:block'>harshitjoshi2002@gmail.com</span>
          </a>
        </li>
        
        <li>
          <a 
            href="https://twitter.com/radzionc" 
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <FaXTwitter size={20} />
            <span className='hidden lg:block'>radzionc</span>
          </a>
        </li>

        <li>
          <a 
            href="https://www.linkedin.com/in/harshit-joshi-120910279/" 
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <FaLinkedin  size={20} />
            <span className='hidden lg:block'>harshit joshi</span>
          </a>
        </li>

        <li>
          <a 
            href="https://github.com/HJoshi012802" 
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <FaGithub size={20} />
            <span className='hidden lg:block'>HJoshi012802</span>
          </a>
        </li>

        <li>
          <a 
            href="https://t.me/radzionc" 
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <FaInstagram  size={20} />
            <span className='hidden lg:block'>radzionc</span>
          </a>
        </li>
      </ul>
    </nav>
      </div>
    </div>
  );
};

export default Resume;