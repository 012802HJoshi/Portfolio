import { IoLogoDocker } from "react-icons/io5";
import { DiNginx } from "react-icons/di";
import { FaLinux, FaReact, FaJava, FaNodeJs } from "react-icons/fa";
import { SiMysql, SiTypescript, SiJavascript, SiTailwindcss, SiRedux, SiExpress, SiMongodb } from "react-icons/si";
import { BiLogoPostgresql, BiLogoCss3 } from "react-icons/bi";

const tech_icons = [
    {
        icon: FaReact,
        name: "React Js"
    },
    {
        icon: SiJavascript,
        name: "JavaScript"
    },
    {
        icon: SiTypescript,
        name: "TypeScript"
    },
    {
        icon: BiLogoCss3,
        name: "CSS"
    },
    {
        icon: SiTailwindcss,
        name: "Tailwind CSS"
    },
    {
        icon: FaJava,
        name: "Java"
    },
    {
        icon: SiRedux,
        name: "Redux Js"
    },
    {
        icon: FaNodeJs,
        name: "Node Js"
    },
    {
        icon: SiExpress,
        name: "Express Js"
    },
    {
        icon: SiMongodb,
        name: "MongoDB"
    },
    {
        icon: BiLogoPostgresql,
        name: "Postgress"
    },
    {
        icon: SiMysql,
        name: "MySQL"
    },
    {
        icon: FaLinux,
        name: "Linux"
    },
    {
        icon: DiNginx,
        name: "Nginx"
    },
    {
        icon: IoLogoDocker,
        name: "Docker"
    }
];

export default function Tech_Stack() {
    return (
        <div className="w-full h-[180px] flex justify-center items-center p-2 overflow-hidden bg-gradient-to-r from-transparent via-slate-900/10 to-transparent">
            <div className="scroller w-[98%] md:w-[80%] relative flex overflow-hidden p-8">
                {/* Add fade effect on edges */}
                <div className="absolute left-0 top-0 w-24 h-full bg-gradient-to-r from-black via-black/80 to-transparent z-10"></div>
                <div className="absolute right-0 top-0 w-24 h-full bg-gradient-to-l from-black via-black/80 to-transparent z-10"></div>
                
                {/* First set of items */}
                <div className="flex animate-scroll px-6 gap-10 whitespace-nowrap">
                    {tech_icons.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <span 
                                key={`tech-1-${index}`}
                                className="tech-item w-[100px] flex-shrink-0 px-6 py-4 bg-gray-800/30 rounded-xl text-[#aeaeae] flex flex-col items-center gap-3 backdrop-blur-sm border border-gray-700/20 hover:border-gray-700/30 group"
                            >
                                {Icon && <Icon className="w-10 h-10 group-hover:text-white transition-all duration-300 ease-in-out" />}
                                <span className="text-sm font-medium group-hover:text-white transition-all duration-300 ease-in-out">
                                    {item.name}
                                </span>
                            </span>
                        );
                    })}
                </div>
                
                {/* Duplicate set for seamless loop */}
                <div className="flex animate-scroll px-6 gap-10 whitespace-nowrap">
                    {tech_icons.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <span 
                                key={`tech-2-${index}`}
                                className="tech-item w-[100px] flex-shrink-0 px-6 py-4 bg-gray-800/30 rounded-xl text-[#aeaeae] flex flex-col items-center gap-3 backdrop-blur-sm border border-gray-700/20 hover:border-gray-700/30 group"
                            >
                                {Icon && <Icon className="w-10 h-10 group-hover:text-white transition-all duration-300 ease-in-out" />}
                                <span className="text-sm font-medium group-hover:text-white transition-all duration-300 ease-in-out">
                                    {item.name}
                                </span>
                            </span>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}