import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
// import Collections from "@/components/Collections";
import NftSection from "@/components/NftSection";
import Footer from "@/components/Footer"
import Marketplace from "@/components/Marketplace";


export default function Home() {
  return (
    <main>
      
      <Hero />
      <Categories />
      {/* <Collections /> */}
      <NftSection />
      <Marketplace/>
      <Footer/>
      
    </main>
  );
}
