import { Route, Routes } from 'react-router-dom'
import './App.css'
import SeoHead from './components/SeoHead'

// Keshav Pages
import KeshavHomeV4 from './pages/index/keshav-home-v4'
import AboutKeshav from './pages/inner-pages/about-keshav'
import ProductsMain from './pages/products/products-main'
import ProductDetail from './pages/products/product-detail'
import SingleProductDetail from './pages/products/single-product-detail'
import QualityCompliance from './pages/inner-pages/quality-compliance'
import PrivateLabelCustomSourcing from './pages/inner-pages/private-label-custom-sourcing'
import ContactKeshav from './pages/inner-pages/contact-keshav'

function App() {
  return (
    <>
      <SeoHead />
      <Routes>
          {/* Keshav Global Website Routes */}
          <Route path="/" element={<KeshavHomeV4/>} />
          <Route path="/about-us" element={<AboutKeshav/>} />
          <Route path="/products" element={<ProductsMain/>} />
          <Route path="/products/:categorySlug/:productSlug" element={<SingleProductDetail/>} />
          <Route path="/products/:slug" element={<ProductDetail/>} />
          <Route path="/quality-compliance" element={<QualityCompliance/>} />
          <Route path="/private-label-custom-sourcing" element={<PrivateLabelCustomSourcing/>} />
          <Route path="/contact" element={<ContactKeshav/>} />

          {/* Catch all - redirect to home */}
          <Route path="*" element={<KeshavHomeV4/>} />
     </Routes>
    </>
  )
}

export default App
