import { CiLocationArrow1 } from "react-icons/ci";
import toast, { Toaster } from 'react-hot-toast';
import { useState } from 'react';

export default function Email() {
   const [email, setEmail] = useState('');
   const [isLoading, setIsLoading] = useState(false);

   const validateEmail = (email) => {
       return email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
   };

   const handleSubmit = async () => {
       if (!validateEmail(email)) {
           toast.error('Please enter a valid email');
           return;
       }

       setIsLoading(true);
       try {
           const response = await fetch('/api/send-resume', {
               method: 'POST',
               headers: { 'Content-Type': 'application/json' },
               body: JSON.stringify({ email })
           });

           if (!response.ok) throw new Error('Failed to send');
           
           toast.success('Resume sent successfully!');
           setEmail('');
       } catch (err) {
           toast.error('Failed to send resume');
           console.log(err);
       } finally {
           setIsLoading(false);
       }
   };

   return (
    <>
    <Toaster position="top-center" />
    <div className="w-full max-w-[300px] p-2 pt-10 space-y-2">
           <p className="text-center text-gray-300 max-w-md">
               Get my CV & Resume on mail:
           </p>
           <div className="relative">
               <input 
                   type="email" 
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
                   placeholder="Your Email"
                   className="w-full py-4 px-3 bg-transparent border-b border-white/10 text-white placeholder-white/70 focus:border-white/50 focus:outline-none"
               />
               <button 
                   onClick={handleSubmit}
                   disabled={isLoading}
                   className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-white bg-transparent border-0 hover:opacity-80 disabled:opacity-50"
               >
                   <CiLocationArrow1 size={25} className={isLoading ? 'animate-spin' : ''} />
               </button>
           </div>
       </div>
    </>
      
   );
}