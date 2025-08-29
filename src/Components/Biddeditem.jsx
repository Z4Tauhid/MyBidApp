import React from 'react';
import { RxCross2 } from "react-icons/rx";

const Biddeditem = ({selectedItem,subBidItem,}) => {
    
    const handleCross =() =>{
        subBidItem(selectedItem);
        
        
    }

    return (
        <div>
            {/* {
                selectedItem.title

                
            } */}

            <div className="bg-[#FFFFFF] border-t-1 text-neutral-content p-2 flex justify-between shadow-2xl">
                <div className="flex flex-row justify-start text-[#0E2954]">
                    <img className='w-24 h-24 rounded-2xl shadow-2xl object-fill' src={selectedItem.image} alt="" />
                    <div>
                        <h1 className='p-2 sm:textarea-md md:textarea-md lg:text-xl font-normal'>{selectedItem.title}</h1>
                        <div className='flex flex-row gap-8 pl-2 textarea-md font-normal sm:textarea-md md:textarea-md lg:text-xl'>
                            <p>${selectedItem.currentBidPrice}</p>
                            <p>{selectedItem.bidsCount}</p>
                        </div>
                    </div>

                    
                    
                </div>

                    <div>
                        <button onClick={handleCross} className='cursor-pointer'><RxCross2 className='text-black'/></button>

                    </div>
            </div>

           
        </div>
    );
};

export default Biddeditem;