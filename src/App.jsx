import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Products from "./components/Products";
import About from "./components/About";
import VipSection from "./components/VipSection";
import Footer from "./components/Footer";
import SigninCard from "./components/SigninCard";
import SignupCard from "./components/SignupCard";
import ProductsCarousel from "./components/ProductsCarousel";
import ProductSearch from "./components/ProductSearch";
import FAQ from "./components/FAQ";

// Home page component
function Home({ searchResults, clearSearch }) {
  return (
    <>
      {searchResults && searchResults.length > 0 && (
        <ProductSearch searchResults={searchResults} clearSearch={clearSearch} />
      )}

      {/* Show main homepage sections only if no search results */}
      {(!searchResults || searchResults.length === 0) && (
        <>
          <Hero />
          <Stats />
          <Products />
          <About />
          <VipSection />
          <ProductsCarousel />
        </>
      )}
    </>
  );
}

function App() {
  const [searchResults, setSearchResults] = useState([]);
  const [query, setQuery] = useState(""); // lifted query state

  // Function to clear search input and results
  const clearSearch = () => {
    setQuery(""); // clear the search bar
    setSearchResults([]); // clear search results
  };

  <ProductSearch
  searchResults={searchResults}
  clearSearch={clearSearch}
  query={query}
/>
  return (
    <Router>
      <div className="text-white min-h-screen bg-[#060B2C]">
        {/* Navbar handles search globally */}
        <Navbar query={query} setQuery={setQuery} setSearchResults={setSearchResults} />

        <Routes>
          {/* Home */}
          <Route
            path="/"
            element={<Home searchResults={searchResults} clearSearch={clearSearch} />}
          />

          {/* Auth */}
          <Route path="/register" element={<SignupCard />} />
          <Route path="/login" element={<SigninCard />} />

          {/* Other pages with search support */}
          <Route
            path="/products"
            element={
              searchResults && searchResults.length > 0 ? (
                <ProductSearch searchResults={searchResults} clearSearch={clearSearch} />
              ) : (
                <Products />
              )
            }
          />

          <Route path="/about" element={<About searchResults={searchResults} />} />
          <Route path="/faq" element={<FAQ searchResults={searchResults} />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;