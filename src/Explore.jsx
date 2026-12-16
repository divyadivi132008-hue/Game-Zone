import React from "react";
import Cart1 from "./Cart1";

const Explore = ({ cart, setCart, selectedCategory, onCategoryChange }) => {
  return (
    <div id="explore" style={{ scrollMarginTop: "72px" }}>
      <Cart1
        cart={cart}
        setCart={setCart}
        selectedCategory={selectedCategory}
        onCategoryChange={onCategoryChange}
      />
    </div>
  );
};

export default Explore;