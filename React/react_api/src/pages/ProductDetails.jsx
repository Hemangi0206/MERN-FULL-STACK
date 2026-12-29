import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../config/AxiosConfig";
import { AiOutlineLoading } from "react-icons/ai";
import { VscErrorCompact } from "react-icons/vsc";
import { FiArrowLeft, FiShoppingBag, FiShield, FiTruck } from "react-icons/fi";
import { BsStarFill } from "react-icons/bs";

const ProductDetails = () => {
  const { id: productId } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    setLoading(true);
    setError(null);

    api
      .get(`/products/${productId}`)
      .then((res) => {
        if (!ignore) setProduct(res.data);
      })
      .catch((error) => {
        if (!ignore) setError(error.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [productId]);

  return (
    <main className="min-h-screen bg-gray-50 px-4 sm:px-8 py-10">
      {loading ? (
        <div className="min-h-[70vh] flex justify-center items-center">
          <AiOutlineLoading className="animate-spin text-green-600 text-5xl" />
        </div>
      ) : error ? (
        <div className="min-h-[70vh] flex flex-col justify-center items-center gap-4">
          <VscErrorCompact className="text-red-500 text-6xl" />
          <h2 className="text-xl font-semibold text-gray-800">
            Something went wrong!
          </h2>
          <p className="text-gray-500">{error}</p>
          <Link
            to="/products"
            className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition"
          >
            Back to Products
          </Link>
        </div>
      ) : (
        product && (
          <div className="max-w-6xl mx-auto">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 mb-8 text-gray-600 hover:text-green-700 font-medium transition"
            >
              <FiArrowLeft />
              Back to Products
            </Link>

            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 md:p-12 flex items-center justify-center min-h-[400px]">
                  <div className="w-full h-[350px] flex items-center justify-center">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="max-w-full max-h-full object-contain hover:scale-105 transition duration-500"
                    />
                  </div>
                </div>

                <div className="p-7 md:p-12 flex flex-col justify-center gap-6">
                  {product.category && (
                    <span className="w-fit px-4 py-2 bg-green-50 text-green-700 rounded-full text-xs font-bold uppercase tracking-widest">
                      {product.category}
                    </span>
                  )}

                  <div>
                    <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight">
                      {product.title}
                    </h1>

                    {product.rating && (
                      <div className="flex items-center gap-2 mt-4">
                        <div className="flex items-center gap-1 text-amber-400">
                          <BsStarFill />
                          <span className="font-bold text-gray-800">
                            {product.rating.rate}
                          </span>
                        </div>

                        <span className="text-sm text-gray-400">
                          ({product.rating.count} customer reviews)
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="border-y border-gray-100 py-5">
                    <p className="text-sm text-gray-400 font-medium mb-2">
                      PRODUCT PRICE
                    </p>

                    <p className="text-4xl font-extrabold text-green-700">
                      ${Number(product.price).toFixed(2)}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-3 text-lg">
                      Product Description
                    </h3>

                    <p className="text-gray-500 leading-7 text-sm md:text-base">
                      {product.description || "No description available."}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl">
                      <FiTruck className="text-green-600 text-xl shrink-0" />
                      <span className="text-xs font-medium text-gray-600">
                        Fast Delivery
                      </span>
                    </div>

                    <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl">
                      <FiShield className="text-green-600 text-xl shrink-0" />
                      <span className="text-xs font-medium text-gray-600">
                        Secure Shopping
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="w-full flex justify-center items-center gap-3 bg-green-600 text-white py-4 rounded-xl font-semibold hover:bg-green-700 transition duration-300 shadow-md hover:shadow-lg"
                  >
                    <FiShoppingBag className="text-xl" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      )}
    </main>
  );
};

export default ProductDetails;
