import SectionEight from './Sections/SectionEight';
import SectionFive from './Sections/SectionFive';
import SectionFour from './Sections/SectionFour';
import SectionOne from './Sections/SectionOne';
import SectionSeven from './Sections/SectionSeven';
import SectionSix from './Sections/SectionSix';
import SectionThree from './Sections/SectionThree';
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
      <SectionThree />
      <SectionFour />
      <SectionFive />
      <SectionSix />
      <SectionSeven />
      <SectionEight />
    </section>
  );
}

export default Home;
