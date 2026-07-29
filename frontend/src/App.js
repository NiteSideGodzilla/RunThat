import React, { useEffect } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Product from './pages/Product';
import Pricing from './pages/Pricing';
import Customers from './pages/Customers';
import Blog from './pages/Blog';
import { Toaster } from './components/ui/toaster';
import { LeadProvider } from './components/LeadProvider';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function App() {
  return (
    <div className="App bg-grain">
      <BrowserRouter>
        <ScrollToTop />
        <LeadProvider>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product" element={<Product />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/blog" element={<Blog />} />
          </Routes>
          <Footer />
        </LeadProvider>
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;
