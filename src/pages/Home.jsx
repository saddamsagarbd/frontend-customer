import CompanyLogosBanner from "../components/CompanyLogosBanner";
import DealOfTheWeek from "../components/DealOfTheWeek";
import DeliveryBanner from "../components/DeliveryBanner";
import FeaturedCategories from "../components/FeaturedCategories";
import FeaturedProducts from "../components/FeaturedProducts";
import Footer from "../components/Footer";
import GroceryHeroSection from "../components/GroceryHero";

import Header from "../components/Header/Header";

import ProductCarousel from "../components/ProductCarousel";

function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <GroceryHeroSection />
      <FeaturedCategories />
      <FeaturedProducts />
      <DeliveryBanner />
      <ProductCarousel />
      <DealOfTheWeek />
      <CompanyLogosBanner />
      <Footer />
    </div>
  );
}

export default Home;
