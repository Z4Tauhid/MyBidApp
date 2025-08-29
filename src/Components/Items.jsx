import React, { useState } from 'react';

import 'react-toastify/dist/ReactToastify.css';

import { TiHeartFullOutline } from "react-icons/ti";

const Items = ({items, biddedItems, notify}) => {
    
    
// const notify = () => toast("Wow so easy!");

    const [bidHeart, setBidHeart] = useState(false)

    const handleBidbutton = () => {
     bidHeart ? setBidHeart(false) : setBidHeart(true)
     biddedItems(items)
     notify()
     
     
    }

    return (
        <div className='flex flex-row justify-between bg-[#FFFFFF] border-t-2 border-t-[#EBF0F5] '>
                                <div className='w-3/6 flex flex-row items-center gap-6 p-3'>
                                    <p><img className='w-24 h-24 rounded-2xl shadow-2xl object-fill' src={items.image} alt="" /></p>
                                    <p className='sm:textarea-md md:textarea-md lg:text-xl font-normal text-[#0E2954]'>{items.title}</p>
                                </div>
                                <div className='w-1/6 flex flex-row items-center p-3 justify-center sm:textarea-md md:textarea-md lg:text-xl font-normal text-[#0E2954]'><p>{items.currentBidPrice}</p></div>
                                <div className='w-1/6 flex flex-row items-center p-3 justify-center sm:textarea-md md:textarea-md lg:text-xl font-normal text-[#0E2954]'><p>{items.timeLeft}</p></div>
                                <div className='w-1/6 flex flex-row items-center p-3 justify-center sm:textarea-md md:textarea-md lg:text-xl font-normal text-[#0E2954]'><button onClick={handleBidbutton} className='cursor-pointer'><TiHeartFullOutline  className={`${bidHeart ? 'text-red-500 w-6 h-6' : 'text-[#0E2954] w-6 h-6'}`} /></button></div>
                                
        </div>
    );
};

export default Items;