import React from "react";
import { useContext, useEffect } from "react";
import { GlobalContext } from "../../contexts/ProductsContext";
import ProductCard from "../components/ProductCard";
import AOS from "aos";
import "aos/dist/aos.css";

const Home = () => {
  const { products, loading, error } = useContext(GlobalContext);
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 100,
      easing: "ease-in-out",
      once: true,
    });
    AOS.refresh();
  }, []);

  if (loading)
    return (
      <div className="text-lg font-semibold text-gray-600 text-center mt-5">
        Loading...
      </div>
    );
  if (error)
    return (
      <div className="text-red-500 rounded-lg text-lg font-semibold p-2 text-center mt-5">
        {error}
      </div>
    );
  return (
    <div
      className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 mt-5 gap-5 max-w-6xl mx-auto p-5 bg-gray-100"
    >
      {products && products.length > 0 ? (
        products.map((product, index) => (
          <div key={product.id} data-aos="fade-up" data-aos-delay={index * 100}>
            <ProductCard product={product} />
          </div>
        ))
      ) : (
        <div
          data-aos="fade-up"
          className="text-center font-bold text-2xl text-gray-600 mt-5"
        >
          No products available.
        </div>
      )}
    </div>
  );
};

export default Home;
