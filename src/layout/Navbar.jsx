import { Outlet, Link } from "react-router-dom";
import { useState,useRef, useEffect } from "react";
import logo from "/Joshi.png";
import ham from "/hamburger.svg";
import { LuDownload } from "react-icons/lu";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toolbarRef = useRef(null);
  
  const handleClickOutside = (event) => {
    if (toolbarRef.current && !toolbarRef.current.contains(event.target)) {
      setIsMobileMenuOpen(false);
    }
    console.log("TRUE HN MOBILE false kar diya");
  };


  useEffect(()=>{
    
    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }

 return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      console.log("return of UseEffect mein hn gadbad" + " "+ isMobileMenuOpen)
    };
  }, [isMobileMenuOpen]); 

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(prev => !prev);
};


  const onButtonClick = () => {
    const pdfUrl = "download_resume.pdf";
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "Harshit_Joshi_resume.pdf"; 
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

  return (
    <>
      <div ref={toolbarRef} className="w-full h-[85px] absolute left-0 top-0 p-0 m-0 bg-transparent border-b-[1px] border-white/20 z-[999] flex justify-between items-center md:px-[20px] px-[10px] lg:px-[60px] xl:px-[100px]">
      <a href="/">
        <div className="flex justify-center items-center mx-5">
         <img src={logo} alt="Logo" className=" py-[5px] w-[130px] md:w-[160px] lg:w-[200px] h-auto" />
        </div>
      </a>
        
        <div className="hidden lg:flex justify-center items-center w-full h-full border-x-[1px] border-white/20">
          <Link to="/projects" className="px-4 text-md font-semibold uppercase tracking-wide">Projects</Link>
          <Link to="/experience" className="px-4 text-md font-semibold uppercase tracking-wide">Experience</Link>
          <Link to="/contact" className="px-4 text-md font-semibold uppercase tracking-wide">Contact</Link>
        </div>

      
        <div className="hidden lg:flex justify-center items-center mx-10">
      <button className="w-[120px] h-[45px] bg-[#fd5b38] rounded-md px-4 py-2 
        hover:bg-[#e64b2b] transition-all duration-300 group">
        <div onClick={onButtonClick} className="flex items-center justify-between text-white">
          <span className="text-lg font-normal ">Résumé </span>
          <LuDownload 
            size={20} 
            className="transform group-hover:translate-y-1 transition-transform duration-300"
          />
        </div>
      </button>
    </div>
        <div
          className="w-[30px] h-[30px] flex justify-center items-center  lg:hidden cursor-pointer mx-5"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
              <img src={ham} alt="Logo" className="w-[40px] h-[40px] " />
        </div>
        {isMobileMenuOpen && (
        <div  className="lg:hidden absolute top-[90px] left-0 w-full h-auto backdrop-brightness-200 z-30" style={{
  backdropFilter:"blur(10px)"}}>
          <div className="flex flex-col text-white">
          <a href="/projects"  >
         <div className="border-b-[1px] border-white/20 py-5 px-4">
         <span className="text-2xl">Projects</span>
         </div>
         </a>
         <a href="/experience"  >
           <div className="border-b-[1px] border-white/20 py-5 px-4">
           <span className="text-2xl">
            Experience
            </span>
           </div>
           </a>
           <a href="/contact" >
           <div className="border-b-[1px] border-white/20 py-5 px-4">
           <span className="text-2xl">
            Contact
            </span>
           </div>
           </a>
           <div onClick={onButtonClick} className="flex items-center justify-between text-white border-b-[1px] border-white/20 py-5 px-4">
          <span className="text-2xl">Résumé </span>
          <LuDownload 
            size={20} 
          />
        </div>
          </div>
        </div>
      )}
      </div>

      

      <Outlet />
    </>
  );
}
