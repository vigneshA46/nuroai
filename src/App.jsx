import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Solutions from "./pages/Solutions";
import Industries from "./pages/Industries";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import ProductSubPage from "./pages/product/ProductSubPage";
import CompanyPrivacy from "./pages/CompanyPrivacy";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/nuroai-erp" element={<Navigate to="/products/nuroone" replace />} />
      <Route path="/products/nuroai-lms/*" element={<Navigate to="/products/classbase" replace />} />
      <Route path="/products/:slug" element={<ProductDetails />} />
      <Route path="/products/:slug/:page" element={<ProductSubPage />} />
      <Route path="/privacy" element={<CompanyPrivacy />} />
      <Route path="/solutions" element={<Solutions />} />
      <Route path="/industries" element={<Industries />} />
      <Route path="/resources" element={<Navigate to="/" replace />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
