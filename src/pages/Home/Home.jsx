import SectionOne from './Sections/SectionOne';
import SectionTwo from './Sections/SectionTwo';
import CategoryNav from '../../components/products/CategoryNav';
import HeroSection from '../Home/Sections/HeroSection';

function Home() {
  return (
    <section>
      <CategoryNav />
      <HeroSection />
      <SectionOne />
      <SectionTwo />

      <h1>Home</h1>
    </section>
  );
}

export default Home;
