import { Link } from "react-router-dom";
import logo from "/Joshi.png";

export default function Footer() {
  return (
    <div className="w-full min-h-[400px] p-4 relative">
      <div className="glass w-full h-full">
        <div className="flex flex-col md:flex-row md:justify-between mx-4 md:mx-10 gap-8 md:gap-4 pb-36">
          <div className="p-5">
            <img
              src={logo}
              alt="Logo"
              className="py-[5px] w-[130px] md:w-[160px] lg:w-[200px] h-auto"
            />
          </div>
          
          <div className="p-5">
            <p className="text-base text-white font-bold tracking-wide">CONTACT</p>
            <div className="mt-4 md:mt-6 space-y-2">
              <p className="text-base md:text-lg text-white font-normal">
                <a href="https://api.whatsapp.com/send?phone=919548941358">Whatsapp</a>
              </p>
              <p className="text-base md:text-lg text-white font-semibold break-words">
                <a href="mailto:harshitjoshi2002@gmail.com">harshitjoshi2002@gmail.com</a>
              </p>
              <p className="text-base md:text-lg text-[#fd5b38] font-normal">
                <a href="tel:9548941358">+91 95489 41358</a>
              </p>
              <p className="text-base md:text-lg text-white font-normal">
                <a href="https://www.linkedin.com/in/harshit-joshi-120910279/">LinkedIn</a>
              </p>
            </div>
          </div>

          <div className="p-5">
            <p className="text-base text-white font-bold tracking-wide">USEFUL LINKS</p>
            <div className="mt-4 md:mt-6 space-y-2">
              <div><Link to="/projects" className="text-base md:text-lg text-[#d5d5d5] font-normal">Projects</Link></div>
              <div><Link to="/experience" className="text-base md:text-lg text-[#d5d5d5] font-normal">Experience</Link></div>
              <div><Link to="/contact" className="text-base md:text-lg text-[#d5d5d5] font-normal">Contact</Link></div>
            </div>
          </div>

          <div className="p-5">
            <p className="text-base text-white font-bold tracking-wide">SOCIALS</p>
            <div className="mt-4 md:mt-6 flex gap-4">
              <Link to="/about"><img src="/icons/insta.svg" className="w-[20px] h-[20px]" alt="Instagram"/></Link>
              <Link to="/about"><img src="/icons/linkedIn.svg" className="w-[20px] h-[20px]" alt="LinkedIn"/></Link>
              <Link to="/about"><img src="/icons/X.svg" className="w-[20px] h-[20px]" alt="Twitter"/></Link>
              <Link to="/about"><img src="/icons/discord.svg" className="w-[20px] h-[20px]" alt="Discord"/></Link>
            </div>
          </div>
        </div>

        <div className="p-5 absolute bottom-3 right-0 w-full">
          <p className="text-[#d4d4d4] text-center text-sm md:text-md font-light border-t-[1px] border-white/20 pt-3">
            © 2024 Proudly Presenting my Portfolio by Harshit Joshi
          </p>
        </div>
      </div>
      <img
        src="/blur.svg"
        className="absolute bottom-1 right-6 -z-10 w-[200px] md:w-[300px] lg:w-[400px] h-auto"
        alt="Blur effect"
      />
    </div>
  );
}