import { About } from "@/components/About";
import { Banner } from "@/components/Banner";
import { Brokers } from "@/components/Brokers";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { TopBar } from "@/components/TopBar";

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
      </main>
    </>
  );
}
