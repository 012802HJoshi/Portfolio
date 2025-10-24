import  { useState } from 'react';
import Email from '../components/Email';
import { FaWhatsapp,FaInstagram,FaDiscord } from "react-icons/fa";
import { FaLinkedinIn} from "react-icons/fa6";


const socialLinks = [
  {
    name: 'LinkedIn',
    icon: FaLinkedinIn,
    url: 'https://linkedin.com/in/yourusername',
    color: '#0a66c2'
  },
  {
    name: 'Whatsapp',
    icon: FaWhatsapp ,
    url: 'https://twitter.com/yourusername',
    color: '#1da1f2'
  }
  ,
  {
    name: 'Instagram',
    icon: FaInstagram ,
    url: 'https://twitter.com/yourusername',
    color: '#1da1f2',
  }
  ,
  {
    name: 'Discord',
    icon:  FaDiscord,
    url: 'https://twitter.com/yourusername',
    color: '#1da1f2'
  }
];

const Contact = () => {
  const [activeLink, setActiveLink] = useState(null);

  return (
    <div
      className="w-full h-[100vh] relative overflow-hidden flex justify-center items-center"
      style={{
        backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="border border-gray-500/20 backdrop-blur w-[85vw] md:w-[60vw] md:h-[500px] rounded-lg p-8 relative mt-[30px] md:mt-[60px] xs:mt-0 ">
        <div className="h-full flex flex-col  items-center text-white ">
          <h2 className="text-3xl md:text-4xl font-bold text-center">
            Let&apos;s Connect!
          </h2>
          
          <p className="text-center text-gray-300 max-w-md"> 
            Feel free to reach out through any of these platforms:
          </p>

          <div className="grid grid-cols-2 md:flex justify-evenly gap-3 md:gap-6 mt-8">
            {socialLinks.map((link, index) => {
              const IconComponent = link.icon;
              return (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative group"
                  onMouseEnter={() => setActiveLink(index)}
                  onMouseLeave={() => setActiveLink(null)}
                >
                  <div className={`
                    p-4 rounded-lg transition-all duration-300
                    ${activeLink === index ? 'bg-white/15 scale-110' : 'bg-white/5 hover:bg-white/10'}
                    flex flex-col items-center gap-2
                  `}>
                    <IconComponent 
                      size={28} 
                      className={`transition-colors duration-300 ${
                        activeLink === index ? `text-[${link.color}]` : 'text-white'
                      }`}
                    />
                    <span className="text-sm">{link.name}</span>
                  </div>
                  {activeLink === index && (
                    <div className="absolute -inset-2 bg-white/5 rounded-lg blur-lg -z-10" />
                  )}
                </a>
              );
            })}
          </div>
         
         <Email/>
     
          <div className="mt-12 text-center ">
            <p className="text-gray-400">
              Prefer email? Write to me directly at:{' '}
              <a 
                href="mailto:harshitjoshi2002@gmail.com"
                className="text-white hover:text-emerald-400 transition-colors"
              >
                harshitjoshi2002@gmail.com
              </a>
            </p>
          </div>
        </div>
   
      </div>

      <div className="hidden lg:block absolute bottom-[-65px] md:bottom-[-85px] left-[5px] text-[200px] font-bold text-white">
        <p className="p-0 text-[#f0e8d05d]">contact_me</p>
      </div>
     
    </div>
  );
};

export default Contact;