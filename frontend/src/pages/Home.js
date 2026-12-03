import Navbar from "@/components/NavBar";
import Hero from "@/components/Hero";
import EditorialRibbon from "@/components/EditorialRibbon";
import MenuSection from "@/components/MenuSection";
import FranchiseLocator from "@/components/FranchiseLocator";
import TableReservation from "@/components/TableReservation";
import GiftNoteBuilder from "@/components/GiftNoteBuilder";
import CustomerReviews from "@/components/CustomerReviews";
import Footer from "@/components/Footer";
import { useCafeConfig } from "@/context/CafeConfigContext";

export default function Home() {
  const { settings } = useCafeConfig();
  return (
    <div className="relative min-h-screen bg-base tx-primary overflow-x-clip">
      <div className="grain" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <EditorialRibbon />
        <MenuSection />
        {settings.show_locations && <FranchiseLocator />}
        <TableReservation />
        <GiftNoteBuilder />
        <CustomerReviews />
      </main>
      <Footer />
    </div>
  );
}
