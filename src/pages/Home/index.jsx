import { CategoryNav } from '@features/catalog';

import Hero from './Sections/HeroSection/index.jsx';

function Home() {
  return (
    <section>
      <CategoryNav />
      <Hero />

      <h1>Home</h1>
    </section>
  );
}

export default Home;
