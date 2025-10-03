import Image from "next/image";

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

export default function Collections() {
  return (
    <section className="bg-[#0e0e10] py-16">
      <div className="max-w-6xl mx-auto px-6 md:px-12 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-12">
          Explore Some Hot <span className="text-green-400">Collections</span> In Market.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((col) => (
            <div
              key={col.id}
              className="bg-[#1b1b1d] rounded-xl overflow-hidden shadow-md hover:scale-[1.02] transition"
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
    </section>
  );
}
