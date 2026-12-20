import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HomeApp from "@/components/HomeApp";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HomeApp />
      </main>
      <Footer />
    </>
  );
}
