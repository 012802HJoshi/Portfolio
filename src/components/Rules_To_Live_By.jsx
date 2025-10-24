import React from 'react';
import Quote from './Quote';

export default function Rules_To_Live_By() {
   
    const stories = {
        meditation: "Meditation strengthens mind, builds resilience, and brings clarity, power, strength.",
        ninja: "Ninjas inspire strong character, discipline, integrity, and doing no wrong.",
        mountains: "Mountains tell stories of perseverance, raw beauty, and nature's power.",
        coffee: "Coffee fuels passion, energizes grind, and adds warmth to rides.",
        jobmarket: "Professional when needed, fun when it counts, balancing reliability and enjoyment.",
        movies: "Movies inspire, entertain, and bring joy, offering endless creativity daily.",
        sun: "I aspire to have a sun-like personality, providing warmth and positivity."
    };
    

    const ImageSection = ({ src, alt, story, className }) => (
        <div className={`relative group ${className} rounded-xl overflow-hidden`}>
            <img src={src} className="w-full h-full object-cover " alt={alt} loading='lazy'/>
            <div className="absolute inset-0 bg-black bg-opacity-70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                <p className="text-white text-sm md:text-base text-center">{story}</p>
            </div>
        </div>
    );

    return (
       <div className="w-full px-4 xs:px-28 md:px-6">
    <div className="grid grid-cols-1 grid-rows-11 md:grid-cols-7 md:grid-rows-3 gap-4">
        <div className='aspect-1 md:aspect-[3/1] md:w-full md:col-span-3 md:row-span-1 rounded-xl'>
        <Quote 
        quote={"Live in the present, enjoy the process, and choose happiness."}
        src={"/aesthetic/qoute_three.webp"}
        />
     </div>
        <div className='aspect-1  md:h-full md:w-full'>
        <ImageSection 
                    src="/aesthetic/meditation.webp" 
                    alt="Meditation" 
                    story={stories.meditation}
                    className="w-full h-full"
                />
        </div>
        <div className='aspect-1  md:h-full md:w-full md:col-span-2 md:row-span-2'>
            <div className={`h-full  w-full relative group rounded-xl overflow-hidden`}>
            <img src="/aesthetic/giphy.webp" className="w-full h-full object-cover" alt="I want an interview" />
        </div>
        </div>
        <div className='aspect-1 md:aspect-[1/2] md:h-full md:w-full md:col-span-1 md:row-span-2 '>
        <ImageSection 
                    src="/aesthetic/ninja.webp" 
                    alt="Ninja" 
                    story={stories.ninja}
                    className="w-full h-full"
                />
        </div>
        <div className='aspect-1  md:h-full md:w-full'>
        <ImageSection src="/aesthetic/sun.webp" alt="Sun" story={stories.sun}
                    className="w-full h-full"/>
        </div>
        <div className='aspect-1 md:aspect-[3/1] md:h-full md:w-full md:aspect-auto md:col-span-3 md:row-span-1'>
        <Quote 
        quote={"The pain you endure today will be the strength you carry tomorrow."}
        src={"/aesthetic/qoute_two.jpg"}
        />
        </div>
        <div className='md:h-full md:w-full'>
        <ImageSection 
                    src="/aesthetic/giphy.gif" 
                    alt="office" 
                    story={stories.jobmarket}
                    className="w-full h-full"
                />
        </div>
        <div className=' md:h-full md:w-full'>
        <ImageSection 
                    src="/aesthetic/astro.webp" 
                    alt="astro" 
                    story={stories.movies}
                    className="w-full h-full"
                />
        </div>
        <div className='aspect-1 md:aspect-[3/1] md:h-full md:w-full md:aspect-auto md:col-span-3 md:row-span-1'>
        <Quote 
        quote={"Happiness is not something you find, it’s something you create."}
        src={"/aesthetic/qoute_one.webp"}
        />
    
        </div>
        <div className=' md:h-full md:w-full'>
        <ImageSection 
                    src="/aesthetic/rise&grind.webp" 
                    alt="montains" 
                    story={stories.coffee}
                    className="w-full h-full"
                />
        </div>
        <div className=' aspect-1 md:h-full md:w-full'>
        <ImageSection 
                    src="/aesthetic/montains.webp" 
                    alt="astro" 
                    story={stories.mountains}
                    className="w-full h-full"
                />
        </div>
    </div>
</div>
    );
}