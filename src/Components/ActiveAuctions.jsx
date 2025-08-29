import { ToastContainer, toast  } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Items from './Items';
import React, { useEffect, useState } from 'react';
import Favbid from './Favbid';

const ActiveAuctions = ({biddedItems, favBidList, sumBid,subBidItem}) => {
   
   const [bidApi, setBidApi] = useState([]) 

   useEffect( () => {
    fetch('/public/Biditem.json').then(res => res.json()).then(data => setBidApi(data) )
   } ,[])

//    console.log(bidApi)

   const notify = () => toast("Wow so easy!");

   
   
    return (
         

        <div className='bg-[#EBF0F5]'>

            <div className='py-20 w-11/12 mx-auto'>
                <h1 className='text-[#0E2954] sm:text-lg md:text-3xl font-medium'>Active Auctions</h1>
                <p className='text-[#000000] sm:textarea-md lg:text-xl font-normal my-3.5'>Discover and bid on extraordinary items</p>

                <div className='grid sm:grid-cols-1 md:grid-cols-3 gap-5 rounded-2xl'>
                <div className='col-span-2 py-3'>
                    <div className='flex flex-col shadow-2xl'>


                        <div className='flex flex-row justify-between p-3 bg-[#FFFFFF] rounded-t-2xl'>
                        
                                <div className='w-3/6 flex justify-center sm:textarea-md md:textarea-md lg:text-xl font-normal text-[]'><p>Items</p></div>
                                <div className='w-1/6 flex justify-center sm:textarea-md md:textarea-md lg:text-xl font-normal text-[]'><p>Current Bid</p></div>
                                <div className='w-1/6 flex justify-center sm:textarea-md md:textarea-md lg:text-xl font-normal text-[]'><p>Time Left</p></div>
                                <div className='w-1/6 flex justify-center sm:textarea-md md:textarea-md lg:text-xl font-normal text-[]'><p>Bid Now</p></div>
                        </div>

                        <div className='flex flex-col'>

                            {
                                bidApi.map(items => <Items items ={items} biddedItems={biddedItems} notify={notify}></Items>)
                            }
                        
                             <div className='bg-[#FFFFFF] rounded-b-2xl h-3'>

                            </div>   
                        </div>
                        


                    </div>
                    



                </div>
                <div className='sm:col-span-2 md:col-span-1'>
                    <Favbid favBidList={favBidList} sumBid = {sumBid} subBidItem = {subBidItem}></Favbid>
                </div>
            </div>
            </div>

            
                             <ToastContainer 
                                position="top-right"
                                autoClose={3000}
                                hideProgressBar={false}
                                closeOnClick
                                pauseOnHover
                                draggable
                                theme="light"
                            />
        </div>
          
        
    );
};

export default ActiveAuctions;