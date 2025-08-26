import AppAdBanner from "@/components/homePage/AppAdBanner";
import FeatureHighlights from "@/components/homePage/FeatureHighlights";
import FeatureProducts from "@/components/homePage/FeatureProducts";
import HomePage from "@/components/homePage/HomePage";
import LimitedStock from "@/components/homePage/LimitedStock";
import RelatedProducts from "@/components/homePage/RelatedProducts";
import ResponsiveCarousel from "@/components/homePage/ResponsiveCarousel";
import TrendingCategory from "@/components/homePage/TrendingCategory";
import TrendingSearches from "@/components/homePage/TrendingSearches";
import { getCategories } from "@/Api/category";
import { getBanners } from "@/Api/banner";




export default function Home({ categories, banners }) {

  return (
    <>
      <>
        <HomePage categories={categories} banners={banners} />
        <FeatureProducts />
        <TrendingCategory />
        <ResponsiveCarousel />
        <LimitedStock />
        <FeatureHighlights />
        <RelatedProducts />
        <AppAdBanner />
        <TrendingSearches />
      </>
    </>

  );
}
// FeatureProducts
// ResponsiveCarousel
// LimitedStock
// RelatedProducts

export async function getServerSideProps() {
  const categoriesResponse = await getCategories();
  const categories = categoriesResponse?.data || [];

  // Fetching banners
  const bannersResponse = await getBanners();
  const banners = bannersResponse?.data || [];

  // Return both data sets within props
  return {
    props: { categories, banners },
  };
}

