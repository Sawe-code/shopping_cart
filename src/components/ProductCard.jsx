import React from "react";
import { GlobalContext } from "../../contexts/ProductsContext";
import { useContext } from "react";

const ProductCard = ({ product }) => {
  const { toggleCartItem, cartItems } = useContext(GlobalContext);

  const isItemInCart = cartItems.some((item) => item.id === product.id);
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden hover:scale-105 transition duration-300 ease-in-out">
      <div className="hover:scale-105 transition duration-300 ease-in-out">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-64 object-contain"
        />
      </div>
      <div className="p-4">
        <h2 className="text-lg font-semibold mt-2 px-4">{product.title}</h2>
        <p className="text-gray-600 mt-1 px-4 text-lg font-bold">
          ${product.price.toFixed(2)}
        </p>
      </div>
      <div className="p-4">
        <button
          onClick={() => toggleCartItem(product)}
          className={`text-white px-4 py-2 rounded-md hover:bg-red-700 transition duration-200 w-50 mx-auto ${isItemInCart ? "bg-gray-700" : "bg-red-500"}`}
        >
          {isItemInCart ? "Remove from Cart" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
