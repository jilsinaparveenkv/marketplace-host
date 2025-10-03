import Image from "next/image";

const categories = [
  { name: "Art", icon: "/images/art-icon.png" },
  { name: "Music", icon: "/images/music-icon.png" },
  { name: "Video", icon: "/images/video-icon.png" },
  { name: "Games", icon: "/images/games-icon.png" },
  { name: "Virtual", icon: "/images/vr-icon.png" },
  { name: "Valuable", icon: "/images/triple-icon.png" },
];

const collections = [
  {
    id: 1,
    title: "Bored Ape Kennel Club",
    supply: "324/324",
    category: "Visual Art",
    image: "/images/collections/nft1.jpg",
    btn: "Explore Bored Ape",
  },
  {
    id: 2,
    title: "Genesis Collective Statue",
    supply: "389/394",
    category: "Music Art",
    image: "/images/collections/nft2.jpg",
    btn: "Explore Genesis",
  },
  {
    id: 3,
    title: "Worldwide Artwork Ground",
    supply: "426/468",
    category: "Blockchain",
    image: "/images/collections/nft3.jpg",
    btn: "Explore Worldwide",
  },
];

export default function MarketplacePage() {
  return (
    <section
      className="relative bg-cover bg-center min-h-screen text-white bg-[url('/images/hero-vr.jpg')]"
      // style={{ backgroundImage: "url('/images/second_bg.jpg')" }}
    >
      {/* Dark overlay to make text readable */}
      <div className="absolute inset-0 bg-black bg-opacity-70"></div>

      {/* Content */}
      <div className="relative max-w-6xl mx-auto px-6 md:px-12 py-16">
      <div className="flex justify-center mb-4">
  <div className="w-12 h-[2px]" style={{ backgroundColor: "#76B900" }} />
</div>

        {/* Categories Section */}
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-10">
            Browse Through Our <span className="text-green-400">Categories </span>Here
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
            {categories.map((cat, i) => (
              <div
                key={i}
                className="flex flex-col items-center hover:scale-105 transition"
              >
          <div
  className="p-4 rounded-[20px] flex flex-col items-center px-10"
  style={{ backgroundColor: "#282B2F", border: "1px solid #404245" }}
>
  <div
    className="w-16 h-16 rounded-full flex items-center justify-center"
    style={{ backgroundColor: "#FFFFFF" }}
  >
    <Image src={cat.icon} alt={cat.name} width={24} height={24} />
  </div>
  <p className="mt-4" style={{ color: "#D1D5DB" }}>
    {cat.name}
  </p>
</div>


              </div>
            ))}
          </div>
        </div>


        <div className="flex justify-center mb-4">
  <div className="w-12 h-[2px]" style={{ backgroundColor: "#76B900" }} />
</div>
        {/* Collections Section */}
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-12">
            Explore Some Hot <span className="text-green-400">Collections</span> In Market
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {collections.map((col) => (
              <div
                key={col.id}
                className="bg-[#1b1b1d] bg-opacity-80 rounded-xl overflow-hidden shadow-md hover:scale-[1.02] transition"
              >
                {/* Image */}
                <div className="w-full h-56 relative">
                  <Image
                    src={col.image}
                    alt={col.title}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-6 text-left">
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {col.title}
                  </h3>
                  <p className="text-sm text-gray-400">
                    Items & Collectibles: <span className="text-white">{col.supply}</span>
                  </p>
                  <p className="text-sm text-gray-400 mb-4">
                    Category: <span className="text-white">{col.category}</span>
                  </p>
                  <button className="w-full bg-green-400 text-black py-2 rounded-md font-semibold hover:bg-green-500 transition">
                    {col.btn}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
