import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../config/AxiosConfig";
import { Link } from "react-router-dom";
import { AiOutlineLoading } from "react-icons/ai";
import { VscErrorCompact } from "react-icons/vsc";

const ProductDetails = () => {
  const { id: productId } = useParams();

  const [product, setProduct] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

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
    <main className="min-h-[80vh] px-5 py-8">
      {loading ? (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="text-6xl">
            <AiOutlineLoading className="animate-spin text-green-500" />
          </div>
        </div>
      ) : error ? (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="flex flex-col gap-4 items-center justify-center">
            <VscErrorCompact className=" text-red-500 text-6xl" />
            {error}
          </div>
        </div>
      ) : (
        product && (
          <div className="max-w-5xl mx-auto">
            <Link
              to="/products"
              className="inline-block mb-6 text-green-700 hover:underline"
            >
              &larr; Back to products
            </Link>

            <div className="grid md:grid-cols-2 gap-10 border rounded-lg shadow p-6 bg-white">
              <div className="h-96 flex items-center justify-center bg-gray-50 rounded">
                <img
                  src={product.image}
                  alt={product.title}
                  className="max-w-full max-h-full object-contain p-6"
                />
              </div>

              <div className="flex flex-col gap-5">
                {product.category && (
                  <p className="uppercase tracking-wide text-sm text-gray-500">
                    {product.category}
                  </p>
                )}
                <h1 className="text-3xl font-bold">{product.title}</h1>
                {product.rating && (
                  <p className="text-amber-600">
                    {product.rating.rate} / 5 ({product.rating.count} reviews)
                  </p>
                )}
                <p className="text-3xl font-semibold text-green-700">
                  ${product.price}
                </p>
                {product.description && (
                  <p className="text-gray-700 leading-7">
                    {product.description}
                  </p>
                )}
              </div>
            </div>
          </div>
        )
      )}
    </main>
  );
};

export default ProductDetails;