import React from 'react';

const Footer = () => {
    return (
        <div className='flex flex-col justify-center text-center items-center gap-3 lg:h-[444px] sm:h-[250px] md:h-[320px]'>
            <h1><span className='md:text-xl sm:text-lg text-blue-800 font-bold'>Auction</span> <span className='md:text-xl sm:textarea-lg text-yellow-300 font-bold'>Gallery</span></h1>
            <div className='flex gap-5 text-lg '>
                <p className='sm:textarea-sm md:textarea-lg'>Bid.</p>
                <p className='sm:textarea-sm md:textarea-lg'>Win.</p>
                <p className='sm:textarea-sm md:textarea-lg'>Own.</p>
            </div>
            <div>
                <div className="flex flex-row flex-wrap text-xl">
                    <a className="btn btn-ghost sm:textarea-sm md:textarea-lg">Home</a>
                    <a className="btn btn-ghost sm:textarea-sm md:textarea-lg">Auctions</a>
                    <a className="btn btn-ghost sm:textarea-sm md:textarea-lg">Categories</a>
                    <a className="btn btn-ghost sm:textarea-sm md:textarea-lg">How to works</a>
                </div>
            </div>
            <div></div>

        </div>
    );
};

export default Footer;