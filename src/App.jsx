import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Layout from './components/Layout';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import { CartProvider } from './context/CartContext';
import ErrorBoundary from './components/ErrorBoundary';
import AccessibilityWidget from './components/AccessibilityWidget';

function App() {
  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <ErrorBoundary>
          <AccessibilityWidget />
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="catalog" element={<Catalog />} />
              <Route path="product/:id" element={<ProductDetail />} />
              <Route path="about" element={<About />} />
              <Route path="contact" element={<Contact />} />
            </Route>
          </Routes>
        </ErrorBoundary>
      </Router>
    </CartProvider>
  );
}

export default App;
