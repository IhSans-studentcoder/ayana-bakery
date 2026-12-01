import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServiceSection from "@/components/ServiceSection";
import ProductCatalogSection from "@/components/ProductCatalogSection";
import ContactSection from "@/components/ContactSection";
import WhatsAppOrderSection from "@/components/WhatsAppOrderSection";
import { getPublicAvailableProducts } from "@/lib/public-data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await getPublicAvailableProducts();

  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <AboutSection />
      <ServiceSection />
      <ProductCatalogSection products={products} />
      <ContactSection />
      <WhatsAppOrderSection />
    </div>
  );
}
