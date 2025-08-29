import React from 'react';

const Hero = () => {
    return (
        <div className='mt-5'>
         
           <div className="bg-[url('/Banner-min.jpg')] h-screen bg-cover bg-center w-full flex justify-start items-center">
            <div className='w-11/12 mx-auto'>

               <div className=''>
              <h1 className="mb-5 text-5xl font-bold max-w-7/12 text-[#FFFFFF] font-semibold sm:text-lg md:text-xl lg:text-5xl ">Bid on Unique Items from Around the World</h1>
              <p className="mb-5 max-w-4/12 text-[#FFFFFF] font-light sm:textarea-md md:textarea-md lg:text-xl">
                  Discover rare collectibles, luxury goods, and vintage treasures in our curated auctions
              </p>
              <button className="btn rounded-2xl">Explore Auctions</button>
            </div>

            </div>
           
           </div>
            
        </div>
    );
};

export default Hero;