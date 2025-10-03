"use client";
import React from "react";
import Image from "next/image";
const categories = [
    { 
      name: "Set Up Your Wallet", 
      icon: "/images/music-icon.png", 
      desc: "NFT means Non-Fungible Tokens that are used in digital cryptocurrency markets. There are many different kinds of NFTs in the industry." 
    },
    { 
      name: "Add Your Digital NFT", 
      icon: "/images/games-icon.png", 
      desc: "There are 5 different HTML pages included in this NFT website template. You can edit or modify any section on any page as you required." 
    },
    { 
      name: "Sell Your NFT & Make Profit", 
      icon: "/images/triple-icon.png", 
      desc: "If you would like to support our TemplateMo website, please visit our contact page to make a PayPal contribution. Thank you." 
    }
  ];
  export default function NftSection() {
    return (
      <section className="w-full py-16" style={{ backgroundColor: "#6bb308" }}>
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          {/* Heading + line */}
          <div className="flex flex-col items-start text-left">
            <div className="w-12 h-[2px] bg-white mb-4" />
            <h2 className="text-xl md:text-2xl font-bold text-black">
              Create Your NFT & Put It On The Market.
            </h2>
          </div>
  
          {/* Button Right */}
          <div className="flex justify-end mt-6">
            <button
              className="rounded-full px-6 py-2 text-sm font-medium"
              style={{ backgroundColor: "#fff", color: "#000" }}
            >
              Create Your NFT Now
            </button>
          </div>
  
          {/* Categories / Steps */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left  bg-transparent">
            {categories.map((cat, index) => (
              <div
              key={index}
              className={`flex flex-col items-center md:items-start ${
                index < categories.length - 1
                  ? "md:border-r md:border-white/20 md:pr-8"
                  : ""
              }`}
            >
                {/* Number above the vertical line */}
      {/* {index < categories.length - 1 && (
        <div className="absolute -top-3 right-0 md:right-0 transform translate-x-1/2 w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-xs">
          {index + 1}
        </div>
      )} */}

                
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-white">
                  <Image
                    src={cat.icon}
                    alt={cat.name}
                    width={32}
                    height={32}
                    className="object-contain"
                  />
                </div>
                <h3 className="mt-4 font-semibold text-black">{cat.name}</h3>
                <p className="mt-2 text-sm text-black/80">{cat.desc}</p>
                
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  