import Footer from "@/components/footer/Footer";
import Header from "@/components/header/Header";

export default function Home() {
  return (
    <div>
      <Header />
      {/* pb-20 adds padding to the bottom of the main content so it doesn't overlap with the fixed footer */}
      <main className="pb-20">
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptatum
          totam quam atque veritatis at sed fugiat perspiciatis aliquid iusto
          omnis minima nobis dignissimos, ut fuga enim reiciendis suscipit
          dolores corrupti!
        </p>
      </main>
      <Footer />
    </div>
  );
}
