import { Hero } from "../../components/geecon/hero";
import { Facts } from "../../components/geecon/facts";
import { Services } from "../../components/geecon/services";
import { Testimonials } from "../../components/geecon/testimonials";
import { ClientLogos } from "../../components/geecon/client-logos";
import { MotionProvider } from "../../components/geecon/motion-provider";
import { ProductSolutions } from "../../components/home/product-solutions";

export default function Home() {
  return (
    <MotionProvider>
      <div className="gx-page flex min-h-screen flex-col">
        <main className="flex-1">
          <Hero />
          <Facts />
          <Services />
          <ProductSolutions />
          <Testimonials />
          <ClientLogos />
        </main>

      </div>
    </MotionProvider>
  );
}
