import SectionOne from './Sections/SectionOne';
import CategoryNav from '../../components/products/CategoryNav';
import HeroSection from '../Home/Sections/HeroSection';

function Home() {
  return (
    <section>
      <CategoryNav />
      <HeroSection />
      <SectionOne />

      <h1>Home</h1>
    </section>
  );
}

export default Home;
