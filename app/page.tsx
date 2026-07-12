import Hero from "@/Components/Sections/Hero";
import Navbar from "../Components/Layout/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
<main className="min-h-screen bg-slate-950 pt-20 text-white">
        <Hero />
      </main>
    </>
  );
}