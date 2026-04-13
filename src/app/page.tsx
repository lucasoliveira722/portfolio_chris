import Footer from "@/components/footer/Footer";
import Header from "@/components/header/Header";
import Main from "@/components/main/Main";

export default function Home() {
  return (
    <div>
      <Header />
      {/* pb-20 adds padding to the bottom of the main content so it doesn't overlap with the fixed footer */}
      <main className="pb-20">
        <Main />
      </main>
      <Footer />
    </div>
  );
}
