import React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { useState } from 'react'
import './App.css'
import ActiveAuctions from './Components/ActiveAuctions'
import Hero from './Components/Hero'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer';

function App() {
  

  const [favBidList, setFavBidList] = useState([])
  const [sumBid, setSumBid] = useState(0)
  

  const biddedItems = (items) => {
   const latestItem = [...favBidList, items]
   setFavBidList(latestItem)
   let totalsum = sumBid + items.currentBidPrice
   setSumBid(totalsum)
  //  console.log(totalsum)
  
  }
const subBidItem =(selectedItem) =>{
  let totalBid = sumBid - selectedItem.currentBidPrice
  setSumBid(totalBid)
  const remainingBid = favBidList.filter(bidItem => bidItem.id !== selectedItem.id)
  setFavBidList(remainingBid)
}
  

  return (
    <>
      <Navbar></Navbar>
      <Hero></Hero>
      <ActiveAuctions biddedItems={biddedItems} favBidList={favBidList} sumBid = {sumBid} subBidItem = {subBidItem}></ActiveAuctions>
      <Footer></Footer>
    </>
  )
}

export default App
