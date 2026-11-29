import { Route, Routes } from 'react-router-dom';

import RequireAuth from './components/account/RequireAuth';
import Layout from './components/Layout/Layout';
import About from './pages/About/About';
import Account from './pages/Account/Account';
import Auth from './pages/Auth/Auth';
import Cart from './pages/Cart/Cart';
import Checkout from './pages/Checkout/Checkout';
import Compare from './pages/Compare/Compare';
import Contact from './pages/Contact/Contact';
import Faq from './pages/Faq/Faq';
import Finder from './pages/Finder/Finder';
import Home from './pages/Home/Home';
import NotFound from './pages/NotFound/NotFound';
import OrderDetails from './pages/OrderDetails/OrderDetails';
import Orders from './pages/Orders/Orders';
import OrderSuccess from './pages/OrderSuccess/OrderSuccess';
import Policies from './pages/Policies/Policies';
import ProductDetails from './pages/ProductDetails/ProductDetails';
import Products from './pages/Products/Products';
import SearchResults from './pages/SearchResults/SearchResults';
import Wishlist from './pages/Wishlist/Wishlist';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/finder" element={<Finder />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/policies" element={<Policies />} />

        {/* Pages for signed-in users only: a guest is sent to /auth first. */}
        <Route element={<RequireAuth />}>
          <Route path="/account" element={<Account />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/orders/:id" element={<OrderDetails />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success" element={<OrderSuccess />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
