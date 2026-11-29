import { CategoryNav } from '@features/catalog';

import Hero from './Sections/HeroSection/index.jsx';
import SectionOne from './Sections/SectionOne/index.jsx';

function Home() {
  return (
    <section>
      <CategoryNav />
      <Hero />
      <SectionOne />

      <h1>Home</h1>
    </section>
  );
}

export default Home;
