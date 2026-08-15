import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import Plans from "./components/Plans";
import Stories from "./components/Stories";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";
import JoinModal from "./components/JoinModal";

export default function App() {
  const [joinOpen, setJoinOpen] = useState(false);
  const [joinPlan, setJoinPlan] = useState("Pro");

  const openJoin = (plan = "Pro") => {
    setJoinPlan(plan);
    setJoinOpen(true);
  };

  return (
    <div className="min-h-svh bg-ink text-white antialiased">
      <Navbar onJoin={() => openJoin("Pro")} />
      <main>
        <Hero onJoin={() => openJoin("Pro")} />
        <Services />
        <WhyUs onJoin={() => openJoin("Elite")} />
        <Plans onJoin={(plan) => openJoin(plan)} />
        <Stories />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
      <JoinModal
        open={joinOpen}
        plan={joinPlan}
        onClose={() => setJoinOpen(false)}
      />
    </div>
  );
}
