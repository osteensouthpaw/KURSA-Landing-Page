import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Disciplines } from "./components/Disciplines";
import { WhyJoin } from "./components/WhyJoin";
import { TeamHighlights } from "./components/TeamHighlights";
import { UpcomingEvents } from "./components/UpcomingEvents";
import { MediaGallery } from "./components/MediaGallery";
import { GettingStarted } from "./components/GettingStarted";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Disciplines />
        <WhyJoin />
        <TeamHighlights />
        <UpcomingEvents />
        <MediaGallery />
        <GettingStarted />
      </main>
      <Footer />
    </div>
  );
}
