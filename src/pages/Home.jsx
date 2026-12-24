import Hero from '../sections/Hero.jsx';
import WorkerSearch from '../sections/WorkerSearch.jsx';
import PopularCategories from '../sections/PopularCategories.jsx';
import BrowseServices from '../sections/BrowseServices.jsx';
import HowItWorks from '../sections/HowItWorks.jsx';
import WhyChoose from '../sections/WhyChoose.jsx';
import FeaturedService from '../sections/FeaturedService.jsx';
import CTABand from '../components/CTABand.jsx';
import FAQPreview from '../sections/FAQPreview.jsx';

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      <WorkerSearch />
      <PopularCategories />
      <BrowseServices />
      <HowItWorks />
      <WhyChoose />
      <FeaturedService />
      <CTABand />
      <FAQPreview />
    </div>
  );
}
