import React from 'react';
import { GoArrowUpRight } from "react-icons/go";

const ProjectList = () => {
  const projects = [
    {
      year: '2023',
      name: 'Blog Website',
      madeAt: 'Personal Project',
      description: 'Created full-stack blog platform using MERN stack (MongoDB, Express.js, React.js, Node.js). Integrated JWT and Google Authentication for secure user access management. Designed RESTful API architecture for robust backend functionality. Designed responsive UI using React.js and Tailwind CSS for optimal user experience.',
      technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JWT', 'Tailwind'],
      links: [
        { type: 'live', url: 'blogwebsite.com', label: 'Link' }
      ]
    },
    {
      year: '2023',
      name: 'Job Recommendation System',
      madeAt: 'Team Project',
      description: 'Engineered a full-stack job portal using Node.js, Express, and TypeScript with comprehensive user and employer Roles where user can select their job interest and employer can post jobs. Developed automated email notification system using Nodemailer for job matching. Integrated secure data storage and retrieval system for user profiles and job listings.',
      technologies: ['Node.js', 'Express', 'TypeScript', 'Nodemailer', 'MongoDB'],
      links: [
        { type: 'live', url: 'jobrecommend.com', label: 'Link' }
      ]
    },
    {
      year: '2022',
      name: 'Google Docs Clone',
      madeAt: 'Personal Project',
      description: 'Engineered collaborative text editor with real-time formatting capabilities. Implemented Socket.io for multi-user real-time document editing and sharing. Created comprehensive text formatting options including font styling and heading management. Developed full-stack solution ensuring seamless updates across multiple concurrent users.',
      technologies: ['React', 'Socket.io', 'Node.js', 'Express', 'MongoDB'],
      links: [
        { type: 'frontend', url: 'frontend-link', label: 'Link' },
        { type: 'api', url: 'api-link', label: 'Link' }
      ]
    },
    {
      year: '2022',
      name: 'FND HR System',
      madeAt: 'Company Project',
      description: 'Implemented a multi-role system with separate interfaces for company administrators, DCW and users. Constructed company dashboard for managing DCW, user assignments, and timesheet approvals. Built DCW interface for service delivery tracking, timesheet generation, and user interaction management. Constructed user-DCW linking system allowing companies to assign and manage service relationships.',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Express', 'Redux'],
      links: [
        { type: 'live', url: 'fndhr.com', label: 'Link' }
      ]
    },
  ];

  const TechBadge = ({ tech }) => (
    <span className="px-3 py-1 text-sm rounded-full bg-teal-900/30 text-teal-400">
      {tech}
    </span>
  );

  return (
    <div className="min-h-screen bg-navy-900 text-gray-100 pt-24 px-4 md:px-8 bg-[#151515]">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold mb-12 text-white pt-10">Projects</h1>
        
        <div className="w-full">
          <div className="hidden md:grid grid-cols-12 gap-4 mb-4 text-sm text-gray-400">
            <div className="col-span-3">Project</div>
            <div className="col-span-8">Description</div>
            <div className="col-span-1">Link</div>
          </div>


          <div className="space-y-4">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="border-t border-gray-800 py-8 group px-2"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4  items-start ">
                  <div className="md:col-span-3">
                    <h3 className="font-medium text-lg">{project.name}</h3>
                    <p className="text-gray-400 text-sm mt-1">{project.madeAt}</p>
                  </div>

                  {/* Description and Tech Stack Section */}
                  <div className="md:col-span-8">
                    <p className="text-gray-300 text-sm mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <TechBadge key={techIndex} tech={tech} />
                      ))}
                    </div>
                  </div>

                  {/* Links Section */}
                  <div className="md:col-span-1">
                    <div className="flex md:flex-col gap-4 md:gap-2">
                      {project.links.map((link, linkIndex) => (
                        <a 
                          key={linkIndex}
                          href={`https://${link.url}`} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="inline-flex items-center gap-1 text-gray-400 hover:text-teal-400 transition-colors"
                        >
                          {link.label}
                          < GoArrowUpRight size={10} />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectList;