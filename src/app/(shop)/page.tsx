import Hero from "../../components/home/Hero";
import ShopByCategory from "../../components/home/ShopByCategory";
import BestSellers from "../../components/home/BestSellers";
import PromoBanner from "../../components/home/PromoBanner";
import NewArrivals from "../../components/home/NewArrivals";
import ShopByRoom from "../../components/home/ShopByRoom";
import AboutSection from "../../components/home/AboutSection";
import WhyChooseUs from "../../components/home/WhyChooseUs";
import ContactBanner from "../../components/home/ContactBanner";

export default function HomePage() {
  return (
    <>
      <Hero />

      <ShopByCategory />

      <BestSellers />

      <PromoBanner />

      <NewArrivals />

      <ShopByRoom />

      <AboutSection />

      <WhyChooseUs />

      <ContactBanner />
    </>
  );
}