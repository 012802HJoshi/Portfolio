
export default function Quote({quote,src}){
    return(<div className={`h-full  w-full relative group rounded-xl overflow-hidden`}>
        <img src={src} className="w-full h-full object-cover object-left-top " alt="quote Section" />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-white">
        <p className="sm:text-md lg:text-2xl text-center font-medium mb-4">
          {quote}
        </p>
        </div>
        </div>)
}