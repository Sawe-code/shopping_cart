import { useContext } from "react";
import { GlobalContext } from "../../contexts/ProductsContext";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";


const Cart = () => {
  const { cartItems } = useContext(GlobalContext);
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 100,
      easing: "ease-in-out",
      once: true,
    });
    AOS.refresh();
  }, []);

  const totalAmount = cartItems
    .reduce((total, item) => total + item.price, 0)
    .toFixed(2);

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 pb-10">
        <h1 data-aos="fade-down" className="text-3xl font-bold tracking-wider capitalize text-gray-800 pt-10">
          Your Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="flex flex-col gap-4 py-10">
            <div className="w-full rounded-lg bg-white text-center p-10 shadow-lg">
              <p>Your Cart is empty</p>
            </div>

            <div>
              <Link to="/">
                <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-full hover:scale-105 transition-transform duration-200 ease-in-out">
                  Shop Now
                </button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-4">
            
            <div className="lg:col-span-3">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {cartItems.map((item, index) => (
                  <div
                    key={item.id}
                    data-aos="fade-up"
                    data-aos-delay={index * 60}
                    className="rounded-lg bg-white text-center p-6 shadow-lg"
                  >
                    <ProductCard product={item} />
                  </div>
                ))}
              </div>
            </div>

            
            <div data-aos="fade-left" className="lg:col-span-1">
              <div className="bg-white p-5 rounded-lg shadow-lg flex flex-col gap-4 h-fit lg:sticky lg:top-24">
                <h2 className="text-xl font-bold">Your Cart Summary</h2>

                <p>
                  Total Items:{" "}
                  <span className="font-semibold">{cartItems.length}</span>
                </p>

                <p>
                  Total Amount:{" "}
                  <span className="font-semibold text-red-600">
                    ${totalAmount}
                  </span>
                </p>

                <Link to="/">
                  <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200">
                    Continue Shopping
                  </button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
