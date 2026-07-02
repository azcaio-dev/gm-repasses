import Hero from "../components/Hero";
import Brands from "../components/Brands";
import FeaturedVehicles from "../components/FeaturedVehicles";
import Stock from "../components/Stock";
import ContactCTA from "../components/ContactCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <Brands />
      <FeaturedVehicles />
      <Stock />
      <ContactCTA />
    </main>
  );
}