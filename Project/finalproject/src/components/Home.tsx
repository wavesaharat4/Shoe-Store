// src/components/Home.tsx
import React from "react";
import ProductList from "./ProductList";

const Home: React.FC = () => {
  return (
    <div className="p-6">
      <ProductList/>
    </div>
  );
};

export default Home;
