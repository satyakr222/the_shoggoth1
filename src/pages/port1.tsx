import { Footer } from "@/components/footer/Footer";
import { Portfolio1 } from "@/components/portfolio/Port1";
import { Barlow } from "next/font/google";

const barlowFont = Barlow({
  subsets: ["latin"],
  style: ["italic", "normal"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default function port1() {
  return (
    <main className={barlowFont.className}>
      <Portfolio1 />
    </main>
  );
}
