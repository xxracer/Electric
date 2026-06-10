import NavC from "./components-c/NavC";
import HeroC from "./components-c/HeroC";
import ScanC from "./components-c/ScanC";
import ServicesC from "./components-c/ServicesC";
import FinalC from "./components-c/FinalC";
import FooterC from "./components-c/FooterC";

export default function Home() {
  return (
    <>
      <NavC />
      <main>
        <HeroC />
        <ScanC />
        <ServicesC />
        <FinalC />
      </main>
      <FooterC />
    </>
  );
}
