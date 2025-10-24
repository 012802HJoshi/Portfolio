
import Footer from "./components/Footer";
import Tech_Stack from "./components/Tech_Stack";
import Rules_To_Live_By from "./components/Rules_To_Live_By";
import Resume from "./components/Resume";
import SideBar from "./components/SideBar";

export default function App() {
  return (
    <>
    <div
      className="w-100% h-[93vh] md:h-[100vh]  relative overflow-hidden"
      style={{
        backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      <div className="h-[100vh] w-100% ">
        <div className="mt-[140px] sm:mt-[190px] ml-[10%]  md:w-[60%]">
        <p className="leading-none pb-[20px] text-4xl md:text-5xl lg:text-8xl font-bold ">Harshit Joshi</p>
        <p className="leading-none pb-[40px]  text-4xl md:text-5xl">FullStack <br className="block md:hidden"/> &  <br></br>DevOps </p>
        <div className="w-[80%] md:w-full">
        <p className="text-lg ">If I don’t know the answer, I’m gonna tell you that I don’t know.<br className="hidden md:block"/> But I bet you what. I know how to find the answer. And I will find the answer.</p>
        </div>
        </div>
      <div className="absolute bottom-[-65px] md:bottom-[-85px] left-[5px]  text-[200px] text-clip font-bold text-white ">
         <p className=" p-0  text-[#f0e8d05d]">developer</p> 
        </div>
     
       <SideBar/>
      </div>
    </div>
    <Tech_Stack/>
    <Resume/>
    <Rules_To_Live_By/>
    <Footer/>
    </>
  );
}
