import Backdrop from "./components/Backdrop";
import AgeGate from "./components/AgeGate";
import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustStrip from "./components/TrustStrip";
import Catalog from "./components/Catalog";
import Donors from "./components/Donors";
import JokeStrip from "./components/JokeStrip";
import Buyout from "./components/Buyout";
import ClubContacts from "./components/ClubContacts";
import Footer from "./components/Footer";
import MobileBar from "./components/MobileBar";
import PrivacyPolicy from "./components/PrivacyPolicy";

export default function App() {
  return (
    <div className="min-h-screen text-paper antialiased">
      <Backdrop />
      <AgeGate />
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Catalog />
        <Donors />
        <JokeStrip />
        <Buyout />
        <ClubContacts />
      </main>
      <Footer />
      <MobileBar />
      <PrivacyPolicy />
    </div>
  );
}
