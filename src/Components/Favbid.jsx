// import React, { useState } from 'react';
import Biddeditem from './Biddeditem';
import { TiHeartFullOutline } from "react-icons/ti";
import NoItem from './NoItem';

const Favbid = ({favBidList, sumBid, subBidItem,}) => {
    
     
   

    return (
        <div className='rounded-t-2xl pt-3'>
           
           <div className='flex flex-row justify-center p-3 bg-[#FFFFFF] rounded-t-2xl shadow-2xl'>
                        
                                <div className='flex flex-row items-center text-center gap-3'><TiHeartFullOutline className='w-6 h-6'/>
                                <p className='sm:textarea-md md:textarea-md lg:text-xl font-normal'>Favorite Items</p></div>
                               
            </div>
           
            {
                favBidList.length ===0 ? (<NoItem></NoItem>) : (favBidList.map(selectedItem => <Biddeditem selectedItem={selectedItem} subBidItem ={subBidItem}></Biddeditem>))

                
                
            }

             <div className='flex flex-row justify-between p-6 bg-[#FFFFFF] mt-0.5 rounded-b-2xl shadow-2xl '>
                        
                               
                                <p className='text-xl font-normal'>Total Bids Amount</p>
                                <p className='text-xl font-normal'>${sumBid}</p>
                               
            </div>

        </div>
    );
};

export default Favbid;