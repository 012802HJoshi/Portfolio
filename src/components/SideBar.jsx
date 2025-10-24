import { useState } from "react";
import { FaGithub,FaWhatsapp} from "react-icons/fa";
import { FaLinkedinIn} from "react-icons/fa6";
import { IoMdMail,IoMdCall} from "react-icons/io"

export default function Footer() {
    const [isPanelCentered, setIsPanelCentered] = useState(false);

    const togglePanelPosition = () => {
      setIsPanelCentered(!isPanelCentered);
    };
    return (
        <div 
        className={`
          absolute border-r border-white/20 h-[260px] w-[70px] 
          backdrop-blur bg-white/[0.09] rounded-l-xl shadow-2xl
          transition-all duration-500 ease-in-out cursor-pointer
          bottom-[35%] md:right-[0px] md:translate-x-[0%]
          ${isPanelCentered 
            ? 'right-[0px]' 
            : 'right-[0px]  translate-x-[80%] '
          }
        `}
        onClick={togglePanelPosition}
      >
      <div className="h-full w-full flex flex-col  gap-2 justify-evenly items-center">
      <a href="https://www.linkedin.com/in/harshit-joshi-120910279/">
      <FaLinkedinIn size={25}/>
      </a>
      <a href="https://api.whatsapp.com/send?phone=919548941358">
      <FaWhatsapp size={25} />
      </a>
      <a href="https://github.com/HJoshi012802">
      <FaGithub size={25}/>
      </a>
      <a href="mailto:harshitjoshi2002@gmail.com"> <IoMdMail  size={25}/></a>
      <a href="tel:9548941358"><IoMdCall size={25}/></a>

      </div>
      </div>
    )
}