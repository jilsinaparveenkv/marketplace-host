import React from "react";

const items = [
  {
    title: "Music Art Super Item",
    artist: "Liberty Artist",
    username: "@libertyart",
    bid: "2.03 ETH",
    bidUsd: "$8,240.50",
    endsIn: "4D 08H 15M 42S",
    endDate: "July 24th, 2022",
    image: "/images/collections/market.jpg",
  },
  {
    title: "Digital Crypto Artwork",
    artist: "Liberty Artist",
    username: "@libertyart",
    bid: "2.03 ETH",
    bidUsd: "$7,200.50",
    endsIn: "2D 06H 30M 25S",
    endDate: "July 26th, 2022",
    image: "/images/collections/market.jpg",
  },
  {
    title: "Blockchain Item One",
    artist: "Liberty Artist",
    username: "@libertyart",
    bid: "3.64 ETH",
    bidUsd: "$6,600.00",
    endsIn: "6D 05H 40M 50S",
    endDate: "July 28th, 2022",
    image: "/images/collections/market.jpg",
  },
  {
    title: "Virtual Currency Art",
    artist: "Liberty Artist",
    username: "@libertyart",
    bid: "2.44 ETH",
    bidUsd: "$8,800.50",
    endsIn: "3D 05H 20M 58S",
    endDate: "July 14th, 2022",
    image: "/images/collections/market.jpg",
  },
  {
    title: "Digital Art Item",
    artist: "Liberty Artist",
    username: "@libertyart",
    bid: "2.50 ETH",
    bidUsd: "$8,400.50",
    endsIn: "4D 08H 32M 18S",
    endDate: "July 16th, 2022",
    image: "/images/collections/market.jpg",
  },
  {
    title: "Blockchain Music Design",
    artist: "Liberty Artist",
    username: "@libertyart",
    bid: "2.44 ETH",
    bidUsd: "$8,200.50",
    endsIn: "5D 10H 22M 24S",
    endDate: "July 18th, 2022",
    image: "/images/collections/market.jpg",
  },
];

export default function NFTMarketplaceGrid() {
  return (
    <section className="bg-[#0d0d14] min-h-screen p-6 md:p-12">
      {/* <div className="max-w-7xl mx-auto"> */}

      <div className="max-w-6xl mx-auto px-5 md:px-25">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <h2 className="text-white text-xl font-semibold">
            <span className="text-green-500">Items</span> Currently In The Market.
          </h2>
          <div className="flex gap-4 mt-4 md:mt-0">
            <button className="bg-green-500 text-black px-4 py-1 rounded-full font-semibold text-sm">
              All Items
            </button>
            <button className="text-white text-sm">Music Art</button>
            <button className="text-white text-sm">Digital Art</button>
            <button className="text-white text-sm">Blockchain</button>
            <button className="text-white text-sm">Virtual</button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {items.map((item, index) => (
           <div
           key={index}
           className="bg-[#1e1e25] border border-gray-700 shadow-sm hover:shadow-lg transition-shadow duration-300 cursor-pointer flex flex-col md:flex-row overflow-y-auto"
           style={{

             borderRadius: "20px",
           }}
         >
          
          {/* Image Section */}
<div className="flex-shrink-0 w-[195px] h-[326.75px] p-4">
  <img
    src={item.image}
    alt={item.title}
    className="w-full h-full object-cover"
    style={{ borderRadius: "20px" }}
  />
</div>

         
           {/* Content Section */}
           <div className="p-6 flex flex-col justify-between flex-1">
             <div>
               <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
               <div className="flex items-center gap-3 mb-4">
                 <img
                   src="/images/avatar.jpg"
                   alt={item.artist}
                   className="w-8 h-8 rounded-full"
                 />
                <p className="text-gray-400 text-sm">
  <span className="block">{item.artist}</span>
  <span className="block text-green-500">{item.username}</span>
</p>

               </div>
         
         {/* Small dividing line */}
<div className="border-t border-gray-700 my-3"></div>

               <div className="flex justify-between text-gray-400 text-sm">
  {/* Current Bid Column */}
  <div className="flex flex-col text-left">
    <p className=" font-normal text-base">Current Bid</p>      {/* 1st row */}
    <p className="text-white font-semibold">{item.bid}</p>                          {/* 2nd row semibold */}
    <p className="text-xs font-normal mt-1">{item.bidUsd}</p>            {/* 3rd row */}
  </div>

  {/* Ends In Column */}
  <div className="flex flex-col text-left">
    <p className=" font-normal text-base">Ends In</p>           {/* 1st row */}
    <p className=" text-white font-semibold">{item.endsIn}</p>                       {/* 2nd row semibold */}
    <p className="text-xs font-normal mt-1">{item.endDate}</p>           {/* 3rd row */}
  </div>
</div>

             </div>
         
             <a
               href="#"
               className="mt-4 text-green-500 font-semibold text-sm hover:underline"
             >
               View Item Details
             </a>
           </div>
         </div>
         
          ))}
        </div>
      </div>
    </section>
  );
}
