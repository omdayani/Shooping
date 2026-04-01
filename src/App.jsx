import Home from "./Pages/Home";
import { Route, Routes } from "react-router-dom";
import Product from "./Pages/Product";
import Navbar from "./Layout/Navbar";
import Footer from "./Layout/Footer";
import Shop from "./Pages/Shop";
import Collections from "./Pages/Collections";
import AboutUs from "./Pages/AboutUs";
import ContactUs from "./Pages/ContactUs";


const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/:collection" element={<Shop />} />
        <Route path="/" element={<Home />} />
        <Route path="/Collections" element={<Collections />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        
      </Routes>
      <Footer />
    </>
  );
};

export default App;
