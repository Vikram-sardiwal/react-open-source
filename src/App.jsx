import { useState } from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import ErrorPage from "./components/ErrorPage.jsx";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import ProductDetails from "./components/ProductDetails.jsx";
import ProductList from "./components/ProductList.jsx";


function App() {
  const [search, setSearch] = useState("");
  return (
    <>
    <Navbar search={search} setSearch={setSearch}/>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <ProductList search={search}/>
              <Footer />
            </>
          }
        />
        <Route path="/products/:productId" element={<ProductDetails />} />

        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </>
  );
}

export default App;