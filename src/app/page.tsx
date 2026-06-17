import Header from "@/components/Header";
import Hero from "@/components/Hero";
import DogList from "@/components/DogList";
import AdoptForm from "@/components/AdoptForm";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <DogList />
        <AdoptForm />
        <About />
      </main>
      <Footer />
    </>
  );
}
