import Navbar from "./components/Navbar";
import LiveRate from "./components/LiveRate";
import BillScanner from "./components/BillScanner";
import RiskBars from "./components/RiskBars";
import BillDrop from "./components/BillDrop";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <LiveRate />
        <BillScanner />
        <RiskBars />
        <BillDrop />
      </main>
      <Footer />
    </>
  );
}
