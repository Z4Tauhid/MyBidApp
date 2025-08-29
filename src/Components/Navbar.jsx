import React from 'react';

const Navbar = () => {
    return (
        <div>
            <div className="navbar bg-base-100 w-11/12 mx-auto flex justify-between">
  <div>
    <h1><span className='md:text-3xl sm:text-lg text-blue-800 font-bold'>Auction</span> <span className='md:text-3xl sm:text-lg text-yellow-300 font-bold'>Gallery</span></h1>
  </div>
  <div className="flex flex-row flex-wrap text-xl">
    <a className="btn btn-ghost sm:textarea-sm md:textarea-md lg:text-2xl">Home</a>
    <a className="btn btn-ghost sm:textarea-sm md:textarea-md lg:text-2xl">Auctions</a>
    <a className="btn btn-ghost sm:textarea-sm md:textarea-md lg:text-2xl">Categories</a>
    <a className="btn btn-ghost sm:textarea-sm md:textarea-md lg:text-2xl">How to works</a>
  </div>
  <div className="flex gap-2">
    
    <button className="btn btn-ghost btn-circle">
      <div className="indicator">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /> </svg>
        <span className="badge badge-xs badge-primary indicator-item"></span>
      </div>
    </button>

    <button className="btn btn-ghost btn-circle">
      <img className='rounded-full'
            alt="Tailwind CSS Navbar component"
            src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
    </button>
  </div>
</div>
        </div>
    );
};

export default Navbar;