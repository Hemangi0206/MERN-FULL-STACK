const products = [
  {
    id: 1,
    name: "Sony WH-CH520 Wireless Bluetooth Headphones",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    price: 2990,
    oldPrice: 4990,
    discount: "40% off",
  },
  {
    id: 2,
    name: "Premium True Wireless Bluetooth Earbuds",
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600",
    price: 1299,
    oldPrice: 2499,
    discount: "48% off",
  },
  {
    id: 3,
    name: "JBL Wireless Over Ear Gaming Headphones",
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600",
    price: 3499,
    oldPrice: 5999,
    discount: "42% off",
  },
  {
    id: 4,
    name: "Noise Cancelling Wireless Headphones",
    image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600",
    price: 4999,
    oldPrice: 7999,
    discount: "37% off",
  },
  {
    id: 5,
    name: "Compact Wireless Bluetooth Earbuds",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600",
    price: 899,
    oldPrice: 1799,
    discount: "50% off",
  },
];

function Card() {
  return (
    <div className="w-full bg-white py-5">
      <h2 className="text-center text-xl text-gray-700 mb-10">Sponsored</h2>

      <div className="flex gap-6 overflow-x-auto px-2 pb-4 snap-x snap-mandatory">
        {products.map((product) => (
          <div
            key={product.id}
            className="min-w-[230px] max-w-[230px] shrink-0 snap-start cursor-pointer"
          >
            <div className="relative h-[290px] flex items-center justify-center">/8-

              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain"
                loading="lazy"
              />
            </div>

            <h3 className="mt-5 text-xl leading-9 text-gray-800 line-clamp-2">
              {product.name}
            </h3>

            <div className="flex items-center gap-2 mt-4 flex-wrap">
              <span className="text-2xl font-bold text-black">
                ₹{product.price.toLocaleString("en-IN")}
              </span>

              <span className="text-xl text-gray-400 line-through">
                ₹{product.oldPrice.toLocaleString("en-IN")}
              </span>

              <span className="text-xl font-bold text-green-700">
                {product.discount}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Card;
