import Image from "next/image";
import Navbar from "../components/Navbar";

export default function Hero() {
  return (
    
    <div className="relative w-full min-h-screen flex items-center justify-center 
    bg-gradient-to-b from-purple-900 to-purple-800 
    bg-[url('/images/hero-vr.jpg')] bg-cover bg-center px-6"
>
        <Navbar />
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center px-6 md:px-12">

      {/* "max-w-6xl mx-auto px-6 md:px-12" */}
        
        {/* Left side text */}
        <div className="text-white space-y-6">
        {/* <h6 className="text-2xl md:text-4xl font-bold leading-tight text-white">
  Liberty NFT Market
</h6> */}

        
          <h3 className="text-4xl md:text-6xl font-bold leading-tight">
          CREATE, SELL & COLLECT TOP NFT’S.
          </h3>
          <p className="text-lg text-gray-300 font-medium justify-around">
          Liberty NFT Market is a really cool and professional design for your NFT websites. This HTML
CSS template is based on Bootstrap v5 and it is designed for NFT related web portals. Liberty
can be freely downloaded from TemplateMo's free css templates.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
  {/* First Button (transparent) */}
  <button
    className="px-6 py-3 font-semibold transition"
    style={{
      borderRadius: "25px",
      border: "2px solid #D7DF23",
      backgroundColor: "transparent",
      color: "#FFFFFF",
    }}
  >
    Explore Top NFTs
  </button>

  {/* Second Button (green) */}
  <button
    className="px-6 py-3 font-semibold transition hover:opacity-90"
    style={{
      borderRadius: "25px",
      border: "2px solid #D7DF23",
      backgroundColor: "#29CD09",
      color: "black",
    }}
  >
    Watch our Videos
  </button>
</div>

        </div>

        {/* Right side image */}
        <div className="flex justify-center">
          <Image
            src="/images/vr-guy.png" // 👈 replace with your figma export
            alt="VR Guy"
            width={500}
            height={500}
            className="rounded-xl shadow-lg"
          />
        </div>
      </div>
    </div>
  );
}
