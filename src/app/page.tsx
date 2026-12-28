import { About } from "@/components/About";
import { Banner } from "@/components/Banner";
import { Brokers } from "@/components/Brokers";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { TopBar } from "@/components/TopBar";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function HomePage() {
  return (
    <>
      <TopBar />
      <Header />
      <main className="flex-1">
        <Hero />
        <Banner />
        <About />
        <Services />
        <Brokers />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
