import NavB from "./components-b/NavB";
import HeroB from "./components-b/HeroB";
import ScanB from "./components-b/ScanB";
import ServicesB from "./components-b/ServicesB";
import FinalB from "./components-b/FinalB";
import FooterB from "./components-b/FooterB";

export default function Home() {
  return (
    <>
      <NavB />
      <main>
        <HeroB />
        <ScanB />
        <ServicesB />
        <FinalB />
      </main>
      <FooterB />
    </>
  );
}
